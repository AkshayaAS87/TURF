
import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  InputAdornment,
  Typography,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AccountCircle from "@mui/icons-material/AccountCircle";
import LockIcon from "@mui/icons-material/Lock";

const One = () => {
  const [form, setForm] = useState({ UserId: "", Password: "" });
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // Validation
  const validate = () => {
    let tempErrors = {};

    // Email validation
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.UserId)) {
      tempErrors.UserId = "Enter a valid email address";
    }

    // Password validation
    if (
      !/^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/.test(
        form.Password
      )
    ) {
      tempErrors.Password =
        "Password must be 6+ chars, include 1 number & 1 special character";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const res = await axios.post("http://localhost:5900/user/login", form);
      alert(res.data.message);

      if (res.data.token) {
        localStorage.setItem("token", res.data.token);
        if (res.data.role === "admin") {
          navigate("/admindashboard");
        } else {
          navigate("/cards");
        }
      }
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Invalid credentials or server error"
      );
      navigate("/one");
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          p: 4,
          width: 400,
          borderRadius: 3,
          textAlign: "center",
          border: "2px solid #2e7d32",
          backdropFilter: "blur(6px)",
          bgcolor: "rgba(255,255,255,0.85)",
        }}
      >
        {/* Header */}
        <Typography
          variant="h5"
          fontWeight="bold"
          sx={{ color: "green", mb: 3 }}
        >
          Login
        </Typography>

        {/* Form */}
        <Box
          component="form"
          onSubmit={handleSubmit}
          sx={{ display: "flex", flexDirection: "column", gap: 2 }}
        >
          {/* Email */}
          <TextField
            label="Email"
            variant="outlined"
            value={form.UserId}
            onChange={(e) => setForm({ ...form, UserId: e.target.value })}
            fullWidth
            error={!!errors.UserId}
            helperText={errors.UserId}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <AccountCircle sx={{ color: "green" }} />
                </InputAdornment>
              ),
            }}
          />

          {/* Password */}
          <TextField
            label="Password"
            type="password"
            variant="outlined"
            value={form.Password}
            onChange={(e) => setForm({ ...form, Password: e.target.value })}
            fullWidth
            error={!!errors.Password}
            helperText={errors.Password}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <LockIcon sx={{ color: "green" }} />
                </InputAdornment>
              ),
            }}
          />

          <Button
            type="submit"
            variant="contained"
            sx={{
              mt: 1,
              py: 1,
              fontWeight: 600,
              bgcolor: "green",
              "&:hover": { bgcolor: "#1b5e20" },
              borderRadius: 2,
            }}
          >
            Login
          </Button>
        </Box>

        {/* Sign up link */}
        <Typography variant="body2" sx={{ mt: 2 }}>
          Don’t have an account?{" "}
          <a
            href="/sign"
            style={{
              color: "green",
              fontWeight: 600,
              textDecoration: "none",
            }}
          >
            Create one
          </a>
        </Typography>
      </Paper>
    </Box>
  );
};

export default One;
