
import React, { useState, useEffect } from "react";
import { Box, TextField, Button, InputAdornment, Alert } from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AccountCircle from "@mui/icons-material/AccountCircle";
import LockIcon from "@mui/icons-material/Lock";
import PhoneIcon from "@mui/icons-material/Phone";

// Styles
const containerStyle = {
  display: "flex",
  backgroundColor: "#fff",
  borderRadius: "12px",
  border: "2px solid rgba(0,0,0,0.1)",
  boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
  width: "700px",
  margin: "60px auto",
  overflow: "hidden",
};

const leftPanel = { flex: 1, display: "flex", justifyContent: "center", alignItems: "center", padding: "25px" };
const rightPanel = { flex: 1, backgroundImage: "url(/ahzza-fathima-nLOVYrKl4Kc-unsplash.jpg)", backgroundSize: "cover", backgroundPosition: "center" };
const heading = { fontSize: "1.5rem", fontWeight: 700, marginBottom: "18px", textAlign: "center", color: "#1b5e20" };
const customTextField = { "& .MuiInputBase-root": { height: "40px", borderRadius: "6px" }, "& .MuiOutlinedInput-input": { padding: "8px 10px" } };

const Sign = () => {
  const [form, setForm] = useState({ UserId: "", Password: "", phone: "" });
  const [errors, setErrors] = useState({});
  const [captchaSvg, setCaptchaSvg] = useState("");
  const [captchaInput, setCaptchaInput] = useState("");
  const [successMsg, setSuccessMsg] = useState(""); // ✅ success message
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => { loadCaptcha(); }, []);

  const loadCaptcha = async () => {
    try {
      const res = await axios.get("http://localhost:5900/captcha", { withCredentials: true, responseType: "text" });
      setCaptchaSvg(res.data);
    } catch (err) { console.error("❌ Failed to load captcha:", err); }
  };

  const validate = () => {
    let tempErrors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.UserId)) tempErrors.UserId = "Enter a valid email address";
    if (!/^(?=.*[0-9])(?=.*[!@#$%^&*])[A-Za-z0-9!@#$%^&*]{6,}$/.test(form.Password))
      tempErrors.Password = "Password must be 6+ chars, include 1 number & 1 special char";
    if (!/^\d{10}$/.test(form.phone)) tempErrors.phone = "Phone number must be exactly 10 digits";
    if (!captchaInput) tempErrors.captcha = "Enter captcha";
    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      setLoading(true);

      // Step 1: Verify captcha
      const captchaRes = await axios.post("http://localhost:5900/captcha/verify", { captchaInput }, { withCredentials: true });
      if (!captchaRes.data.success) {
        alert("❌ Invalid captcha, try again");
        loadCaptcha();
        setCaptchaInput("");
        setLoading(false);
        return;
      }

      // Step 2: Register user
      const res = await axios.post("http://localhost:5900/reg/register", form);

      setSuccessMsg("✅ Registration successful! Check your email for confirmation.");
      setForm({ UserId: "", Password: "", phone: "" });
      setCaptchaInput("");
      loadCaptcha();

      // Optional: redirect after 5 seconds
      setTimeout(() => navigate("/one"), 5000);

    } catch (err) {
      console.error("❌ Registration error:", err);
      alert(err.response?.data?.message || "Registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={containerStyle}>
      <div style={leftPanel}>
        <div style={{ maxWidth: "320px", width: "100%" }}>
          <h2 style={heading}>Get Started Now</h2>

          {successMsg && <Alert severity="success" sx={{ mb: 2 }}>{successMsg}</Alert>}

          <Box component="form" onSubmit={handleSubmit} sx={{ "& > :not(style)": { mb: 2 } }}>
            <TextField label="Email" variant="standard" fullWidth value={form.UserId} onChange={(e) => setForm({ ...form, UserId: e.target.value })} error={!!errors.UserId} helperText={errors.UserId} InputProps={{ startAdornment: (<InputAdornment position="start"><AccountCircle /></InputAdornment>) }} sx={customTextField} />

            <TextField label="Password" type="password" variant="standard" fullWidth value={form.Password} onChange={(e) => setForm({ ...form, Password: e.target.value })} error={!!errors.Password} helperText={errors.Password} InputProps={{ startAdornment: (<InputAdornment position="start"><LockIcon /></InputAdornment>) }} sx={customTextField} />

            <TextField label="Phone Number" variant="standard" fullWidth value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} error={!!errors.phone} helperText={errors.phone} InputProps={{ startAdornment: (<InputAdornment position="start"><PhoneIcon /></InputAdornment>) }} sx={customTextField} />

            <div style={{ marginTop: "10px", marginBottom: "10px" }}>
              {captchaSvg && (<div dangerouslySetInnerHTML={{ __html: captchaSvg }} style={{ border: "1px solid #ccc", borderRadius: "6px", padding: "5px", display: "inline-block", marginBottom: "5px" }} />)}
              <Button size="small" onClick={loadCaptcha} style={{ marginLeft: "10px", textTransform: "none" }}>Refresh</Button>

              <TextField label="Enter Captcha" variant="standard" fullWidth value={captchaInput} onChange={(e) => setCaptchaInput(e.target.value)} error={!!errors.captcha} helperText={errors.captcha} sx={customTextField} />
            </div>

            <Button variant="contained" type="submit" disabled={loading} style={{ backgroundColor: "#2e7d32", marginTop: "12px", borderRadius: "6px", fontWeight: 500, width: "100%", padding: "8px", fontSize: "0.95rem" }}>
              {loading ? "Submitting..." : "Sign Up"}
            </Button>
          </Box>
        </div>
      </div>

      <div style={rightPanel}></div>
    </div>
  );
};

export default Sign;
