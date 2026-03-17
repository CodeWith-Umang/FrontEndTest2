import React, { useEffect, useState } from "react";
import api from "../services/api";
import {
  Container,
  Typography,
  Button,
  Box,
  List,
  ListItem,
  ListItemText,
} from "@mui/material";

const Queue = () => {
  const [queue, setQueue] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  const fetchQueue = async () => {
    try {
      const res = await api.get(`/queue?date=${today}`);
      setQueue(res.data || []);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchQueue();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.patch(`/queue/${id}`, { status });
      fetchQueue(); // refresh
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <Container>
      <Typography variant="h5" sx={{ mb: 2 }}>
        Queue (Today)
      </Typography>

      <List>
        {queue.map((q) => (
          <ListItem key={q.id}>
            <ListItemText
              primary={`Token: ${q.tokenNumber} - ${q.patientName}`}
              secondary={`Status: ${q.status}`}
            />

            <Box>
              <Button onClick={() => updateStatus(q.id, "in_progress")}>
                Start
              </Button>

              <Button onClick={() => updateStatus(q.id, "done")}>Done</Button>

              <Button onClick={() => updateStatus(q.id, "skipped")}>
                Skip
              </Button>
            </Box>
          </ListItem>
        ))}
      </List>
    </Container>
  );
};

export default Queue;
