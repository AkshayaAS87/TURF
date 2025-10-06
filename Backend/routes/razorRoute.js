
// /////////////////////////////////////////////////////////
const express = require("express");
const crypto = require("crypto");
const dotenv = require("dotenv");
const Payment = require("../models/paymentModels");
const Booking = require("../models/bookingModels");
const { createOrder } = require("../helpers/razorHelper");

dotenv.config();

const router = express.Router();

/* ======================================================
   📌 1️⃣ CREATE RAZORPAY ORDER
====================================================== */
router.post("/create-order", async (req, res) => {
  try {
    const { amount, bookingId } = req.body;

    if (!amount || isNaN(amount)) {
      return res.status(400).json({ message: "Invalid amount" });
    }

    if (!bookingId) {
      return res.status(400).json({ message: "Booking ID is required" });
    }

    // ✅ Create order via Razorpay SDK helper
    const order = await createOrder(amount);

    // ✅ Save payment record in MongoDB
    const payment = await Payment.create({
      refId: bookingId,
      refType: "booking",
      amount,
      currency: "INR",
      razorpayOrderId: order.id,
      status: "pending",
    });

    res.status(200).json({
      success: true,
      key: process.env.RAZORPAY_KEY_ID,
      order,
      payment,
    });
  } catch (error) {
    console.error(" Error in /create-order:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

/* ======================================================
   📌 2️⃣ VERIFY PAYMENT SIGNATURE & UPDATE BOOKING STATUS
====================================================== */
router.post("/verify", async (req, res) => {
  try {
    const {
      razorpay_order_id,
      razorpay_payment_id,
      razorpay_signature,
      paymentId,
    } = req.body;

    if (
      !razorpay_order_id ||
      !razorpay_payment_id ||
      !razorpay_signature ||
      !paymentId
    ) {
      return res
        .status(400)
        .json({ success: false, message: "Missing payment details" });
    }

    // ✅ Verify signature
    const body = razorpay_order_id + "|" + razorpay_payment_id;
    const expectedSignature = crypto
      .createHmac("sha256", process.env.RAZORPAY_KEY_SECRET)
      .update(body.toString())
      .digest("hex");

    if (expectedSignature !== razorpay_signature) {
      return res.status(400).json({ success: false, message: "Invalid signature" });
    }

    // ✅ Update payment record
    const payment = await Payment.findByIdAndUpdate(
      paymentId,
      {
        status: "completed",
        razorpayPaymentId: razorpay_payment_id,
        razorpaySignature: razorpay_signature,
        paidAt: new Date(),
      },
      { new: true }
    );

    if (!payment) {
      return res.status(404).json({ success: false, message: "Payment not found" });
    }

    // ✅ Update Booking Status → "Booked"
    const booking = await Booking.findOne({ bookingId: payment.refId });
    if (booking) {
      booking.status = "Booked";
      await booking.save();
    }

    return res.status(200).json({
      success: true,
      message: "Payment verified successfully ✅",
      bookingId: payment.refId,
    });
  } catch (error) {
    console.error("❌ Error verifying payment:", error);
    res.status(500).json({ message: "Server Error", error: error.message });
  }
});

module.exports = router;
