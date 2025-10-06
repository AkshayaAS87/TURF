import React from 'react';

const Footer = () => (
  <footer
    style={{
      backgroundColor: "rgba(231, 241, 238, 0.8)",
      color: "black",
      padding: "40px 0 20px 0",
      width: "100vw",
      textAlign: "center",
      position: "relative",
      bottom: 0
    }}
  >
    <div id="contact">
      <h3>Contact Us</h3>
      <p>Email: support@turfease.com</p>
            <p>Phone: +91 98765 43210</p>
            <p>Location: Kerala, India</p>
    </div>
    <div id="about" style={{ marginTop: "30px" }}>
      <h3>About Us</h3>
      <p>TurfEase is Kerala’s most trusted turf booking platform. Whether you
          want to play football, cricket, or just practice with your friends, we
          make booking sports grounds fast, simple, and reliable.
          </p>
    </div>
    <div style={{ color: "#bbb", fontSize: 14 }}>
          © {new Date().getFullYear()} TurfEase. All Rights Reserved.
        </div>
  </footer>
);

export default Footer;
