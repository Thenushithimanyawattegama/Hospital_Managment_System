import twilio from "twilio";

const accountSid = process.env.TWILIO_ACCOUNT_SID;
const authToken = process.env.TWILIO_AUTH_TOKEN;
const client = twilio(accountSid, authToken);

export const sendAppointmentSMS = async (toPhone, doctorName, date, time) => {
  try {
    const message = await client.messages.create({
      body: `Hello! Your appointment with ${doctorName} on ${date} at ${time} has been successfully booked. Thank you!`,
      from: process.env.TWILIO_PHONE_NUMBER, // Your purchased Twilio phone number
      to: toPhone, // Patient phone number (e.g., +1234567890)
    });
    console.log("SMS Sent Successfully:", message.sid);
    return message;
  } catch (error) {
    console.error("SMS Delivery Failed:", error);
    throw error;
  }
};