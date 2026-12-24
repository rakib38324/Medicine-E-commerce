import nodemailer from 'nodemailer';
import config from '../config/config';

export const sendEmail = async (subject: string, to: string, html: string) => {
  const { email_app_user: user, email_app_password: pass } = config;

  // Nobody waits for this function, so an error that leaves it would stop the whole server.
  if (!user || !pass) {
    console.error(
      'Email not sent: Email_APP_USER or Email_APP_PASSWORD is missing in the settings.',
    );
    return;
  }

  const transporter = nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: config.NODE_ENV === 'develop',
    auth: { user, pass },
  });

  try {
    await transporter.sendMail({
      from: user, // sender address
      to, // list of receivers
      subject, // Subject line
      text: '', // plain text body
      html, // html body
    });
  } catch (error) {
    console.error(
      'Email not sent:',
      error instanceof Error ? error.message : error,
    );
  }
};
