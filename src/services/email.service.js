const pug = require('pug');
const nodemailer = require('nodemailer');
const Queue = require('./schedule.service');
const config = require('../config/config');
const { convert } = require('html-to-text');

const transporter = nodemailer.createTransport(config.email.smtp);

Queue.process(
  'emails',
  async (data) => {
    const info = await transporter.sendMail(data);
    return info.messageId;
  },
  3,
);

class Email {
  to;
  constructor(email) {
    this.to = email;
  }

  async send(subject, html, options = {}) {
    const mailData = {
      to: this.to,
      from: config.email.from,
      subject,
      html,
      text: convert(html), // Simple HTML to text
      ...options,
    };

    const job = await Queue.add('emails', mailData);
    return job.id;
  }

  async sendTemplate(template, subject, data = {}) {
    const html = pug.renderFile(`${__dirname}/../templates/${template}.pug`, data);
    return await this.send(subject, html);
  }

  async sendMany(recipients, subject, html) {
    const jobs = recipients.map((to) => ({
      data: {
        to,
        from: config.email.from,
        subject,
        html,
        text: html.replace(/<[^>]*>/g, ''),
      },
    }));

    const results = await Queue.addMany('emails', jobs);
    return results.map((r) => r.id);
  }

  stats() {
    Queue.stats('emails');
  }
}

module.exports = Email;
