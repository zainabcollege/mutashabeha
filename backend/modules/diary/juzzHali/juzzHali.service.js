const repo = require('../diary.repository');

exports.createJuzzHaliLog = async (userId, payload) => {
    const date = payload.date || new Date().toISOString().split('T')[0];
    if (!payload.range_from_surah || !payload.range_from_ayah) throw new Error("Missing surah/ayah");
    
    const dbRangeFrom = `Juzz ${payload.juzz} - Page ${payload.from_page}`;
    const dbRangeTo = "";
    
    await repo.createLog(userId, 'juzz_hali', dbRangeFrom, dbRangeTo, Number(payload.score), Number(payload.time_spent), Number(payload.difficulty) || 3, payload.notes || '', date);
};