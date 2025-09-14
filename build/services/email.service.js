"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const html_to_text_1 = require("html-to-text");
const pug_1 = __importDefault(require("pug"));
const nodemailer_1 = __importDefault(require("nodemailer"));
const config_1 = __importDefault(require("../config/config"));
let transport = nodemailer_1.default.createTransport(config_1.default.email.smtp);
class Email {
    constructor(email) {
        this.to = email;
    }
    async send(options) {
        await transport.sendMail(options);
    }
    async prepareSend(template, subject, content = {}) {
        const html = pug_1.default.renderFile(`${__dirname}/../../templates/${template}.pug`, {
            ...content,
        });
        const mailOptions = {
            to: this.to,
            from: config_1.default.email.from,
            subject,
            html,
            text: (0, html_to_text_1.convert)(html),
        };
        await this.send(mailOptions);
    }
}
exports.default = Email;
//# sourceMappingURL=email.service.js.map