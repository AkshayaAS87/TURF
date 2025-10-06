
// import React, { useState, useEffect } from "react";
// import {
//   Box,
//   Button,
//   TextField,
//   Typography,
//   MenuItem,
//   Paper,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate, useParams } from "react-router-dom";

// function BookingPage() {
//   const navigate = useNavigate();
//   const { turfId } = useParams();

//   const [formData, setFormData] = useState({
//     name: "",
//     contact: "",
//     date: "",
//     startTime: "",
//     endTime: "",
//     paymentMethod: "Cash",
//   });

//   const [turf, setTurf] = useState(null);
//   const [totalPrice, setTotalPrice] = useState(0);
//   const [message, setMessage] = useState("");
//   const [bookingData, setBookingData] = useState(null);
//   const [openPopup, setOpenPopup] = useState(false);

//   // ✅ Fetch turf details
//   useEffect(() => {
//     const fetchTurf = async () => {
//       try {
//         const res = await axios.get(`http://localhost:5900/api/data/${turfId}`);
//         setTurf(res.data);
//       } catch (err) {
//         console.error("Error fetching turf:", err);
//       }
//     };
//     fetchTurf();
//   }, [turfId]);

//   // ✅ Handle input change
//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   // ✅ Calculate price dynamically
//   useEffect(() => {
//     if (formData.date && formData.startTime && formData.endTime && turf) {
//       const start = new Date(`${formData.date}T${formData.startTime}`);
//       const end = new Date(`${formData.date}T${formData.endTime}`);
//       if (end > start) {
//         const hours = (end - start) / (1000 * 60 * 60);
//         setTotalPrice(turf.price * hours);
//       } else {
//         setTotalPrice(0);
//       }
//     }
//   }, [formData.date, formData.startTime, formData.endTime, turf]);

//   // ✅ Submit booking
//   const handleBooking = async () => {
//     if (
//       !formData.name ||
//       !formData.contact ||
//       !formData.date ||
//       !formData.startTime ||
//       !formData.endTime
//     ) {
//       setMessage("⚠️ Please fill all required fields");
//       return;
//     }

//     try {
//       const res = await axios.post("http://localhost:5900/api/booking/book", {
//         ...formData,
//         turf: turfId,
//       });

//       setMessage(res.data.message || "Booking successful ✅");
//       const booking = res.data.booking;
//       setBookingData(booking);

//       if (formData.paymentMethod === "Cash") {
//         // ✅ Show popup with booking details
//         setOpenPopup(true);
//       } else {
//         // ✅ Redirect to payment page
//         navigate(`/payment/${booking.bookingId}`);
//       }
//     } catch (err) {
//       console.error("Booking error:", err.response?.data || err.message);
//       setMessage("❌ Booking failed, please try again");
//     }
//   };

//   return (
//     <Box
//       sx={{
//         backgroundImage:
//           "url('/naseem-buras-KDxFq4_SWSg-unsplash.jpg')",
//         backgroundSize: "cover",
//         backgroundPosition: "center",
//         minHeight: "100vh",
//         display: "flex",
//         justifyContent: "center",
//         alignItems: "center",
//         padding: "40px 10px",
//       }}
//     >
//       <Paper
//         elevation={6}
//         sx={{
//           padding: "30px",
//           width: "400px",
//           borderRadius: "16px",
//           backdropFilter: "blur(10px)",
//           background: "rgba(255, 255, 255, 0.85)",
//         }}
//       >
//         <Typography
//           variant="h5"
//           mb={2}
//           fontWeight="bold"
//           textAlign="center"
//           color="green"
//         >
//           Book Turf
//         </Typography>

//         {turf && (
//           <Typography variant="subtitle1" textAlign="center" gutterBottom>
//             Turf: <b>{turf.name}</b> | Price: ₹{turf.price}/hr
//           </Typography>
//         )}

//         <TextField
//           label="Name"
//           name="name"
//           value={formData.name}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//           required
//         />

//         <TextField
//           label="Contact"
//           name="contact"
//           value={formData.contact}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//           required
//         />

//         <TextField
//           type="date"
//           label="Date"
//           name="date"
//           InputLabelProps={{ shrink: true }}
//           value={formData.date}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//           required
//         />

//         <TextField
//           type="time"
//           label="Start Time"
//           name="startTime"
//           InputLabelProps={{ shrink: true }}
//           value={formData.startTime}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//           required
//         />

