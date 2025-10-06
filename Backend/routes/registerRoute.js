

// routes/registerRoute.js
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const userModel = require("../models/userModels");
const sendEmail = require("../helpers/emailHelper"); // HTML email helper

//  Register a new user
router.post("/register", async (req, res) => {
  try {
    const { UserId, Password, phone } = req.body;

    // Check all fields
    if (!UserId || !Password || !phone) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if user exists
    const existingUser = await userModel.findOne({ UserId });
    if (existingUser) {
      return res.status(409).json({ message: "User already exists" });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(Password, 10);

    // Save user
    const newUser = new userModel({
      UserId,
      Password: hashedPassword,
      phone: String(phone),
    });
    await newUser.save();

    // Send confirmation email (HTML)
    await sendEmail(
      UserId,                    // recipient email
      "Welcome to TurfEase!",     // subject
      UserId                      // username/email for personalized message
    );

    res.status(201).json({
      message: "Registration successful! Check your email for confirmation.",
      user: { UserId: newUser.UserId, phone: newUser.phone },
    });
  } catch (err) {
    console.error(" Error in Register:", err);
    res.status(500).json({ message: "Server error" });
  }
});
// Get all users
router.get("/user/all", async (req, res) => {
  try {
    const users = await userModel.find({}, { Password: 0 }); // exclude password
    res.status(200).json(users);
  } catch (err) {
    console.error("Error fetching users:", err);
    res.status(500).json({ message: "Server error" });
  }
});


// Export router
module.exports = router;
