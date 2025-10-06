
import React, { useEffect, useState } from "react";
import {
  Card,
  CardContent,
  Typography,
  Button,
  Grid,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Divider,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchBookings();
  }, []);

  const fetchBookings = async () => {
    try {
      const res = await axios.get("http://localhost:5900/api/booking");
      setBookings(res.data);
    } catch (err) {
      console.error("Error fetching bookings:", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5900/api/booking/${id}`);
      fetchBookings();
    } catch (err) {
      console.error("Error deleting booking:", err);
    }
  };

  const handleMarkPaid = async (id) => {
    try {
      await axios.put(`http://localhost:5900/api/booking/pay/${id}`);
      fetchBookings();
    } catch (err) {
      console.error("Error updating booking status:", err);
    }
  };

  return (
    <Box sx={{ p: 4, minHeight: "100vh" }}>
      {/* Back Button */}
      <Button
        variant="contained"
        onClick={() => navigate("/admindashboard")}
        sx={{
          borderRadius: "8px",
          backgroundColor: "green",
          mb: 2,
          float: "right",
        }}
      >
        Go Back
      </Button>

      <Typography
        variant="h4"
        gutterBottom
        fontWeight="bold"
        align="center"
        sx={{ mb: 4 }}
      >
        Manage Bookings
      </Typography>

      <Grid container spacing={3}>
        {bookings.map((booking) => (
          <Grid item xs={12} sm={6} md={4} lg={3} key={booking._id}>
            <Card
              sx={{
                borderRadius: 2,
                border: "1px solid #ccc",
                height: "100%",
                boxShadow: "0px 3px 10px rgba(0,0,0,0.1)",
                transition: "0.3s",
                "&:hover": {
                  transform: "scale(1.03)",
                  boxShadow: "0px 6px 16px rgba(0,0,0,0.2)",
                  backgroundColor: "rgba(0,255,0,0.05)",
                },
              }}
            >
              <CardContent sx={{ p: 2 }}>
                <Typography
                  variant="subtitle1"
                  gutterBottom
                  sx={{ fontWeight: "bold", color: "green" }}
                >
                  {booking.bookingId || booking._id}
                </Typography>

                <Divider sx={{ mb: 1 }} />

                <Typography variant="body2">
                  <strong>Name:</strong> {booking.name}
                </Typography>
                <Typography variant="body2">
                  <strong>Contact:</strong> {booking.contact}
                </Typography>
                <Typography variant="body2">
                  <strong>Date:</strong>{" "}
                  {new Date(booking.date).toLocaleDateString()}
                </Typography>
                <Typography variant="body2">
                  <strong>Time:</strong> {booking.startTime} - {booking.endTime}
                </Typography>
                <Typography variant="body2">
                  <strong>Payment:</strong> {booking.paymentMethod}
                </Typography>

                {/* ✅ Status Indicator */}
                <Typography variant="body2" sx={{ mt: 1 }}>
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        booking.status === "Pending"
                          ? "orange"
                          : booking.status === "Booked"
                          ? "green"
                          : "black",
                      fontWeight: "bold",
                    }}
                  >
                    {booking.status}
                  </span>
                </Typography>

                {/* ✅ Total Price */}
                <Typography variant="body2" sx={{ mt: 1 }}>
                  <strong>Total:</strong> ₹{booking.totalPrice}
                </Typography>

                <Box
                  sx={{
                    mt: 2,
                    display: "flex",
                    justifyContent: "space-between",
                    flexWrap: "wrap",
                    gap: 1,
                  }}
                >
                  <Button
                    variant="outlined"
                    size="small"
                    color="error"
                    onClick={() => handleDelete(booking._id)}
                  >
                    Delete
                  </Button>

                  <Button
                    variant="contained"
                    size="small"
                    onClick={() => setSelectedBooking(booking)}
                    sx={{ backgroundColor: "green" }}
                  >
                    View
                  </Button>

                  {/* ✅ Mark as Paid button (only if Pending) */}
                  {booking.status === "Pending" && (
                    <Button
                      variant="contained"
                      size="small"
                      sx={{ backgroundColor: "orange" }}
                      onClick={() => handleMarkPaid(booking._id)}
                    >
                      Mark as Paid
                    </Button>
                  )}
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Booking Details Dialog */}
      <Dialog
        open={!!selectedBooking}
        onClose={() => setSelectedBooking(null)}
        maxWidth="sm"
        fullWidth
      >
        <DialogTitle sx={{ fontWeight: "bold" }}>Booking Details</DialogTitle>
        <DialogContent dividers>
          {selectedBooking && (
            <Box sx={{ lineHeight: 2 }}>
              <Typography>
                <strong>Booking ID:</strong> {selectedBooking.bookingId}
              </Typography>
              <Typography>
                <strong>Name:</strong> {selectedBooking.name}
              </Typography>
              <Typography>
                <strong>Contact:</strong> {selectedBooking.contact}
              </Typography>
              <Typography>
                <strong>Date:</strong>{" "}
                {new Date(selectedBooking.date).toLocaleDateString()}
              </Typography>
              <Typography>
                <strong>Start Time:</strong> {selectedBooking.startTime}
              </Typography>
              <Typography>
                <strong>End Time:</strong> {selectedBooking.endTime}
              </Typography>
              <Typography>
                <strong>Payment:</strong> {selectedBooking.paymentMethod}
              </Typography>
              <Typography>
                <strong>Status:</strong>{" "}
                <span
                  style={{
                    color:
                      selectedBooking.status === "Pending"
                        ? "orange"
                        : "green",
                    fontWeight: "bold",
                  }}
                >
                  {selectedBooking.status}
                </span>
              </Typography>
              <Typography>
                <strong>Total Price:</strong> ₹{selectedBooking.totalPrice}
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => setSelectedBooking(null)}
            variant="contained"
            size="small"
          >
            Close
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ManageBookings;