//         <TextField
//           type="time"
//           label="End Time"
//           name="endTime"
//           InputLabelProps={{ shrink: true }}
//           value={formData.endTime}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//           required
//         />

//         <TextField
//           select
//           label="Payment Method"
//           name="paymentMethod"
//           value={formData.paymentMethod}
//           onChange={handleChange}
//           fullWidth
//           margin="normal"
//         >
//           <MenuItem value="Cash">Cash</MenuItem>
//           <MenuItem value="UPI">UPI</MenuItem>
//           <MenuItem value="Card">Card</MenuItem>
//         </TextField>

//         {totalPrice > 0 && (
//           <Typography
//             variant="h6"
//             color="primary"
//             textAlign="center"
//             mt={2}
//             fontWeight="bold"
//           >
//             Total Price: ₹{totalPrice}
//           </Typography>
//         )}

//         {message && (
//           <Typography
//             color={message.includes("✅") ? "green" : "red"}
//             mt={2}
//             textAlign="center"
//           >
//             {message}
//           </Typography>
//         )}

//         <Box mt={3} textAlign="center">
//           <Button
//             variant="contained"
//             color="success"
//             onClick={handleBooking}
//             fullWidth
//             sx={{ paddingY: "10px", fontWeight: "bold" }}
//           >
//             Confirm Booking
//           </Button>
//         </Box>
//       </Paper>

//       {/* ✅ Popup for Cash Payment */}
//       <Dialog open={openPopup} onClose={() => setOpenPopup(false)}>
//         <DialogTitle>Booking Confirmed (Cash Payment)</DialogTitle>
//         <DialogContent>
//           {bookingData && (
//             <Box>
//               <Typography><b>Booking ID:</b> {bookingData.bookingId}</Typography>
//               <Typography><b>Turf:</b> {turf?.name}</Typography>
//               <Typography>
//                 <b>Time:</b> {bookingData.startTime} - {bookingData.endTime}
//               </Typography>
//               <Typography><b>Total Price:</b> ₹{bookingData.totalPrice}</Typography>
//               <Typography color="orange" mt={1}>
//                 Please pay at the venue.
//               </Typography>
//             </Box>
//           )}
//         </DialogContent>
//         <DialogActions>
//           <Button
//             onClick={() => {
//               setOpenPopup(false);
//               navigate("/cards"); // redirect to user dashboard or wherever you want
//             }}
//             variant="contained"
//             color="success"
//           >
//             OK
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </Box>
//   );
// }

