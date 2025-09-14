"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const validate_1 = __importDefault(require("../../middlewares/validate"));
const joi_1 = __importDefault(require("joi"));
const email_service_1 = __importDefault(require("../../services/email.service"));
const config_service_1 = __importDefault(require("../../services/config.service"));
const sendContactEmail = {
    body: joi_1.default.object().keys({
        name: joi_1.default.string().required(),
        email: joi_1.default.string().required(),
        message: joi_1.default.string().required(),
        subject: joi_1.default.string().allow(''),
    }),
};
const router = express_1.default.Router();
router.route('/').post((0, validate_1.default)(sendContactEmail), async (req, res, next) => {
    const config = await config_service_1.default.getConfig();
    await new email_service_1.default(config.email).prepareSend('contact-us', req.body.subject || 'Message Recieved', { ...req.body });
    res.send({ message: 'Email sent successfully!' });
});
exports.default = router;
//# sourceMappingURL=email.route.js.map