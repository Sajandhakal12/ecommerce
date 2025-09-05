import pug from 'pug';
import htmlToText from 'html-to-text';

import nodemailer from 'nodemailer';
import config from '../config/config';

let transport = nodemailer.createTransport(config.email.smtp);

class Email {
  to: string;
  constructor(email: string) {
    this.to = email;
  }

  async send(options: any) {
    await transport.sendMail(options);
  }

  async prepareSend(template: any, subject: any, content = {}) {
    const html = pug.renderFile(`${__dirname}/../templates/${template}.pug`, {
      ...content,
    });
    console.log(html);
    const mailOptions = {
      from: config.email.from,
      subject,
      html,
      // text: htmlToText.convert(html),
    };

    await this.send(mailOptions);
  }
}

export default Email;