// export default BookingPage;
import React, { useState, useEffect } from "react";
import {
  Box,
  Button,
  TextField,
  Typography,
  MenuItem,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";

function BookingPage() {
  const navigate = useNavigate();
  const { turfId } = useParams();

  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    date: "",
    startTime: "",
    endTime: "",
    paymentMethod: "Cash",
  });

  const [turf, setTurf] = useState(null);
  const [totalPrice, setTotalPrice] = useState(0);
  const [message, setMessage] = useState("");
  const [bookingData, setBookingData] = useState(null);
  const [openPopup, setOpenPopup] = useState(false);

  useEffect(() => {
    const fetchTurf = async () => {
      try {
        const res = await axios.get(`http://localhost:5900/api/data/${turfId}`);
        setTurf(res.data);
      } catch (err) {
        console.error("Error fetching turf:", err);
      }
    };
    fetchTurf();
  }, [turfId]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  useEffect(() => {
    if (formData.date && formData.startTime && formData.endTime && turf) {
      const start = new Date(`${formData.date}T${formData.startTime}`);
      const end = new Date(`${formData.date}T${formData.endTime}`);
      if (end > start) {
        const hours = (end - start) / (1000 * 60 * 60);
        setTotalPrice(turf.price * hours);
      } else {
        setTotalPrice(0);
      }
    }
  }, [formData.date, formData.startTime, formData.endTime, turf]);

  // ✅ Validation function
  const validateForm = () => {
    if (!formData.name.trim()) return "Please enter your name.";
    if (!formData.contact.trim()) return "Please enter your contact number.";
    if (!/^\d{10}$/.test(formData.contact))
      return "Contact number must be 10 digits.";
    if (!formData.date) return "Please select a date.";
    const today = new Date();
    const selectedDate = new Date(formData.date);
    if (selectedDate < today.setHours(0, 0, 0, 0))
      return "Booking date cannot be in the past.";
    if (!formData.startTime) return "Please select start time.";
    if (!formData.endTime) return "Please select end time.";
    const start = new Date(`${formData.date}T${formData.startTime}`);
    const end = new Date(`${formData.date}T${formData.endTime}`);
    if (end <= start) return "End time must be after start time.";
    if (!formData.paymentMethod) return "Please select a payment method.";
    return null; // all good
  };

  const handleBooking = async () => {
    const errorMsg = validateForm();
    if (errorMsg) {
      setMessage(` ${errorMsg}`);
      return;
    }

    try {
      const res = await axios.post("http://localhost:5900/api/booking/book", {
        ...formData,
        turf: turfId,
      });

      setMessage(res.data.message || "Booking successful ✅");
      const booking = res.data.booking;
      setBookingData(booking);

      if (formData.paymentMethod === "Cash") {
        setOpenPopup(true);
      } else {
        navigate(`/payment/${booking.bookingId}`);
      }
    } catch (err) {
      console.error("Booking error:", err.response?.data || err.message);
      setMessage(" Booking failed, please try again");
    }
  };

  return (
    <Box
      sx={{
        backgroundImage: "url('/naseem-buras-KDxFq4_SWSg-unsplash.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "40px 10px",
      }}
    >
      <Paper
        elevation={6}
        sx={{
          padding: "30px",
          width: "400px",
          borderRadius: "16px",
          backdropFilter: "blur(10px)",
          background: "rgba(255, 255, 255, 0.85)",
        }}
      >
        <Typography
          variant="h5"
          mb={2}
          fontWeight="bold"
          textAlign="center"
          color="green"
        >
          Book Turf
        </Typography>

        {turf && (
          <Typography variant="subtitle1" textAlign="center" gutterBottom>
            Turf: <b>{turf.name}</b> | Price: ₹{turf.price}/hr
          </Typography>
        )}

        <TextField
          label="Name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          label="Contact"
          name="contact"
          value={formData.contact}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
          helperText="10-digit number"
        />

        <TextField
          type="date"
          label="Date"
          name="date"
          InputLabelProps={{ shrink: true }}
          value={formData.date}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          type="time"
          label="Start Time"
          name="startTime"
          InputLabelProps={{ shrink: true }}
          value={formData.startTime}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          type="time"
          label="End Time"
          name="endTime"
          InputLabelProps={{ shrink: true }}
          value={formData.endTime}
          onChange={handleChange}
          fullWidth
          margin="normal"
          required
        />

        <TextField
          select
          label="Payment Method"
          name="paymentMethod"
          value={formData.paymentMethod}
          onChange={handleChange}
          fullWidth
          margin="normal"
        >
          <MenuItem value="Cash">Cash</MenuItem>
          <MenuItem value="UPI">UPI</MenuItem>
          <MenuItem value="Card">Card</MenuItem>
        </TextField>

        {totalPrice > 0 && (
          <Typography
            variant="h6"
            color="primary"
            textAlign="center"
            mt={2}
            fontWeight="bold"
          >
            Total Price: ₹{totalPrice}
          </Typography>
        )}

        {message && (
          <Typography
            color={message.includes("✅") ? "green" : "red"}
            mt={2}
            textAlign="center"
          >
            {message}
          </Typography>
        )}

        <Box mt={3} textAlign="center">
          <Button
            variant="contained"
            color="success"
            onClick={handleBooking}
            fullWidth
            sx={{ paddingY: "10px", fontWeight: "bold" }}
          >
            Confirm Booking
          </Button>
        </Box>
      </Paper>

      {/* Popup for Cash Payment */}
      <Dialog open={openPopup} onClose={() => setOpenPopup(false)}>
        <DialogTitle>Booking Confirmed (Cash Payment)</DialogTitle>
        <DialogContent>
          {bookingData && (
            <Box>
              <Typography><b>Booking ID:</b> {bookingData.bookingId}</Typography>
              <Typography><b>Turf:</b> {turf?.name}</Typography>
              <Typography>
                <b>Time:</b> {bookingData.startTime} - {bookingData.endTime}
              </Typography>
              <Typography><b>Total Price:</b> ₹{bookingData.totalPrice}</Typography>
              <Typography color="orange" mt={1}>
                Please pay at the venue.
              </Typography>
            </Box>
          )}
        </DialogContent>
        <DialogActions>
          <Button
            onClick={() => {
              setOpenPopup(false);
              navigate("/cards");
            }}
            variant="contained"
            color="success"
          >
            OK
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
}

export default BookingPage;
