// File Path: src/components/Appointment.js
import axios from "axios";

function Appointment() {
  const bookAppointment = async () => {
    try {
      // The backend uses these explicit fields to send confirmations via Nodemailer / Twilio
      await axios.post("http://localhost:5000/api/appointments/book", {
        patient_id: 1,
        doctor_id: 4,
        doctor_name: "Dr. Kumar",
        appointment_date: "2026-07-05", 
        appointment_time: "10:30",
        patient_name: "John Doe",
        patient_email: "thenushiwattegama486@gmail.com", // Triggered for email automated updates
        patient_phone: "0717217446"               // Triggered for instant SMS triggers
      });

      alert("Appointment booked successfully!");
    } catch (err) {
      console.error("Booking error:", err);
      alert("Failed to placeholder book appointment.");
    }
  };

  return (
    <button onClick={bookAppointment} style={{ padding: "10px 20px", cursor: "pointer" }}>
      Book Appointment
    </button>
  );
}

export default Appointment;