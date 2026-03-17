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

const Reports = () => {
  const [queue, setQueue] = useState([]);
  const [formData, setFormData] = useState({});

  const fetchQueue = async () => {
    try {
      const res = await api.get("/doctor/queue");
      setQueue(res.data);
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

  const submitReport = async (appointmentId) => {
    try {
      const data = formData[appointmentId];

      await api.post(`/reports/${appointmentId}`, {
        diagnosis: data?.diagnosis,
        tests: data?.tests,
        remarks: data?.remarks,
      });

      alert("Report added");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Doctor Reports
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
                label="Diagnosis"
                margin="normal"
                onChange={(e) =>
                  handleChange(item.appointmentId, "diagnosis", e.target.value)
                }
              />

              <TextField
                fullWidth
                label="Tests"
                margin="normal"
                onChange={(e) =>
                  handleChange(item.appointmentId, "tests", e.target.value)
                }
              />

              <TextField
                fullWidth
                label="Remarks"
                margin="normal"
                onChange={(e) =>
                  handleChange(item.appointmentId, "remarks", e.target.value)
                }
              />

              <Button
                variant="contained"
                sx={{ mt: 1 }}
                onClick={() => submitReport(item.appointmentId)}
              >
                Add Report
              </Button>
            </Box>
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default Reports;
