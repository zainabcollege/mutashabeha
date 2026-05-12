const service = require("./murajah.service");
const { formatSuccess, formatError } = require("../../../utils/responseFormatter");
exports.addMurajahLog = async (req, res, next) => {
    try {
        const { entries, date } = req.body;
        if (!entries || !Array.isArray(entries)) return res.status(400).json(formatError("Invalid entries"));
        const count = await service.createMurajahLogs(req.user.id, entries, date || new Date().toISOString().split("T")[0]);
        res.status(201).json(formatSuccess("Logged " + count + " murajah entries"));
    } catch (error) { next(error); }
};