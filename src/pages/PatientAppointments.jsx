import React, { useEffect, useState } from "react";
import api from "../services/api";
import {
  Container,
  Typography,
  TextField,
  Button,
  Box,
  List,
  ListItem,
  ListItemText,
  MenuItem,
} from "@mui/material";

const PatientAppointments = () => {
  const [date, setDate] = useState("");
  const [timeSlot, setTimeSlot] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [appointments, setAppointments] = useState([]);
  const [doctors, setDoctors] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments/my");
      setAppointments(res.data || []);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  const fetchDoctors = async () => {
    try {
      const res = await api.get("/admin/users");
      const doctorList = (res.data || []).filter((u) => u.role === "doctor");
      setDoctors(doctorList);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchAppointments();
    fetchDoctors();
  }, []);

  const bookAppointment = async () => {
    try {
      await api.post("/appointments", {
        date,
        timeSlot,
        doctorId: Number(doctorId),
      });

      alert("Appointment booked");

      setDate("");
      setTimeSlot("");
      setDoctorId("");

      fetchAppointments();
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Book Appointment
      </Typography>

      <Box sx={{ mb: 3 }}>
        <TextField
          type="date"
          fullWidth
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        <TextField
          label="Time Slot (10:00-10:30)"
          fullWidth
          sx={{ mt: 2 }}
          value={timeSlot}
          onChange={(e) => setTimeSlot(e.target.value)}
        />

        <TextField
          select
          label="Select Doctor"
          fullWidth
          sx={{ mt: 2 }}
          value={doctorId}
          onChange={(e) => setDoctorId(e.target.value)}
        >
          {doctors.map((doc) => (
            <MenuItem key={doc.id} value={doc.id}>
              {doc.name}
            </MenuItem>
          ))}
        </TextField>

        <Button variant="contained" sx={{ mt: 2 }} onClick={bookAppointment}>
          Book Appointment
        </Button>
      </Box>

      <Typography variant="h6">My Appointments</Typography>

      <List>
        {appointments.map((a) => (
          <ListItem key={a.id}>
            <ListItemText
              primary={`Date: ${a.date} | Slot: ${a.timeSlot}`}
              secondary={`Status: ${a.status} | Token: ${a.tokenNumber}`}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default PatientAppointments;
