import express from "express";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

// ================= ROUTE IMPORTS =================

// Authentication
import authRoutes from "./routes/authRoutes.js";

// Patients
import patientRoutes from "./routes/patientRoutes.js";

// Doctors
import doctorRoutes from "./routes/doctorRoutes.js";
import doctorVitalsRoutes from "./routes/doctorVitalsRoutes.js";

// Admin
import adminRoutes from "./routes/adminRoutes.js";

// Reports
import reportRoutes from "./routes/reports.js";

// Appointments
import appointmentRoutes from "./routes/appointments.js";

// Messages
import messageRoutes from "./routes/messageRoutes.js";

// Specialist
import specialistRoutes from "./routes/specialistRoutes.js";

// Doctor Dashboard
import doctorDashboardRoutes from "./routes/doctorDashboard.js";

// Slots
import slotRoutes from "./routes/slotRoutes.js";

// Pharmacy
import pharmacyRoutes from "./routes/pharmacyRoutes.js";

// Nurse
import nurseRoutes from "./routes/nurseRoutes.js";
import vitalRoutes from "./routes/vitals.js";
import wardRoutes from "./routes/wards.js";
import scheduleRoutes from "./routes/schedules.js";

// Emergency
import bedRoutes from "./routes/bedRoutes.js";
import emergencyRoutes from "./routes/emergencyRoutes.js";

// Laboratory
import laboratoryRoutes from "./routes/laboratoryRoutes.js";

// Dashboard
import dashboardRoutes from "./routes/dashboardRoutes.js";

// CMS Route Import
import cmsRoutes from "./routes/cms.js"; 

import staffRoutes from "./routes/staff.js";

import contactRoutes from "./routes/contactRoutes.js";

// ================= MIDDLEWARE =================

app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  })
);

// ================= STATIC FILES =================

app.use("/uploads", express.static("uploads"));

// ================= HOME =================

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Hospital Management System API Running 🚀",
  });
});

// ================= API ROUTES =================
app.use("/api", contactRoutes);
// Authentication
app.use("/api/auth", authRoutes);

// Patients
app.use("/api/patients", patientRoutes);

// Doctors
app.use("/api/doctors", doctorRoutes);

// Doctor Vitals
app.use("/api/doctor-vitals", doctorVitalsRoutes);

// Admin
app.use("/api/admin", adminRoutes);

// Reports
app.use("/api/reports", reportRoutes);

// Appointments
app.use("/api/appointments", appointmentRoutes);

// Messages
app.use("/api/messages", messageRoutes);

// Specialist
app.use("/api/specialist", specialistRoutes);

// Doctor Dashboard
app.use("/api/doctor-dashboard", doctorDashboardRoutes);

// Slots
app.use("/api/slots", slotRoutes);

// Pharmacy
app.use("/api/pharmacy", pharmacyRoutes);

// Nurse
// Add this in your main server file under the API ROUTES section
app.use("/api/nurse", nurseRoutes);
app.use("/api/nurse/vitals", vitalRoutes);
app.use("/api/nurse/wards", wardRoutes);       // This fixes the /api/nurse/wards 404
app.use("/api/nurse/treatments", scheduleRoutes);
// Emergency
app.use("/api/beds", bedRoutes);
app.use("/api/emergency", emergencyRoutes);

// Laboratory
app.use("/api/laboratory", laboratoryRoutes);

// Dashboard
app.use("/api/dashboard", dashboardRoutes);

// 🔧 FIX: 'laboratoryRouter' වෙනුවට ඉහළින් import කර ඇති 'laboratoryRoutes' නිවැරදිව යොදවන ලදී.
// React Frontend එකෙන් '/api/doctor-vitals/requests' ලෙස එන රික්වෙස්ට් ලැබ් රවුටරයට සම්බන්ධ කිරීම:
app.use("/api/doctor-vitals", laboratoryRoutes);

// CMS
app.use("/api/cms", cmsRoutes);

// Change this line (found right under the CMS route line):
app.use("/api/staff", staffRoutes);

// ================= 404 =================

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "API Route Not Found",
    url: req.originalUrl,
  });
});

// ================= ERROR HANDLER =================

app.use((err, req, res, next) => {
  console.error(err);

  res.status(500).json({
    success: false,
    message: "Internal Server Error",
    error: err.message,
  });
});

// ================= SERVER =================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});