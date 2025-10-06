const Razorpay = require("razorpay");

const razorpay = new Razorpay({
  key_id: "YOUR_RAZORPAY_KEY_ID",       // from Razorpay Dashboard
  key_secret: "YOUR_RAZORPAY_SECRET_KEY",
});

module.exports = razorpay;
