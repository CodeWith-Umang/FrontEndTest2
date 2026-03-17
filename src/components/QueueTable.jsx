import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Paper,
  Typography,
} from "@mui/material";

export default function QueueTable() {
  const queue = [
    { token: 1, patient: "Rahul Patel", status: "waiting" },
    { token: 2, patient: "Mehul Shah", status: "in_progress" },
    { token: 3, patient: "Karan Mehta", status: "done" },
  ];

  return (
    <Paper sx={{ mt: 4, p: 2 }}>
      <Typography variant="h6" sx={{ mb: 2 }}>
        Today's Queue
      </Typography>

      <Table>
        <TableHead>
          <TableRow>
            <TableCell>Token</TableCell>
            <TableCell>Patient</TableCell>
            <TableCell>Status</TableCell>
          </TableRow>
        </TableHead>

        <TableBody>
          {queue.map((item) => (
            <TableRow key={item.token}>
              <TableCell>{item.token}</TableCell>
              <TableCell>{item.patient}</TableCell>
              <TableCell>{item.status}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Paper>
  );
}
