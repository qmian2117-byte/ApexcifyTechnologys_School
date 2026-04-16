const nodemailer = require('nodemailer');

const sendEmail = async (options) => {
  // Create a reusable transporter object using SMTP transport
  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || 'sandbox.smtp.mailtrap.io',
    port: process.env.SMTP_PORT || 2525,
    auth: {
      user: process.env.SMTP_EMAIL || 'your_smtp_user',
      pass: process.env.SMTP_PASSWORD || 'your_smtp_password',
    },
  });

  // Setup email data
  const message = {
    from: `${process.env.FROM_NAME || 'EduManage Admin'} <${process.env.FROM_EMAIL || 'noreply@edumanage.com'}>`,
    to: options.email,
    subject: options.subject,
    text: options.message,
    html: options.html || `<p>${options.message}</p>`,
  };

  // Send email
  const info = await transporter.sendMail(message);
  console.log('Message sent: %s', info.messageId);
};

module.exports = sendEmail;
