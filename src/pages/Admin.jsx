import React, { useState, useEffect } from "react";
import {
  Container,
  TextField,
  Button,
  Typography,
  Box,
  Avatar,
  MenuItem,
  List,
  ListItem,
  ListItemText,
  Divider,
} from "@mui/material";
import LockOutlinedIcon from "@mui/icons-material/LockOutlined";
import api from "../services/api";

const Admin = () => {
  const [users, setUsers] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    phone: "",
  });

  const [error, setError] = useState(null);

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      await api.post("/admin/users", users);

      alert("User created successfully");

      setUsers({
        name: "",
        email: "",
        password: "",
        role: "",
        phone: "",
      });

      setError(null);

      fetchUsers();
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 2, textAlign: "center" }}>
        <Avatar sx={{ m: 1, bgcolor: "secondary.main", mx: "auto" }}>
          <LockOutlinedIcon />
        </Avatar>

        <Typography variant="h5">Create User</Typography>

        {error && (
          <Typography color="error" sx={{ mt: 1 }}>
            {error}
          </Typography>
        )}

        <Box component="form" onSubmit={handleSubmit} sx={{ mt: 2 }}>
          <TextField
            fullWidth
            margin="normal"
            label="Full Name"
            value={users.name}
            onChange={(e) => setUsers({ ...users, name: e.target.value })}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Email"
            value={users.email}
            onChange={(e) => setUsers({ ...users, email: e.target.value })}
          />

          <TextField
            fullWidth
            margin="normal"
            label="Password"
            type="password"
            value={users.password}
            onChange={(e) => setUsers({ ...users, password: e.target.value })}
          />

          <TextField
            select
            fullWidth
            margin="normal"
            label="Role"
            value={users.role}
            onChange={(e) => setUsers({ ...users, role: e.target.value })}
          >
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="doctor">Doctor</MenuItem>
            <MenuItem value="receptionist">Receptionist</MenuItem>
            <MenuItem value="patient">Patient</MenuItem>
          </TextField>

          <TextField
            fullWidth
            margin="normal"
            label="Phone"
            value={users.phone}
            onChange={(e) => setUsers({ ...users, phone: e.target.value })}
          />

          <Button type="submit" fullWidth variant="contained" sx={{ mt: 2 }}>
            Create User
          </Button>
        </Box>
      </Box>
    </Container>
  );
};

export default Admin;
