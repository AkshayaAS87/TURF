
///////////////////////////////////////////////////////////

const express = require('express');
const router = express.Router();
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// Models
const adminModel = require('../models/adminModels');
const userModel = require('../models/userModels');

// ✅ Unified Login (Admin OR User)
router.post('/login', async (req, res) => {
  try {
    const { UserId, Password } = req.body;

    if (!UserId || !Password) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // 1️⃣ First check Admin
    const admin = await adminModel.findOne({ AdminId: UserId });
    if (admin) {
      const isMatch = await bcrypt.compare(Password, admin.Password); // ✅ bcrypt compare
      if (!isMatch) {
        return res.status(401).json({ message: " Invalid Admin credentials" });
      }

      const token = jwt.sign(
        { id: admin._id, role: "admin" },
        process.env.JWT_SECRET || "secretkey",
        { expiresIn: "2h" }
      );

      return res.status(200).json({
        message: " Admin login successful",
        role: "admin",
        token
      });
    }

    // 2️⃣ If not Admin, check User
    const user = await userModel.findOne({ UserId });
    if (!user) {
      return res.status(404).json({ message: "User/Admin not found" });
    }

    const isMatch = await bcrypt.compare(Password, user.Password);
    if (!isMatch) {
      return res.status(401).json({ message: " Invalid User credentials" });
    }

    const token = jwt.sign(
      { id: user._id, role: "user" },
      process.env.JWT_SECRET || "default_secret",
      { expiresIn: "2h" }
    );

    return res.status(200).json({
      message: " User login successful",
      role: "user",
      token
    });

  } catch (err) {
    console.error(" Login error:", err);
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;

