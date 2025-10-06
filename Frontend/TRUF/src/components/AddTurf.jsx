
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
  Paper,
  Divider,
} from "@mui/material";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const amenitiesOptions = ["Parking", "Lights", "Washroom", "Drinking Water"];

const AddTurf = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const existingTurf = location.state?.turf || null;

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    price: "",
    amenities: [],
    type: "",
    image: "",
    ownerName: "",
    ownerContact: "",
    avalability: true,
    timmings: "",
    mapLink: "",
  });

  // 🟢 Prefill when updating
  useEffect(() => {
    if (existingTurf) {
      setFormData({
        name: existingTurf.name || "",
        location: existingTurf.location || "",
        price: existingTurf.price || "",
        amenities: existingTurf.amenities || [],
        type: existingTurf.type || "",
        image: existingTurf.image || "",
        ownerName: existingTurf.ownerName || "",
        ownerContact: existingTurf.ownerContact || "",
        avalability: existingTurf.avalability ?? true,
        timmings: existingTurf.timmings || "",
        mapLink: existingTurf.mapLink || "",
      });
    }
  }, [existingTurf]);

  // 🟢 Handles input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    // ✅ If user pastes an iframe, extract only src link
    if (name === "mapLink" && value.includes("<iframe")) {
      const match = value.match(/src="([^"]+)"/);
      if (match && match[1]) {
        setFormData({ ...formData, mapLink: match[1] });
        return;
      }
    }

    setFormData({ ...formData, [name]: value });
  };

  // 🟢 Handle amenities checkboxes
  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    let updated = [...formData.amenities];
    if (checked) updated.push(value);
    else updated = updated.filter((a) => a !== value);
    setFormData({ ...formData, amenities: updated });
  };

  // 🟢 Submit form
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (existingTurf?._id) {
        await axios.put(
          `http://localhost:5900/api/data/${existingTurf._id}`,
          formData
        );
        alert(" Turf updated successfully");
      } else {
        await axios.post("http://localhost:5900/api/post", formData);
        alert("Turf added successfully");
      }
      navigate("/manageturf");
    } catch (err) {
      console.error("Error saving turf:", err);
      alert("Error saving turf. Check console.");
    }
  };

  const textFieldStyle = {
    size: "small",
    fullWidth: true,
    InputProps: {
      sx: { height: "38px", fontSize: "0.85rem", padding: "5px 10px" },
    },
    sx: { mb: 2 },
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4, px: 2 }}>
      <Paper
        elevation={4}
        sx={{
          maxWidth: 550,
          width: "100%",
          p: 4,
          borderRadius: 3,
          bgcolor: "#fff",
        }}
      >
        <Typography
          variant="h5"
          fontWeight={700}
          sx={{ backgroundColor: "green", color: "white", p: 1, borderRadius: 1 }}
          align="center"
          gutterBottom
        >
          {existingTurf ? "Update Turf" : "Add New Turf"}
        </Typography>

        <Divider sx={{ mb: 3 }} />

        <form onSubmit={handleSubmit}>
          <TextField
            label="Turf Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Location (District)"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Price per hour"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            select
            label="Type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            {...textFieldStyle}
          >
            <MenuItem value="5s Outdoor">5s Outdoor</MenuItem>
            <MenuItem value="7s Indoor">7s Indoor</MenuItem>
            <MenuItem value="11s Full">11s Full</MenuItem>
          </TextField>

          {/* ✅ Amenities */}
          <Typography fontWeight={600} mt={1} mb={1}>
            Amenities
          </Typography>
          {amenitiesOptions.map((a) => (
            <FormControlLabel
              key={a}
              control={
                <Checkbox
                  value={a}
                  checked={formData.amenities.includes(a)}
                  onChange={handleCheckboxChange}
                  size="small"
                />
              }
              label={a}
            />
          ))}

          <TextField
            label="Image URL"
            name="image"
            value={formData.image}
            onChange={handleChange}
            {...textFieldStyle}
          />
          <TextField
            label="Owner Name"
            name="ownerName"
            value={formData.ownerName}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Owner Contact"
            name="ownerContact"
            value={formData.ownerContact}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Timings (e.g. 6 AM - 10 PM)"
            name="timmings"
            value={formData.timmings}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Google Maps Link or Embed Code"
            name="mapLink"
            value={formData.mapLink}
            onChange={handleChange}
            placeholder="Paste Google Maps share link or iframe code"
            {...textFieldStyle}
          />

          {/* ✅ Preview map */}
          {formData.mapLink && (
            <Box sx={{ mt: 2 }}>
              <Typography variant="subtitle2" color="textSecondary">
                📍 Map Preview
              </Typography>
              <iframe
                src={
                  formData.mapLink.includes("google.com/maps/embed")
                    ? formData.mapLink
                    : `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${encodeURIComponent(
                        formData.mapLink
                      )}`
                }
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: "10px" }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </Box>
          )}

          <Box mt={3}>
            <Button
              type="submit"
              variant="contained"
              sx={{ backgroundColor: "green", ":hover": { backgroundColor: "darkgreen" } }}
              fullWidth
              size="large"
            >
              {existingTurf ? "Update Turf" : "Add Turf"}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default AddTurf;
