import { BrowserRouter, Routes, Route } from "react-router-dom";

import DashboardLayout from "./layouts/dashboardLayout";

import LoginPage from "./pages/LoginPage";
import Dashboard from "./pages/Dashboard";
import PatientAppointments from "./pages/PatientAppointments";
import Queue from "./pages/Queue";
import Users from "./pages/Users";
import Prescriptions from "./pages/Prescriptions";
import Reports from "./pages/Reports";
import { AuthProvider } from "./context/authProvider";
import ProtectedRoute from "./services/ProtectedRoute";
import Doctors from "./pages/Doctors";
import Admin from "./pages/Admin";
import DoctorAppointments from "./pages/DoctorAppointments";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/login" element={<LoginPage />} />

          <Route
            element={
              <ProtectedRoute>
                <DashboardLayout />
              </ProtectedRoute>
            }
          >
            <Route path="/" element={<Dashboard />} />

            {/* ADMIN ONLY */}
            <Route
              path="/admin"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Admin />
                </ProtectedRoute>
              }
            />

            <Route
              path="/users"
              element={
                <ProtectedRoute allowedRoles={["admin"]}>
                  <Users />
                </ProtectedRoute>
              }
            />

            {/* DOCTOR ONLY */}
            <Route
              path="/doctors"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <Doctors />
                </ProtectedRoute>
              }
            />

            <Route
              path="/prescriptions"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <Prescriptions />
                </ProtectedRoute>
              }
            />

            <Route
              path="/doctor/appointments"
              element={
                <ProtectedRoute allowedRoles={["doctor"]}>
                  <DoctorAppointments />
                </ProtectedRoute>
              }
            />

            {/* RECEPTIONIST + DOCTOR */}
            <Route
              path="/queue"
              element={
                <ProtectedRoute allowedRoles={["doctor", "receptionist"]}>
                  <Queue />
                </ProtectedRoute>
              }
            />

            {/* PATIENT */}
            <Route
              path="/appointments"
              element={
                <ProtectedRoute allowedRoles={["patient"]}>
                  <PatientAppointments />
                </ProtectedRoute>
              }
            />

            {/* COMMON */}
            <Route path="/reports" element={<Reports />} />
          </Route>
        </Routes>
        ;
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
