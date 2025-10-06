
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import MenuIcon from "@mui/icons-material/Menu";
import CloseIcon from "@mui/icons-material/Close";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("");
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/one"); // redirect to login page
  };

  const handleScroll = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <nav
      style={{
        background: "white",
        boxShadow: "0 2px 12px rgba(0,0,0,0.1)",
        padding: "6px 28px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        position: "sticky",
        top: 0,
        zIndex: 1000,
      }}
    >
      {/* Left section (Logo + Name) */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <img
          src="/logo 2.png"
          alt="Logo"
          style={{
            height: "35px",
            width: "35px",
            borderRadius: "50%",
            boxShadow: "0 1px 4px rgba(0,0,0,0.2)",
          }}
        />
        <h2
          style={{
            margin: 0,
            color: "#076b18",
            fontWeight: 700,
            fontSize: "18px",
            letterSpacing: "0.5px",
            fontFamily: "Poppins, sans-serif",
          }}
        >
          TurfEase
        </h2>
      </div>

      {/* Desktop Menu */}
      <div
        className="nav-links"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "24px",
        }}
      >
        <button
          onClick={() => handleScroll("contact")}
          style={btnStyle}
        >
          Contact Us
        </button>
        <button
          onClick={() => handleScroll("about")}
          style={btnStyle}
        >
          About Us
        </button>
        {token && (
          <button onClick={handleLogout} style={logoutBtnStyle}>
            Logout
          </button>
        )}
      </div>

      {/* Mobile Menu Icon */}
      <div
        className="menu-icon"
        style={{
          display: "none",
          cursor: "pointer",
        }}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        {menuOpen ? (
          <CloseIcon style={{ color: "#076b18" }} />
        ) : (
          <MenuIcon style={{ color: "#076b18" }} />
        )}
      </div>

      {/* Responsive CSS inline */}
      <style>
        {`
        @media (max-width: 768px) {
          .nav-links {
            display: none !important;
          }
          .menu-icon {
            display: block !important;
          }
        }
      `}
      </style>
    </nav>
  );
};

// Button Styles
const btnStyle = {
  background: "none",
  border: "none",
  color: "#333",
  fontSize: "14px",
  fontWeight: 600,
  cursor: "pointer",
  transition: "color 0.3s ease",
};

const logoutBtnStyle = {
  ...btnStyle,
  color: "#076b18",
};

export default Navbar;
