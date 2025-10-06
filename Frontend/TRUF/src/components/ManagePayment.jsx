
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Button,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ManagePayment = () => {
  const [bookings, setBookings] = useState([]);
  const navigate = useNavigate();

  // ✅ Fetch all bookings
  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5900/api/booking");
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  return (
    <Box p={3}>
      <Button
                  variant="contained"
                 
                  onClick={() => navigate("/admindashboard")}
                  sx={{ borderRadius: "8px" ,marginLeft:"0px",marginBottom:"20px", backgroundColor:"green"}}
                >
                  Go Back
                </Button>
        
      <Typography variant="h4" gutterBottom marginLeft={55} fontSize={"35px"}>
        Manage Payments
      </Typography>
         
      <TableContainer component={Paper}>
        <Table >
          <TableHead>
            <TableRow>
              <TableCell><b>Booking ID</b></TableCell>
              <TableCell><b>Name</b></TableCell>
              <TableCell><b>Contact</b></TableCell>
              <TableCell><b>Turf</b></TableCell>
              <TableCell><b>Date</b></TableCell>
              <TableCell><b>Time</b></TableCell>
              <TableCell><b>Amount</b></TableCell>
              <TableCell><b>Status</b></TableCell>
              <TableCell><b>Action</b></TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {bookings.map((booking) => (
              <TableRow key={booking._id}>
                <TableCell>{booking.bookingId}</TableCell>
                <TableCell>{booking.name}</TableCell>
                <TableCell>{booking.contact}</TableCell>
                <TableCell>{booking.turf?.name}</TableCell>
                <TableCell>{new Date(booking.date).toLocaleDateString()}</TableCell>
                <TableCell>
                  {booking.startTime} - {booking.endTime}
                </TableCell>
                <TableCell>₹{booking.totalPrice}</TableCell>
                <TableCell>{booking.status}</TableCell>
                <TableCell>
                  <Button
                    size="small"
                    variant="contained"
                    onClick={() => navigate(`/payment/${booking._id}`)}
                    sx={{
                      backgroundColor:
                        booking.status === "Booked" ? "green" : "orange",
                      "&:hover": {
                        backgroundColor:
                          booking.status === "Booked" ? "darkgreen" : "#ff9933",
                      },
                    }}
                  >
                    {booking.status === "Booked" ? "Booked " : "Pending..."}
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
};

export default ManagePayment;

