const express = require("express");
const router = express.Router();
const Turf = require("../models/dataModels");
const User = require("../models/userModels");
const Booking = require("../models/bookingModels");

// ✅ 1️⃣ Get total turfs
router.get("/turfs", async (req, res) => {
  try {
    const total = await Turf.countDocuments();
    res.json({ total });
  } catch (err) {
    console.error("❌ Turf count error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ 2️⃣ Get total registered users
router.get("/users", async (req, res) => {
  try {
    const total = await User.countDocuments();
    res.json({ total });
  } catch (err) {
    console.error("❌ User count error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// ✅ 3️⃣ Get total pending bookings
router.get("/bookings/pending", async (req, res) => {
  try {
    const total = await Booking.countDocuments({ status: "Pending" });
    res.json({ total });
  } catch (err) {
    console.error("❌ Booking count error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
