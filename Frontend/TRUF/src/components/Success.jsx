import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Box, Typography, Button, Paper } from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";

const SuccessPage = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { bookingId, amount } = location.state || {};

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
        elevation={6}
        sx={{
          p: 5,
          width: 400,
          borderRadius: "16px",
          textAlign: "center",
          backdropFilter: "blur(10px)",
          background: "rgba(255,255,255,0.9)",
        }}
      >
        <CheckCircleIcon sx={{ color: "green", fontSize: 80 }} />
        <Typography variant="h5" fontWeight="bold" mt={2} color="green">
          Payment Successful!
        </Typography>
        <Typography mt={2}>
          Your booking has been confirmed successfully.
        </Typography>

        {bookingId && (
          <>
            <Typography mt={2}>
              <b>Booking ID:</b> {bookingId}
            </Typography>
            <Typography>
              <b>Amount Paid:</b> ₹{amount}
            </Typography>
          </>
        )}

        <Box mt={4}>
          <Button
            variant="contained"
            color="success"
            sx={{ mr: 2 }}
            onClick={() => navigate("/cards")}
          >
            Go Home
          </Button>
          {/* <Button
            variant="outlined"
            color="primary"
            onClick={() => navigate("/")}
          >
            Go Home
          </Button> */}
        </Box>
      </Paper>
    </Box>
  );
};

export default SuccessPage;
