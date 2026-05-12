const db = require('../../config/database');
const { formatSuccess, formatError } = require('../../utils/responseFormatter');

exports.getTrend = async (req, res, next) => {
    try {
        const { range, start, end } = req.query;
        let startDate, endDate;

        endDate = new Date().toISOString().split('T')[0];

        if (start && end) {
            startDate = start; endDate = end;
            const f = new Date(start+'T00:00:00'); const t = new Date(end+'T00:00:00'); 
            if(t<=f) [startDate, endDate] = [endDate, startDate]; 
        } else {
            const ranges = { '7d': 7, '1m': 30, '3m': 90, '6m': 180, '1y': 365, 'all': 365*5 };
            const days = ranges[range] || 7;
            startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000).toISOString().split('T')[0];
        }

        const dataSource = await db.all(
            `SELECT DATE(created_at) as raw_date, SUM(score) as total_score, COUNT(id) as total_entries 
             FROM diary_logs WHERE user_id = ? AND DATE(created_at) >= ? AND DATE(created_at) <= ? 
             GROUP BY DATE(created_at) ORDER BY DATE(created_at) ASC`,
            [req.user.id, startDate, endDate]
        );

        const dataMap = new Map();
        dataSource.forEach(d => {
            dataMap.set(d.raw_date, d.total_entries > 0 ? Math.round((d.total_score / (d.total_entries * 10)) * 100) : 0);
        });

        const continuousData = []; 
        let current = new Date(startDate + 'T00:00:00');
        const finalEnd = new Date(endDate + 'T00:00:00');
        
        while (current <= finalEnd) {
            const dateObj = new Date(current);
            const dateStr = `${dateObj.getFullYear()}-${String(dateObj.getMonth()+1).padStart(2,'0')}-${String(dateObj.getDate()).padStart(2,'0')}`;
            continuousData.push({ date: dateStr, percentage: dataMap.has(dateStr) ? dataMap.get(dateStr) : null });
            current.setDate(dateObj.getDate() + 1);
        }

        res.status(200).json({ success: true, data: continuousData });
    } catch (error) {
        console.error('getTrend error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getDeepDive = async (req, res, next) => {
    try {
        const { type, juzz, range } = req.query;
        
        const ranges = { '7d': '-7 days', '1m': '-1 month', '3m': '-3 months', '6m': '-6 months', '1y': '-1 year', 'all': '-100 years' };
        const interval = ranges[range] || '-7 days';
        
        let sql = `SELECT id, DATE(created_at) as log_date, range_from, range_to, score, notes FROM diary_logs WHERE user_id = ? AND type = ? AND created_at >= DATE('now', ?) ORDER BY created_at DESC`;
        let params = [req.user.id, type, interval];

        if ((type === 'murajah' || type === 'tasmee') && juzz) {
            sql += ` AND range_from LIKE ?`;
            params.push(`Juzz ${juzz}%`);
        }

        const data = await db.all(sql, params);
        res.status(200).json({ success: true, data: data || [] });
    } catch (error) {
        console.error('getDeepDive error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};

exports.getHeatmapData = async (req, res, next) => {
    try {
        const logs = await db.all(`SELECT range_from, score, notes FROM diary_logs WHERE user_id = ? AND type IN ('murajah', 'tasmee', 'ikhtebar', 'juzz_hali')`, [req.user.id]);
        const parsedData = logs.map(log => {
            const juzzMatch = log.range_from?.match(/Juz[z]?\s*(\d+)/i);
            const pageMatch = log.range_from?.match(/Page\s*(\d+)/i);
            if (juzzMatch && pageMatch) return { juzz: parseInt(juzzMatch[1]), page: parseInt(pageMatch[1]), score: log.score, notes: log.notes };
            return null;
        }).filter(Boolean);
        res.status(200).json({ success: true, data: parsedData });
    } catch (error) {
        console.error('getHeatmapData error:', error);
        res.status(500).json({ success: false, message: error.message });
    }
};