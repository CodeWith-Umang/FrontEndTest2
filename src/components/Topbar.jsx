import React from "react";
import { AppBar, Toolbar, Typography, Button } from "@mui/material";
import { useAuth } from "../context/authProvider";
import { logoutService } from "../services/authService";

export default function Topbar() {
  const { user } = useAuth();
  return (
    <AppBar position="static" sx={{ background: "#1976d2" }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          {user?.clinicName}
        </Typography>

        <Typography sx={{ mr: 3 }}>{user?.role}</Typography>

        <Button color="inherit" onClick={() => logoutService()}>
          Logout
        </Button>
      </Toolbar>
    </AppBar>
  );
}
