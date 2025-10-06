// backend/models/paymentModels.js
const mongoose = require("mongoose");

// 🟢 Define Payment Schema
const paymentSchema = new mongoose.Schema(
  {
    refId: {
      type: String, // Reference to booking or any entity ID
      required: true,
    },
    refType: {
      type: String,
      default: "booking", // type of reference (booking/user/etc)
    },
    amount: {
      type: Number,
      required: true,
    },
    currency: {
      type: String,
      default: "INR",
    },
    razorpayOrderId: {
      type: String,
      required: true,
    },
    razorpayPaymentId: {
      type: String,
    },
    razorpaySignature: {
      type: String,
    },
    status: {
      type: String,
      enum: ["pending", "completed", "failed"],
      default: "pending",
    },
    paidAt: {
      type: Date,
    },
  },
  { timestamps: true } // adds createdAt, updatedAt automatically
);

// 🟢 Create Model
const Payment = mongoose.model("Payment", paymentSchema);

module.exports = Payment;
