// backend/helpers/razorHelper.js
const Razorpay = require("razorpay");
const dotenv = require("dotenv");

dotenv.config();

// 🟢 Initialize Razorpay
const razorpay = new Razorpay({
  key_id: process.env.RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET, // ✅ use correct variable name
});

// 🟢 Create order helper
const createOrder = async (amount) => {
  try {
    const options = {
      amount: Math.round(amount * 100), // Convert rupees → paise
      currency: "INR",
      receipt: `receipt_${Math.floor(Math.random() * 100000)}`,
    };

    const order = await razorpay.orders.create(options);
    console.log("✅ Razorpay order created:", order);
    return order;
  } catch (error) {
    console.error("❌ Error creating Razorpay order:", error);
    throw new Error("Failed to create Razorpay order");
  }
};

module.exports = { createOrder };
