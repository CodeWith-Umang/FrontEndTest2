import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/authProvider";
import { Box, Typography, Divider } from "@mui/material";

const Sidebar = () => {
  const { user } = useAuth();

  return (
    <Box
      sx={{
        width: "220px",
        height: "100vh",
        backgroundColor: "#f5f5f5",
        padding: "15px",
        borderRight: "1px solid #ddd",
      }}
    >
      <Typography variant="h6" sx={{ mb: 2 }}>
        Clinic Panel
      </Typography>

      <Divider />

      <Box sx={{ mt: 2 }}>
        <Link to="/" style={linkStyle}>
          Dashboard
        </Link>
      </Box>

      {user?.role === "admin" && (
        <>
          <Box sx={{ mt: 2 }}>
            <Link to="/admin" style={linkStyle}>
              Create User
            </Link>
          </Box>
          <Box sx={{ mt: 1 }}>
            <Link to="/users" style={linkStyle}>
              Users
            </Link>
          </Box>
        </>
      )}

      {user?.role === "doctor" && (
        <>
          <Box sx={{ mt: 2 }}>
            <Link to="/doctors" style={linkStyle}>
              Doctors
            </Link>
          </Box>
          <Box sx={{ mt: 2 }}>
            <Link to="/doctor/appointments" style={linkStyle}>
              Appointments
            </Link>
          </Box>
          <Box sx={{ mt: 1 }}>
            <Link to="/prescriptions" style={linkStyle}>
              Prescriptions
            </Link>
          </Box>
        </>
      )}

      {(user?.role === "doctor" || user?.role === "receptionist") && (
        <Box sx={{ mt: 2 }}>
          <Link to="/queue" style={linkStyle}>
            Queue
          </Link>
        </Box>
      )}

      {/* PATIENT */}
      {user?.role === "patient" && (
        <Box sx={{ mt: 2 }}>
          <Link to="/appointments" style={linkStyle}>
            Appointments
          </Link>
        </Box>
      )}

      {/* COMMON */}
      <Box sx={{ mt: 2 }}>
        <Link to="/reports" style={linkStyle}>
          Reports
        </Link>
      </Box>
    </Box>
  );
};

const linkStyle = {
  textDecoration: "none",
  color: "#333",
  display: "block",
  padding: "6px 0",
};

export default Sidebar;
