/////////////////////////////////////////////////////////////////////////////////
const express = require("express");
const router = express.Router();
const Booking = require("../models/bookingModels");
const Turf = require("../models/dataModels");
const { v4: uuidv4 } = require("uuid"); // ✅ For generating bookingId

// 🕒 Helper: Combine date + time
function combineDateTime(dateStr, timeStr) {
  return new Date(`${dateStr}T${timeStr}`);
}

/* ======================================================
   📌 1️⃣ CREATE BOOKING
====================================================== */
router.post("/book", async (req, res) => {
  try {
    const { turf, name, contact, date, startTime, endTime, paymentMethod } =
      req.body;

    // ✅ Check if all required fields are given
    if (!turf || !name || !contact || !date || !startTime || !endTime) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // ✅ Check if turf exists
    const turfDoc = await Turf.findById(turf);
    if (!turfDoc) {
      return res.status(404).json({ error: "Turf not found" });
    }

    // ✅ Time validation
    const start = combineDateTime(date, startTime);
    const end = combineDateTime(date, endTime);
    if (start >= end) {
      return res.status(400).json({ error: "End time must be after start time" });
    }

    // ✅ Check for slot conflicts
    const conflict = await Booking.findOne({
      turf,
      date,
      $or: [
        {
          $and: [
            { startTime: { $lt: endTime } },
            { endTime: { $gt: startTime } },
          ],
        },
      ],
    });

    if (conflict) {
      return res.status(400).json({
        error: "This turf is already booked for that time slot.",
      });
    }

    // ✅ Calculate total price
    const hours = (end - start) / (1000 * 60 * 60);
    const totalPrice = turfDoc.price * hours;

    // ✅ Generate unique booking ID
    const bookingId = `TURF-${uuidv4().split("-")[0].toUpperCase()}`;

    // ✅ Create and save booking
    const booking = new Booking({
      bookingId,
      turf,
      name,
      contact,
      date,
      startTime,
      endTime,
      paymentMethod,
      totalPrice,
      status: "Pending", // Updated to "Booked" after payment success
    });

    await booking.save();

    return res.status(201).json({
      message: "Booking created successfully ✅",
      booking,
    });
  } catch (err) {
    console.error("❌ Booking error:", err);
    res.status(500).json({
      error: "Server error",
      details: err.message,
    });
  }
});

/* ======================================================
   📌 2️⃣ GET ALL BOOKINGS
====================================================== */
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find().populate("turf", "name location price");
    res.status(200).json(bookings);
  } catch (err) {
    console.error("❌ Fetch bookings error:", err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

/* ======================================================
   📌 3️⃣ GET BOOKINGS BY TURF ID
====================================================== */
router.get("/:turfId", async (req, res) => {
  try {
    const bookings = await Booking.find({ turf: req.params.turfId }).populate(
      "turf",
      "name price"
    );
    res.status(200).json(bookings);
  } catch (err) {
    console.error("❌ Fetch turf bookings error:", err);
    res.status(500).json({ error: "Failed to fetch bookings" });
  }
});

/* ======================================================
   📌 4️⃣ DELETE BOOKING
====================================================== */
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Booking.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Booking not found" });
    }
    res.status(200).json({ message: "Booking deleted successfully" });
  } catch (err) {
    console.error("❌ Delete booking error:", err);
    res.status(500).json({ error: "Failed to delete booking" });
  }
});

/* ======================================================
   📌 5️⃣ UPDATE PAYMENT STATUS → Booked
====================================================== */
router.put("/pay/:id", async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);
    if (!booking) {
      return res.status(404).json({ error: "Booking not found" });
    }

    booking.status = "Booked";
    await booking.save();

    res.status(200).json({ message: "Payment successful ✅", booking });
  } catch (err) {
    console.error("❌ Payment update error:", err);
    res.status(500).json({
      error: "Failed to update payment",
      details: err.message,
    });
  }
});

/* ======================================================
   📌 6️⃣ GET BOOKING BY BOOKING ID → Used for Razorpay Checkout
====================================================== */
router.get("/id/:id", async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.id });

    if (!booking) {
      return res
        .status(404)
        .json({ success: false, message: "Booking not found" });
    }

    res.status(200).json({
      success: true,
      bookingId: booking.bookingId,
      totalPrice: booking.totalPrice,
      name: booking.name,
      date: booking.date,
      startTime: booking.startTime,
      endTime: booking.endTime,
    });
  } catch (error) {
    console.error(" Error fetching booking:", error);
    res.status(500).json({
      success: false,
      message: "Server Error",
      error: error.message,
    });
  }
});

module.exports = router;
