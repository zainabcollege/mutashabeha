const service = require("./jadeed.service");
const { formatSuccess } = require("../../../utils/responseFormatter");
exports.addJadeedLog = async (req, res, next) => {
    try {
        await service.createJadeedLog(req.user.id, req.body);
        res.status(201).json(formatSuccess("Jadeed log added"));
    } catch (error) { next(error); }
};