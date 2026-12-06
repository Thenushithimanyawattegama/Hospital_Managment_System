import React from "react";
import {
    Routes,
    Route,
    Navigate
} from "react-router-dom";

// Components
import Navbar from "./components/navbar";
import ChatBox from "./components/ChatBox";
import ProtectedRoute from "./components/ProtectedRoute";

// Public Pages
import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Doctors from "./pages/Doctors";
import Contact from "./pages/contact";

// Login Pages
import PatientLogin from "./pages/PatientLogin";
import DoctorLogin from "./pages/DoctorLogin";
import PharmacyLogin from "./pages/PharmacyLogin";
import LabLogin from "./pages/LabLogin";

// Register
import PatientRegister from "./pages/PatientRegister";
import DoctorRegister from "./pages/DoctorRegister";

// Dashboards
import AdminDashboard from "./pages/AdminDashboard";
import PatientDashboard from "./pages/PatientDashboard";
import DoctorDashboard from "./pages/DoctorDashboard";
import PharmacyDashboard from "./pages/PharmacyDashboard";
import LaboratoryDashboard from "./pages/LaboratoryDashboard";

// Pharmacy
import Pharmacy from "./pages/Pharmacy";
import Cart from "./pages/Cart";
import OrderHistory from "./pages/OrderHistory";
import IssuePrescription from "./pages/IssuePrescription";

// Nurse
import NursePortal from "./pages/NursePortal";

// Emergency
import EmergencyDashboard from "./pages/EmergencyDashboard";
import BedManagement from "./pages/BedManagement";

// Laboratory
import AddLabRequest from "./pages/AddLabRequest";
import LabRequests from "./pages/LabRequests"; // 👈 Queue පිටුව
import LabResults from "./pages/LabResults";   // 👈 Results පිටුව
import ViewLabReports from "./pages/ViewLabReports"; // 👈 Reports පිටුව

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        {/* ================= PUBLIC ================= */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/doctors" element={<Doctors />} />
        <Route path="contact" element={<Contact />} />

        {/* ================= LOGIN ================= */}
        <Route path="/login" element={<Login />} />
        <Route path="/patient/login" element={<PatientLogin />} />
        <Route path="/doctor-login" element={<DoctorLogin />} />
        <Route path="/pharmacy-login" element={<PharmacyLogin />} />
        <Route path="/lab-login" element={<LabLogin />} />

        {/* ================= REGISTER ================= */}
        <Route path="/patient-register" element={<PatientRegister />} />
        <Route path="/doctor-register" element={<DoctorRegister />} />

        {/* ================= ADMIN ================= */}
        <Route
          path="/admin-dashboard"
          element={
            <ProtectedRoute allowedRole={["admin"]}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= PATIENT ================= */}
        <Route
          path="/patient-dashboard"
          element={
            <ProtectedRoute allowedRole={["patient"]}>
              <PatientDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= DOCTOR ================= */}
        <Route
          path="/doctor-dashboard"
          element={
            <ProtectedRoute allowedRole={["doctor"]}>
              <DoctorDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= PHARMACY ================= */}
        <Route path="/pharmacy" element={<Pharmacy />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/orders" element={<OrderHistory />} />
        <Route
          path="/pharmacy-dashboard"
          element={
            <ProtectedRoute allowedRole={["pharmacy"]}>
              <PharmacyDashboard />
            </ProtectedRoute>
          }
        />
        <Route
          path="/pharmacy/prescription"
          element={
            <ProtectedRoute allowedRole={["pharmacy"]}>
              <IssuePrescription />
            </ProtectedRoute>
          }
        />

        {/* ================= NURSE ================= */}
       <Route path="/nurse-portal" element={<NursePortal />} />

        {/* ================= EMERGENCY ================= */}
        <Route
          path="/emergency"
          element={
            <ProtectedRoute>
              <EmergencyDashboard />
            </ProtectedRoute>
          }
        />

        {/* ================= BEDS ================= */}
        <Route
          path="/beds"
          element={
            <ProtectedRoute>
              <BedManagement />
            </ProtectedRoute>
          }
        />

        {/* ================= LAB ================= */}
        <Route
          path="/laboratory-dashboard"
          element={
            <ProtectedRoute>
              <LaboratoryDashboard />
            </ProtectedRoute>
          }
        />
        <Route path="/add-lab" element={<AddLabRequest />} />
        <Route path="/lab-requests" element={<LabRequests />} />
        <Route path="/lab-results" element={<LabResults />} />
        <Route path="/lab-reports" element={<ViewLabReports />} />

        {/* ================= CHAT ================= */}
        <Route path="/chat" element={<ChatBox />} />

        {/* DEFAULT */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}

export default App;