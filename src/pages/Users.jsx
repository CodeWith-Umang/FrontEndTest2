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

const Users = () => {
  const [users, setUsers] = useState({
    name: "",
    email: "",
    password: "",
    role: "",
    phone: "",
  });

  const [error, setError] = useState(null);
  const [userList, setUserList] = useState([]);

  const fetchUsers = async () => {
    try {
      const res = await api.get("/admin/users");

      setUserList(res.data);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch users");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <Container maxWidth="sm">
      {/* user list */}
      <Box sx={{ mt: 5 }}>
        <Typography variant="h6">All Users</Typography>

        <List>
          {userList.length === 0 ? (
            <Typography>No users found</Typography>
          ) : (
            userList.map((u, index) => (
              <React.Fragment key={u.id || index}>
                <ListItem>
                  <ListItemText
                    primary={`${u.name} (${u.role})`}
                    secondary={u.email}
                  />
                </ListItem>
                <Divider />
              </React.Fragment>
            ))
          )}
        </List>
      </Box>
    </Container>
  );
};

export default Users;
