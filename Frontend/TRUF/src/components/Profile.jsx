
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Button, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper, Typography, Box } from "@mui/material";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const [profiles, setProfiles] = useState([]);
const navigate = useNavigate();


  // Fetch all profiles
  const fetchProfiles = async () => {
    try {
      const res = await axios.get("http://localhost:5900/reg/user/all");
      setProfiles(res.data);
    } catch (err) {
      console.error("Error fetching profiles:", err);
    }
  };

  useEffect(() => {
    fetchProfiles();
  }, []);

  // Delete a user
  const deleteUser = async (UserId, phone) => {
    const confirmDelete = window.confirm(`Are you sure you want to delete ${UserId}?`);
    if (!confirmDelete) return;

    try {
      await axios.delete("http://localhost:5900/reg/delete", {
        data: { UserId, phone },
      });

      // Remove deleted user from state
      setProfiles(profiles.filter(u => u.UserId !== UserId || u.phone !== phone));
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  return (
    <Box
      sx={{
        maxWidth: "1000px",
        margin: "",
        padding: "0px",
        marginTop: "0px",
        backgroundColor: "",
        borderRadius: "12px",
        //boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        height: "auto",
        marginLeft:"80px"
      }}
    >
      <Button style={{marginLeft:"90%", marginTop:"20px",backgroundColor:"green"}}
                              size="small"
                              variant="contained"
                              
                              onClick={() => navigate("/admindashboard")}
                        
                            >
                              Goback
                            </Button>
      <Typography variant="h5" gutterBottom align="center" sx={{ fontWeight: "bold" }}>
        User Profiles
      </Typography>

      <TableContainer component={Paper} sx={{ borderRadius: "10px" }}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: "green" }}>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>User ID</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Phone Number</TableCell>
              <TableCell sx={{ color: "white", fontWeight: "bold" }}>Manage</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {profiles.map((profile, index) => (
              <TableRow key={index} hover>
                <TableCell>{profile.UserId}</TableCell>
                <TableCell>{profile.phone}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    variant="contained"
                    color="error"
                    onClick={() => deleteUser(profile.UserId, profile.phone)}
                  >
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {profiles.length === 0 && (
              <TableRow>
                <TableCell colSpan={3} align="center">No users found</TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </TableContainer>
      
    </Box>
  );
};

export default Profile;

