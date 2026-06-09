import nodemailer from 'nodemailer'
import { config } from 'dotenv'
config()

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.EMAIL_NAME,
    pass: process.env.EMAIL_PASSWORD,
  },
});

const sendOtpEmail = async (to, otp) => {
  await transporter.sendMail({
    from: `"Auth Service" <${process.env.EMAIL_NAME}>`,
    to,
    subject: "Email tastiqlash kodi",
    html: `
        <h2>Email tasdiqlash</h2>
        <p>Sizning tastiqlash kodingiz </p>
        <h1>${otp}</h1>
        <p>Kodingizni amal qilish muaddati 5 daqiqa</p>
        `,
  });
};

export {
    sendOtpEmail
}