import React, { useEffect, useState } from "react";
import api from "../services/api";
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const DoctorAppointments = () => {
  const [appointments, setAppointments] = useState([]);

  const fetchAppointments = async () => {
    try {
      const res = await api.get("/appointments");
      setAppointments(res.data || []);
    } catch (err) {
      console.log(err.response?.data);
    }
  };

  useEffect(() => {
    fetchAppointments();
  }, []);

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        All Appointments
      </Typography>

      <List>
        {appointments.map((a) => (
          <ListItem key={a.id}>
            <ListItemText
              primary={`Patient: ${a.patientName}`}
              secondary={`Date: ${a.date} | Slot: ${a.timeSlot} | Status: ${a.status}`}
            />
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default DoctorAppointments;
