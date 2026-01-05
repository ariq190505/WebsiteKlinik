import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { ThemeProvider, CssBaseline } from "@mui/material";
import theme from "./theme/theme";
import "react-toastify/dist/ReactToastify.css";

// Layouts
import MainLayout from "./components/layout/MainLayout";
import AdminLayout from "./components/layout/AdminLayout";
import PrivateRoute from "./components/PrivateRoute";

// Public Pages
import Home from "./pages/public/Home";
import About from "./pages/public/About";
import Services from "./pages/public/Services";
import Doctors from "./pages/public/Doctors";
import Booking from "./pages/public/Booking";
import Contact from "./pages/public/Contact";

// Admin Pages
import Login from "./pages/admin/Login";
import Dashboard from "./pages/admin/Dashboard";
import BookingManagement from "./pages/admin/BookingManagement";
import MedicineManagement from "./pages/admin/MedicineManagement";
import StockManagement from "./pages/admin/StockManagement";
import MedicalRecords from "./pages/admin/MedicalRecords";
import Reports from "./pages/admin/Reports";
import PaymentManagement from "./pages/admin/PaymentManagement";
import PatientManagement from "./pages/admin/PatientManagement";

// Patient Pages
import PatientLayout from "./components/layout/PatientLayout";
import PatientDashboard from "./pages/patient/PatientDashboard";
import MyBookings from "./pages/patient/MyBookings";
import MyMedicalRecords from "./pages/patient/MyMedicalRecords";
import NewBooking from "./pages/patient/NewBooking";
import MyInvoices from "./pages/patient/MyInvoices";


export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<MainLayout><Home /></MainLayout>} />
          <Route path="/about" element={<MainLayout><About /></MainLayout>} />
          <Route path="/services" element={<MainLayout><Services /></MainLayout>} />
          <Route path="/doctors" element={<MainLayout><Doctors /></MainLayout>} />
          <Route path="/booking" element={<MainLayout><Booking /></MainLayout>} />
          <Route path="/contact" element={<MainLayout><Contact /></MainLayout>} />

          <Route path="/login" element={<Login />} />

          {/* Patient Routes */}
          <Route path="/patient" element={<Navigate to="/patient/dashboard" />} />
          <Route path="/patient" element={
            <PrivateRoute>
              <PatientLayout />
            </PrivateRoute>
          }>
            <Route path="dashboard" element={<PatientDashboard />} />
            <Route path="my-bookings" element={<MyBookings />} />
            <Route path="medical-records" element={<MyMedicalRecords />} />
            <Route path="new-booking" element={<NewBooking />} />
            <Route path="my-invoices" element={<MyInvoices />} />
          </Route>

          {/* Admin Routes */}
          <Route path="/admin/login" element={<Navigate to="/login" />} />

          <Route path="/admin/dashboard" element={
            <PrivateRoute>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </PrivateRoute>
          } />

          <Route path="/admin/bookings" element={
            <PrivateRoute>
              <AdminLayout>
                <BookingManagement />
              </AdminLayout>
            </PrivateRoute>
          } />

          <Route path="/admin/medical-records" element={
            <PrivateRoute>
              <AdminLayout>
                <MedicalRecords />
              </AdminLayout>
            </PrivateRoute>
          } />

          <Route path="/admin/medicines" element={
            <PrivateRoute>
              <AdminLayout>
                <MedicineManagement />
              </AdminLayout>
            </PrivateRoute>
          } />

          <Route path="/admin/stock" element={
            <PrivateRoute>
              <AdminLayout>
                <StockManagement />
              </AdminLayout>
            </PrivateRoute>
          } />

          <Route path="/admin/reports" element={
            <PrivateRoute>
              <AdminLayout>
                <Reports />
              </AdminLayout>
            </PrivateRoute>
          } />

          <Route path="/admin/payments" element={
            <PrivateRoute>
              <AdminLayout>
                <PaymentManagement />
              </AdminLayout>
            </PrivateRoute>
          } />

          <Route path="/admin/patients" element={
            <PrivateRoute>
              <AdminLayout>
                <PatientManagement />
              </AdminLayout>
            </PrivateRoute>
          } />



          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>

        <ToastContainer position="top-right" autoClose={3000} />
      </Router>
    </ThemeProvider>
  );
}
