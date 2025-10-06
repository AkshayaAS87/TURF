

import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardMedia,
  Typography,
  Button,
  Grid,
  Box,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import axios from "axios";

function TurfResultsPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const queryParams = new URLSearchParams(location.search);
  const district = queryParams.get("district");

  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [openDialog, setOpenDialog] = useState(false);
  const [selectedTurf, setSelectedTurf] = useState(null);

  const [selectedRange, setSelectedRange] = useState(null);

  useEffect(() => {
    fetchTurfs();
  }, [district, selectedRange]);

  const fetchTurfs = () => {
    setLoading(true);

    let minPrice = "";
    let maxPrice = "";

    if (selectedRange === "below500") {
      minPrice = 0;
      maxPrice = 500;
    } else if (selectedRange === "500to1000") {
      minPrice = 500;
      maxPrice = 1000;
    } else if (selectedRange === "above1000") {
      minPrice = 1000;
    }

    axios
      .get(`http://localhost:5900/api/data`, {
        params: { location: district || "", minPrice, maxPrice },
      })
      .then((res) => {
        setTurfs(res.data);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setError("Failed to load turfs");
        setLoading(false);
      });
  };

  const handleSeeMore = (turf) => {
    setSelectedTurf(turf);
    setOpenDialog(true);
  };

  const handleClose = () => {
    setSelectedTurf(null);
    setOpenDialog(false);
  };

  // ✅ Convert embed link to normal Google Maps view
  const getViewableMapLink = (mapLink) => {
    if (!mapLink) return "";
    return mapLink.includes("/embed?") ? mapLink.replace("/embed?", "/place/?q=") : mapLink;
  };

  return (
    <div style={{ padding: "20px" }}>
      {/* Header row */}
      <Box display="flex" justifyContent="space-between" alignItems="center" marginBottom="20px">
        <Button
          variant="contained"
          onClick={() => navigate("/cards")}
          sx={{ borderRadius: "8px", backgroundColor: "green" }}
        >
          Go Back
        </Button>

        <Typography variant="h4" fontWeight="bold">
          {district ? `Turfs in ${district}` : "All Turfs"}
        </Typography>

        <Box display="flex" alignItems="center" gap={3}>
          <Button
            variant="contained"
            color="success"
            onClick={() => navigate("/userturf")}
          >
            + Add Turf
          </Button>
        </Box>
      </Box>

      {/* Turf Cards */}
      {loading ? (
        <Typography>Loading turfs...</Typography>
      ) : error ? (
        <Typography color="error">{error}</Typography>
      ) : turfs.length > 0 ? (
        <Grid container spacing={3}>
          {turfs.map((turf) => (
            <Grid item xs={12} sm={6} md={4} key={turf._id}>
              <Card
                style={{
                  borderRadius: "10px",
                  boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                  width: "250px",
                  border: "1px solid",
                }}
              >
                <CardMedia
                  component="img"
                  height="200"
                  image={turf.image || "/background1.jpg"}
                  alt={turf.name}
                  style={{ borderTopLeftRadius: "10px", borderTopRightRadius: "10px" }}
                />
                <CardContent>
                  <Typography variant="h6" fontWeight="bold">{turf.name}</Typography>
                  <Typography color="textSecondary"> {turf.location}</Typography>
                  <Typography color="primary" fontWeight="bold">₹{turf.price} / hour</Typography>
                  <Typography variant="body2" style={{ marginTop: "5px" }}> {turf.ownerContact}</Typography>
                  <Box display="flex" justifyContent="space-between" marginTop="12px">
                    <Button color="primary" onClick={() => handleSeeMore(turf)}>
                      See More
                    </Button>
                    <Button
                      variant="contained"
                      color="success"
                      onClick={() => navigate(`/booking/${turf._id}`)}
                    >
                      Book Now
                    </Button>
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      ) : (
        <Typography>No turfs found.</Typography>
      )}

      {/* See More Modal */}
      <Dialog open={openDialog} onClose={handleClose} fullWidth maxWidth="sm">
        <DialogTitle>
          {selectedTurf?.name}
          <IconButton
            aria-label="close"
            onClick={handleClose}
            style={{ position: "absolute", right: 8, top: 8 }}
          >
            <CloseIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent dividers>
          {selectedTurf?.images && selectedTurf.images.length > 0 ? (
            <Grid container spacing={2}>
              {selectedTurf.images.map((img, i) => (
                <Grid item xs={6} key={i}>
                  <img
                    src={img}
                    alt={`turf-${i}`}
                    style={{ width: "100%", borderRadius: "10px", objectFit: "cover" }}
                  />
                </Grid>
              ))}
            </Grid>
          ) : (
            <img
              src={selectedTurf?.image || "/background1.jpg"}
              alt="main turf"
              style={{ width: "100%", borderRadius: "10px", marginBottom: "15px" }}
            />
          )}

          <Typography variant="body1" style={{ marginTop: "10px" }}>
            <strong>Type:</strong> {selectedTurf?.type || "N/A"}
          </Typography>
          <Typography variant="body1"><strong>Owner:</strong> {selectedTurf?.ownerName}</Typography>
          <Typography variant="body1">
            <strong>Availability:</strong> {selectedTurf?.avalability ? "Available ✅" : "Not Available ❌"}
          </Typography>
          <Typography variant="body1"><strong>Timings:</strong> {selectedTurf?.timmings}</Typography>

          {/* Google Map Section */}
          {selectedTurf?.mapLink && (
            <Box marginTop="20px">
              <Typography variant="h6" gutterBottom>📍 Location</Typography>
              <iframe
                src={selectedTurf.mapLink}
                width="100%"
                height="300"
                style={{ border: 0, borderRadius: "10px" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Map"
              ></iframe>

              {/* Open in Google Maps button */}
              <Button
                variant="outlined"
                color="primary"
                sx={{ mt: 2 }}
                onClick={() => window.open(getViewableMapLink(selectedTurf.mapLink), "_blank")}
              >
                Open in Google Maps
              </Button>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} color="secondary">Close</Button>
        </DialogActions>
      </Dialog>
    </div>
  );
}

export default TurfResultsPage;
