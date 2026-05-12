const service = require("./juzzHali.service");
const { formatSuccess } = require("../../../utils/responseFormatter");
exports.addJuzzHaliLog = async (req, res, next) => {
    try {
        await service.createJuzzHaliLog(req.user.id, req.body);
        res.status(201).json(formatSuccess("Juzz Hali log added"));
    } catch (error) { next(error); }
};