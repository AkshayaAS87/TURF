
import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { Box, Typography, Button, Paper } from "@mui/material";
import { loadRazorpayScript, openRazorpayCheckout } from "../utils/razorpayHelper"; // adjust path

const PaymentPage = () => {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const [amount, setAmount] = useState(0);
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);

  // ✅ Fetch booking details
  useEffect(() => {
    const fetchBooking = async () => {
      try {
        const { data } = await axios.get(
          `http://localhost:5900/api/booking/id/${bookingId}`
        );
        setAmount(data.totalPrice);
        setBooking(data);
      } catch (err) {
        console.error(" Error fetching booking:", err);
        alert("Booking not found ");
      } finally {
        setLoading(false);
      }
    };
    fetchBooking();
  }, [bookingId]);

  // ✅ Handle payment process
  const handlePayment = async () => {
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Failed to load Razorpay SDK. Please check your internet connection.");
      return;
    }

    try {
      // 🟢 Create Razorpay order on backend
      const { data } = await axios.post("http://localhost:5900/api/razor/create-order", {
        amount,
        bookingId,
      });

      // 🟢 Open Razorpay checkout
      openRazorpayCheckout({
        key: data.key,
        order: data.order,
        onSuccess: async (response) => {
          console.log(" Payment Success:", response);

          // Verify payment signature
          await axios.post("http://localhost:5900/api/razor/verify", {
            ...response,
            paymentId: data.payment._id,
          });

          alert("✅ Payment successful!");
          navigate("/success");
        },
        onFailure: (error) => {
          console.error("❌ Payment failed:", error);
          alert("Payment failed ❌");
        },
      });
    } catch (err) {
      console.error("❌ Payment error:", err);
      alert("Server error during payment ❌");
    }
  };

  if (loading) {
    return (
      <Box textAlign="center" mt={10}>
        <Typography>Loading booking details...</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        backgroundImage: "url('/naseem-buras-KDxFq4_SWSg-unsplash.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Paper
        elevation={5}
        sx={{
          padding: "30px",
          width: "400px",
          borderRadius: "16px",
          backdropFilter: "blur(10px)",
          background: "rgba(255, 255, 255, 0.9)",
        }}
      >
        <Typography variant="h5" fontWeight="bold" textAlign="center" color="green" mb={2}>
          Payment Page
        </Typography>

        {booking && (
          <>
            <Typography textAlign="center">
              <b>Name:</b> {booking.name}
            </Typography>
            <Typography textAlign="center">
              <b>Date:</b> {booking.date}
            </Typography>
            <Typography textAlign="center" mb={1}>
              <b>Time:</b> {booking.startTime} - {booking.endTime}
            </Typography>
          </>
        )}

        <Typography
          variant="h6"
          color="primary"
          textAlign="center"
          mt={2}
          fontWeight="bold"
        >
          Total Amount: ₹{amount}
        </Typography>

        <Box textAlign="center" mt={3}>
          <Button
            variant="contained"
            color="success"
            sx={{ fontWeight: "bold", px: 4, py: 1 }}
            onClick={handlePayment}
          >
            Pay Now
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default PaymentPage;
