
// const express = require("express");
// const cors = require("cors");
// const session = require("express-session");
// require("dotenv").config();
// console.log("🟢 RAZORPAY_KEY_ID:", process.env.RAZORPAY_KEY_ID);
// console.log("🟢 RAZORPAY_KEY_SECRET:", process.env.RAZORPAY_KEY_SECRET ? "Loaded ✅" : "Missing ❌");


// const connectDB = require("./connection");
// const userRoute = require("./routes/userRoute");
// const dataRoute = require("./routes/dataRoute");
// const bookRoute = require("./routes/bookingRoute");
// const turfRoutes = require("./routes/turfRoute");
// const registerRoute = require("./routes/registerRoute");
// const captcha = require("./routes/catcha");
// const razorRoutes = require("./routes/razorRoute");
// const statsRoute = require("./routes/statsRoute");


// const app = express();


// // ✅ Proper CORS setup for session-based requests
// app.use(
//   cors({
//     origin: "http://localhost:5173", // your React app
//     credentials: true, // allow cookies/sessions
//   })
// );

// // ✅ Session middleware (must be before routes)
// app.use(
//   session({
//     secret: "TurfEase",
//     resave: false,
//     saveUninitialized: true,
//     cookie: { secure: false },
//   })
// );

// // ✅ JSON parser
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// // ✅ Connect DB
// connectDB();

// // ✅ Routes
// app.use("/user", userRoute);
// app.use("/api", dataRoute);
// app.use("/api/booking", bookRoute);
// app.use("/turf", turfRoutes);
// app.use("/reg", registerRoute);
// app.use("/captcha", captcha);
// app.use("/api/razor", razorRoutes); // 🆕 Razorpay routes
// app.use("/api/stats", statsRoute);



// // ✅ Start server
// const PORT = process.env.PORT || 5900;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });
const express = require("express");
const cors = require("cors");
const session = require("express-session");
require("dotenv").config();

const connectDB = require("./connection");
const userRoute = require("./routes/userRoute");
const dataRoute = require("./routes/dataRoute");
const bookRoute = require("./routes/bookingRoute");
const turfRoutes = require("./routes/turfRoute");
const registerRoute = require("./routes/registerRoute");
const captchaRoute = require("./routes/catcha"); // typo corrected
const razorRoutes = require("./routes/razorRoute");
const statsRoute = require("./routes/statsRoute");

const app = express();

// ✅ CORS setup
app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// ✅ Session middleware
app.use(
  session({
    secret: "TurfEase",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false },
  })
);

// ✅ JSON parser
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// ✅ Connect DB
connectDB();

// ✅ Routes
app.use("/user", userRoute);
app.use("/api", dataRoute);
app.use("/api/booking", bookRoute);
app.use("/turf", turfRoutes);
app.use("/reg", registerRoute);
app.use("/captcha", captchaRoute); // make sure file name matches
app.use("/api/razor", razorRoutes);
app.use("/api/stats", statsRoute);

// ✅ Start server
const PORT = process.env.PORT || 5900;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
