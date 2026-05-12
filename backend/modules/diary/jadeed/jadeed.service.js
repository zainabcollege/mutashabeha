const repo = require('../diary.repository');
const SURAH_NAMES = require('../../../utils/surahNames');

exports.createJadeedLog = async (userId, payload) => {
    const date = payload.date || new Date().toISOString().split('T')[0];
    if (!payload.range_from_surah || !payload.range_from_ayah) throw new Error("Missing surah/ayah");
    
    const fromName = payload.range_from_name || SURAH_NAMES[parseInt(payload.range_from_surah)] || `Surah ${payload.range_from_surah}`;
    const toName = payload.range_to_name || (payload.range_to_surah ? (SURAH_NAMES[parseInt(payload.range_to_surah)] || `Surah ${payload.range_to_surah}`) : "");
    
    const dbRangeFrom = `${fromName} (${payload.range_from_surah}) : ${payload.range_from_ayah}`;
    const dbRangeTo = (payload.range_to_surah && payload.range_to_ayah) ? `${toName} (${payload.range_to_surah}) : ${payload.range_to_ayah}` : "";
    
    await repo.createLog(userId, 'jadeed', dbRangeFrom, dbRangeTo, Number(payload.score), Number(payload.time_spent), Number(payload.difficulty) || 3, payload.notes || '', date);
};