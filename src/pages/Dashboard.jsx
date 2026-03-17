import React, { useEffect } from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";
import QueueTable from "../components/QueueTable";
import { Outlet, useNavigate } from "react-router-dom";
import { useAuth } from "../context/authProvider";

export default function Dashboard() {
  const navigate = useNavigate();
  const { isAuthenticated, user, loading } = useAuth();

  useEffect(() => {
    if (!loading && !isAuthenticated) {
      navigate("/login");
    }
  }, [loading, isAuthenticated]);


  const stats = [
    { title: "Doctors", value: 5 },
    { title: "Patients", value: 120 },
    { title: "Appointments Today", value: 18 },
    { title: "Waiting Queue", value: 6 },
  ];

  return (
    <>
      <Grid container spacing={3}>
        {stats.map((item) => (
          <Grid item xs={12} md={3} key={item.title}>
            <Card>
              <CardContent>
                <Typography variant="h6">{item.title}</Typography>

                <Typography variant="h4">{item.value}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <h1>Welcome - {user?.name}</h1>
      <QueueTable />
    </>
  );
}
