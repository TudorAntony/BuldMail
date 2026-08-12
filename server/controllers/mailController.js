const nodemailer = require('nodemailer');
const Email = require('../models/Email');

const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

const sendBulkMail = async (req, res) => {
  const { subject, body, recipients } = req.body;

  if (!subject || !body || !recipients || recipients.length === 0) {
    return res.status(400).json({ message: 'Subject, body, and at least one recipient are required.' });
  }

  try {
    await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: recipients.join(','),
      subject,
      text: body,
    });

    const record = await Email.create({ subject, body, recipients, status: 'sent' });
    return res.status(200).json({ message: 'Email sent successfully!', data: record });

  } catch (err) {
    const record = await Email.create({ subject, body, recipients, status: 'failed', errorMessage: err.message });
    return res.status(500).json({ message: 'Failed to send email.', error: err.message, data: record });
  }
};

module.exports = { sendBulkMail };