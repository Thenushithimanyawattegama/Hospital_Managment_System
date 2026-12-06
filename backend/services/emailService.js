import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
  service: "gmail", // active mail service
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS, // App Password generated from Gmail account
  },
});

export const sendAppointmentEmail = async (toEmail, patientName, doctorName, date, time) => {
  const mailOptions = {
    from: process.env.EMAIL_USER,
    to: toEmail,
    subject: "🏥 Appointment Confirmation Details",
    html: `
      <h3>Dear ${patientName},</h3>
      <p>Your appointment has been successfully confirmed.</p>
      <ul>
        <li><b>Doctor:</b> ${doctorName}</li>
        <li><b>Date:</b> ${date}</li>
        <li><b>Time:</b> ${time}</li>
      </ul>
      <p>Thank you for choosing our medical center.</p>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    console.log("Confirmation Email Sent successfully!");
  } catch (error) {
    console.error("Email Delivery Failed:", error);
    throw error;
  }
};