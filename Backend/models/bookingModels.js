
const mongoose = require("mongoose");

const bookingSchema = new mongoose.Schema({
  turf: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "datadetails",
    required: true,
  },
  name: { type: String, required: true },
  contact: { type: String, required: true },
  date: { type: String, required: true },      // yyyy-mm-dd
  startTime: { type: String, required: true }, // HH:mm
  endTime: { type: String, required: true },
  paymentMethod: {
    type: String,
    enum: ["Cash", "Online", "UPI", "Card"],
    default: "Cash",
  },
  status: {
    type: String,
    enum: ["Pending", "Booked"],
    default: "Pending",
  },
  totalPrice: { type: Number, required: true },
  bookingId: { type: String, unique: true },
});

// ✅ Auto-generate bookingId
bookingSchema.pre("save", function (next) {
  if (!this.bookingId) {
    this.bookingId =
      "BOOK-" + Date.now() + "-" + Math.floor(Math.random() * 1000);
  }
  next();
});

module.exports = mongoose.model("Booking", bookingSchema);
