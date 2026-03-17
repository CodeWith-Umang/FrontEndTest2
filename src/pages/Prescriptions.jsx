import React, { useEffect, useState } from "react";
import api from "../services/api";
import {
  Container,
  Typography,
  List,
  ListItem,
  ListItemText,
  Box,
  TextField,
  Button,
} from "@mui/material";

const Prescription = () => {
  const [queue, setQueue] = useState([]);
  const [formData, setFormData] = useState({});

  const fetchQueue = async () => {
    try {
      const res = await api.get("/doctor/queue");
      setQueue(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const handleChange = (appointmentId, field, value) => {
    setFormData({
      ...formData,
      [appointmentId]: {
        ...formData[appointmentId],
        [field]: value,
      },
    });
  };

  const submitPrescription = async (appointmentId) => {
    try {
      const data = formData[appointmentId];

      await api.post(`/prescriptions/${appointmentId}`, {
        medicines: data?.medicines,
        notes: data?.notes,
      });

      alert("Prescription added");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Doctor Queue
      </Typography>

      <List>
        {queue.map((item) => (
          <ListItem
            key={item.appointmentId}
            sx={{ flexDirection: "column", alignItems: "start" }}
          >
            <ListItemText
              primary={`Token: ${item.tokenNumber} - ${item.patientName}`}
              secondary={`Appointment ID: ${item.appointmentId}`}
            />

            <Box sx={{ width: "100%", mt: 1 }}>
              <TextField
                fullWidth
                label="Medicines"
                margin="normal"
                onChange={(e) =>
                  handleChange(item.appointmentId, "medicines", e.target.value)
                }
              />

              <TextField
                fullWidth
                label="Notes"
                margin="normal"
                onChange={(e) =>
                  handleChange(item.appointmentId, "notes", e.target.value)
                }
              />

              <Button
                variant="contained"
                sx={{ mt: 1 }}
                onClick={() => submitPrescription(item.appointmentId)}
              >
                Add Prescription
              </Button>
            </Box>
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default Prescription;
