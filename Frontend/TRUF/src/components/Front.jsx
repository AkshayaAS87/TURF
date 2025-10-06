
import React from "react";
import { Link } from "react-router-dom";
import Button from "@mui/material/Button";
import "../App.css";

const Front = () => {
  return (
    <div>
      {/* Navbar */}
      <nav
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "16px 40px",
          background: "#0a0a0a",
          color: "#fff",
          position: "sticky",
          top: 0,
          zIndex: 1000,
        }}
      >
        <div style={{ fontSize: 28, fontWeight: 800, color: "#43e97b" }}>
          TurfEase
        </div>
        <div style={{ display: "flex", gap: "24px", fontSize: 16 }}>
          <a href="/" style={navLinkStyle}>
            Home
          </a>
          <a href="#about" style={navLinkStyle}>
            About
          </a>
          <a href="#contact" style={navLinkStyle}>
            Contact
          </a>
          <Link to="/one" style={navLinkStyle}>
            Login
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <header
        style={{
          position: "relative",
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "white",
          overflow: "hidden",
        }}
      >
        <img
          src="/naseem-buras-KDxFq4_SWSg-unsplash.jpg"
          alt="sports"
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            objectFit: "cover",
            top: 0,
            left: 0,
          }}
        />
        <div
          style={{
            position: "absolute",
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.55)",
            top: 0,
            left: 0,
          }}
        ></div>
        <div style={{ position: "relative", zIndex: 2, maxWidth: 800 }}>
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: 900,
              marginBottom: 16,
              color: "#43e97b",
            }}
          >
            Choose Your Turf, Play Your Game
          </h1>
          <p
            style={{
              fontSize: "1.3rem",
              marginBottom: 24,
              lineHeight: 1.6,
              color: "#f0f0f0",
            }}
          >
            Book premium sports turfs anywhere in Kerala instantly.
          </p>
          <Link to="/one">
            <Button
              variant="contained"
              size="large"
              style={{
               // background: "linear-gradient(90deg,#43e97b,#38f9d7)",
               backgroundColor:"green",
                borderRadius: "px",
                padding: "12px 28px",
                fontSize: 18,
                fontWeight: 600,
                textTransform: "none",
              }}
            >
              Explore Now
            </Button>
          </Link>
        </div>
      </header>

      {/* About Section */}
      <section
        id="about"
        style={{
          background: "#f9fafb",
          padding: "60px 20px",
          textAlign: "center",
        }}
      >
        <h2
          style={{
            color: "#076b18",
            fontWeight: 800,
            marginBottom: 24,
            fontSize: 36,
          }}
        >
          About Us
        </h2>
        <p
          style={{
            maxWidth: 800,
            margin: "0 auto",
            color: "#333",
            fontSize: 18,
            lineHeight: 1.8,
          }}
        >
          TurfEase is Kerala’s most trusted turf booking platform. Whether you
          want to play football, cricket, or just practice with your friends, we
          make booking sports grounds fast, simple, and reliable.
          <br />
          <br />
          <b>Our Mission:</b> To connect sports lovers with the best turfs and
          facilities, making play accessible to everyone.
          <br />
          <br />
          <b>Why TurfEase?</b> We offer a curated list of premium turfs,
          real-time availability, instant booking, and dedicated support. Our
          platform is designed for ease of use, transparency, and trust.
        </p>
      </section>

      {/* Footer */}
      <footer
        id="contact"
        style={{
          background: "#0a0a0a",
          color: "#fff",
          padding: "40px 20px",
          textAlign: "center",
          borderTop: "3px solid #43e97b",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: 48,
            marginBottom: 20,
          }}
        >
          <div>
            <h3 style={{ color: "#43e97b", fontWeight: 700, marginBottom: 12 }}>
              Contact Us
            </h3>
            <p>Email: support@turfease.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: Kerala, India</p>
          </div>
          <div>
            <h3 style={{ color: "#43e97b", fontWeight: 700, marginBottom: 12 }}>
              Follow Us
            </h3>
            <p>
              <a href="#" style={footerLinkStyle}>
                Instagram
              </a>{" "}
              |{" "}
              <a href="#" style={footerLinkStyle}>
                Facebook
              </a>{" "}
              |{" "}
              <a href="#" style={footerLinkStyle}>
                Twitter
              </a>
            </p>
          </div>
        </div>
        <div style={{ color: "#bbb", fontSize: 14 }}>
          © {new Date().getFullYear()} TurfEase. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

// Reusable link styles
const navLinkStyle = {
  color: "#fff",
  textDecoration: "none",
  fontWeight: 500,
  transition: "0.3s",
};
const footerLinkStyle = {
  color: "#fff",
  margin: "0 6px",
  textDecoration: "none",
};

export default Front;
