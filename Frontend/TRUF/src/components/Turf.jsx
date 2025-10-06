
//////////////////////////////
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import SearchIcon from "@mui/icons-material/Search";
import { Autocomplete, TextField } from "@mui/material";

const KERALA_DISTRICTS = [
  "Thiruvananthapuram",
  "Kollam",
  "Pathanamthitta",
  "Alappuzha",
  "Kottayam",
  "Idukki",
  "Ernakulam",
  "Thrissur",
  "Palakkad",
  "Malappuram",
  "Kozhikode",
  "Wayanad",
  "Kannur",
  "Kasaragod",
];

const carouselImages = [
  "/drew-walker-x5SND9KLhMk-unsplash.jpg",
  "/background 1.jpg",
  "/istockphoto-1403780865-612x612.jpg",
];

const TurfSearch = () => {
  const [district, setDistrict] = useState("");
  const [currentImage, setCurrentImage] = useState(0);
  const [fade, setFade] = useState(true);
  const navigate = useNavigate();

  // 🟢 Carousel auto-slide with fade animation
  useEffect(() => {
    const interval = setInterval(() => {
      setFade(false);
      setTimeout(() => {
        setCurrentImage((prev) => (prev + 1) % carouselImages.length);
        setFade(true);
      }, 400);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  // 🟢 Handle search submit
  const handleSubmit = (e) => {
    e.preventDefault();
    if (district) navigate(`/result?district=${district}`);
  };

  return (
    <div style={{ position: "relative", height: "100vh", overflow: "hidden" }}>
      {/* ✅ Background Carousel with Fade Effect */}
      <img
        src={carouselImages[currentImage]}
        alt="background"
        style={{
          width: "100%",
          height: "100vh",
          objectFit: "cover",
          transition: "opacity 1s ease-in-out",
          opacity: fade ? 1 : 0,
          position: "absolute",
          top: 0,
          left: 0,
        }}
      />

      {/* ✅ Gradient Overlay */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.7))",
        }}
      ></div>

      {/* ✅ Centered Search Content */}
      <div
        style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "white",
          width: "90%",
          maxWidth: "600px",
        }}
      >
        <h1
          style={{
            marginBottom: "20px",
            fontWeight: "bold",
            fontSize: "clamp(1.8rem, 3vw, 3rem)",
          }}
        >
          Find Your Turf
        </h1>

        {/* ✅ Search Box */}
        <form
          onSubmit={handleSubmit}
          style={{
            display: "flex",
            alignItems: "center",
            background: "white",
            borderRadius: "40px",
            overflow: "hidden",
            boxShadow: "0px 4px 15px rgba(0,0,0,0.3)",
            padding: "3px 10px",
            height: "45px",
          }}
        >
          {/* Autocomplete Dropdown */}
          <Autocomplete
            options={KERALA_DISTRICTS}
            value={district}
            onChange={(e, newValue) => setDistrict(newValue)}
            renderInput={(params) => (
              <TextField
                {...params}
                placeholder="Select District..."
                variant="standard"
                InputProps={{
                  ...params.InputProps,
                  disableUnderline: true,
                  sx: { fontSize: "16px", px: 1 },
                }}
              />
            )}
            sx={{ flex: 1 }}
            disableClearable
            openOnFocus
            ListboxProps={{ style: { maxHeight: 200, overflow: "auto" } }}
          />

          {/* Search Button */}
          <button
            type="submit"
            disabled={!district}
            style={{
              background: "transparent",
              border: "none",
              cursor: district ? "pointer" : "not-allowed",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "5px 8px",
            }}
          >
            <SearchIcon
              style={{
                color: district ? "green" : "gray",
                fontSize: "24px",
                transition: "0.3s",
              }}
            />
          </button>
        </form>
      </div>
    </div>
  );
};

export default TurfSearch;
