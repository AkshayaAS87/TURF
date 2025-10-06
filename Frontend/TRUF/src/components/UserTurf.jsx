
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   TextField,
//   MenuItem,
//   FormControlLabel,
//   Checkbox,
//   Button,
//   Paper,
//   Divider,
// } from "@mui/material";
// import axios from "axios";
// import { useNavigate, useLocation } from "react-router-dom";

// const amenitiesOptions = ["Parking", "Lights", "Washroom", "Drinking Water"];

// const UserTurf = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const existingTurf = location.state?.turf || null;

//   const [formData, setFormData] = useState({
//     name: "",
//     location: "",
//     price: "",
//     amenities: [],
//     type: "",
//     image: "",
//     ownerName: "",
//     ownerContact: "",
//     avalability: true,
//     timmings: "",
//     mapLink: "",
//   });

//   useEffect(() => {
//     if (existingTurf) {
//       setFormData({
//         name: existingTurf.name || "",
//         location: existingTurf.location || "",
//         price: existingTurf.price || "",
//         amenities: existingTurf.amenities || [],
//         type: existingTurf.type || "",
//         image: existingTurf.image || "",
//         ownerName: existingTurf.ownerName || "",
//         ownerContact: existingTurf.ownerContact || "",
//         avalability: existingTurf.avalability ?? true,
//         timmings: existingTurf.timmings || "",
//         mapLink: existingTurf.mapLink || "",
//       });
//     }
//   }, [existingTurf]);

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData({ ...formData, [name]: value });
//   };

//   const handleCheckboxChange = (e) => {
//     const { value, checked } = e.target;
//     let updatedAmenities = [...formData.amenities];
//     if (checked) updatedAmenities.push(value);
//     else updatedAmenities = updatedAmenities.filter((a) => a !== value);
//     setFormData({ ...formData, amenities: updatedAmenities });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       if (existingTurf?._id) {
//         await axios.put(`http://localhost:5900/api/data/${existingTurf._id}`, formData);
//         alert("Turf updated successfully ✅");
//       } else {
//         await axios.post("http://localhost:5900/api/post", formData);
//         alert("Turf added successfully ✅");
//       }
//       navigate("/result");
//     } catch (err) {
//       console.error(err);
//       alert("Error saving turf ❌");
//     }
//   };

//   const textFieldStyle = {
//     size: "small",
//     fullWidth: true,
//     InputProps: { sx: { height: "32px", fontSize: "0.5rem", padding: "5px 10px" } },
//     sx: { mb: 2 },
//   };

//   return (
//     <Box sx={{ display: "flex", justifyContent: "center", mt: 4, px: 2 }}>
//       <Paper
//         elevation={4}
//         sx={{
//           maxWidth: 550, // slightly smaller width
//           width: "100%",
//           p: 4,
//           borderRadius: 3,
//           bgcolor: "#fff",
//         }}
//       >
//         {/* Heading Centered */}
//         <Typography
//           variant="h5"
//           fontWeight={700}
//           color="green"
//           align="center"
//           gutterBottom
//         >
//           {existingTurf ? "Update Turf" : "Add New Turf"}
//         </Typography>
//         <Divider sx={{ mb: 3 }} />

//         <form onSubmit={handleSubmit}>
//           {/* All fields one below another */}
//           <TextField
//             label="Turf Name"
//             name="name"
//             value={formData.name}
//             onChange={handleChange}
//             required
//             {...textFieldStyle}
//           />
//           <TextField
//             label="Location (District)"
//             name="location"
//             value={formData.location}
//             onChange={handleChange}
//             required
//             {...textFieldStyle}
//           />
//           <TextField
//             label="Price per hour"
//             name="price"
//             type="number"
//             value={formData.price}
//             onChange={handleChange}
//             required
//             {...textFieldStyle}
//           />
//           <TextField
//             select
//             label="Type"
//             name="type"
//             value={formData.type}
//             onChange={handleChange}
//             required
//             {...textFieldStyle}
//           >
//             <MenuItem value="5s Outdoor">5s Outdoor</MenuItem>
//             <MenuItem value="7s Indoor">7s Indoor</MenuItem>
//             <MenuItem value="11s Full">11s Full</MenuItem>
//           </TextField>

//           {/* Amenities */}
//           <Typography fontWeight={600} mt={1} mb={1}>
//             Amenities
//           </Typography>
//           {amenitiesOptions.map((amenity) => (
//             <FormControlLabel
//               key={amenity}
//               control={
//                 <Checkbox
//                   value={amenity}
//                   checked={formData.amenities.includes(amenity)}
//                   onChange={handleCheckboxChange}
//                   size="small"
//                 />
//               }
//               label={amenity}
//             />
//           ))}

//           <TextField
//             label="Image URL"
//             name="image"
//             value={formData.image}
//             onChange={handleChange}
//             {...textFieldStyle}
//           />
//           <TextField
//             label="Owner Name"
//             name="ownerName"
//             value={formData.ownerName}
//             onChange={handleChange}
//             required
//             {...textFieldStyle}
//           />
//           <TextField
//             label="Owner Contact"
//             name="ownerContact"
//             value={formData.ownerContact}
//             onChange={handleChange}
//             required
//             {...textFieldStyle}
//           />
//           <TextField
//             label="Timings (e.g. 6 AM - 10 PM)"
//             name="timmings"
//             value={formData.timmings}
//             onChange={handleChange}
//             required
//             {...textFieldStyle}
//           />
//           <TextField
//             label="Google Maps Link"
//             name="mapLink"
//             value={formData.mapLink}
//             onChange={handleChange}
//             placeholder="Paste Google Maps link here"
//             {...textFieldStyle}
//           />

//           {/* Submit Button */}
//           <Box mt={3}>
//             <Button
//               type="submit"
//               variant="contained"
//               color="primary"
//               fullWidth
//               size="large"
//             >
//               {existingTurf ? "Update Turf" : "Add Turf"}
//             </Button>
//           </Box>
//         </form>
//       </Paper>
//     </Box>
//   );
// };

// export default UserTurf;
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  TextField,
  MenuItem,
  FormControlLabel,
  Checkbox,
  Button,
  Paper,
  Divider,
} from "@mui/material";
import axios from "axios";
import { useNavigate, useLocation } from "react-router-dom";

const amenitiesOptions = ["Parking", "Lights", "Washroom", "Drinking Water"];

const UserTurf = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const existingTurf = location.state?.turf || null;

  const [formData, setFormData] = useState({
    name: "",
    location: "",
    price: "",
    amenities: [],
    type: "",
    image: "",
    ownerName: "",
    ownerContact: "",
    avalability: true,
    timmings: "",
    mapLink: "",
  });

  // 🔹 Load existing turf data if editing
  useEffect(() => {
    if (existingTurf) {
      setFormData({
        name: existingTurf.name || "",
        location: existingTurf.location || "",
        price: existingTurf.price || "",
        amenities: existingTurf.amenities || [],
        type: existingTurf.type || "",
        image: existingTurf.image || "",
        ownerName: existingTurf.ownerName || "",
        ownerContact: existingTurf.ownerContact || "",
        avalability: existingTurf.avalability ?? true,
        timmings: existingTurf.timmings || "",
        mapLink: existingTurf.mapLink || "",
      });
    }
  }, [existingTurf]);

  // 🔹 Handles all text inputs and cleans map link if iframe is pasted
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "mapLink" && value.includes("<iframe")) {
      // Extract only src from iframe if pasted
      const match = value.match(/src="([^"]+)"/);
      if (match && match[1]) {
        setFormData({ ...formData, mapLink: match[1] });
        return;
      }
    }

    setFormData({ ...formData, [name]: value });
  };

  const handleCheckboxChange = (e) => {
    const { value, checked } = e.target;
    let updatedAmenities = [...formData.amenities];
    if (checked) updatedAmenities.push(value);
    else updatedAmenities = updatedAmenities.filter((a) => a !== value);
    setFormData({ ...formData, amenities: updatedAmenities });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (existingTurf?._id) {
        await axios.put(`http://localhost:5900/api/data/${existingTurf._id}`, formData);
        alert("Turf updated successfully ✅");
      } else {
        await axios.post("http://localhost:5900/api/post", formData);
        alert("Turf added successfully ✅");
      }
      navigate("/result");
    } catch (err) {
      console.error(err);
      alert("Error saving turf ");
    }
  };

  const textFieldStyle = {
    size: "small",
    fullWidth: true,
    InputProps: { sx: { height: "36px", fontSize: "0.9rem", padding: "5px 10px" } },
    sx: { mb: 2 },
  };

  return (
    <Box sx={{ display: "flex", justifyContent: "center", mt: 4, px: 2 }}>
      <Paper
        elevation={5}
        sx={{
          maxWidth: 600,
          width: "100%",
          p: 4,
          borderRadius: 3,
          bgcolor: "#fefefe",
        }}
      >
        {/* 🏷️ Heading */}
        <Typography
          variant="h5"
          fontWeight={700}
          color="green"
          align="center"
          gutterBottom
        >
          {existingTurf ? "Update Turf" : "Add New Turf"}
        </Typography>
        <Divider sx={{ mb: 3 }} />

        <form onSubmit={handleSubmit}>
          <TextField
            label="Turf Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Location (District)"
            name="location"
            value={formData.location}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Price per Hour"
            name="price"
            type="number"
            value={formData.price}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            select
            label="Type"
            name="type"
            value={formData.type}
            onChange={handleChange}
            required
            {...textFieldStyle}
          >
            <MenuItem value="5s Outdoor">5s Outdoor</MenuItem>
            <MenuItem value="7s Indoor">7s Indoor</MenuItem>
            <MenuItem value="11s Full">11s Full</MenuItem>
          </TextField>

          {/* 🧩 Amenities */}
          <Typography fontWeight={600} mt={1} mb={1}>
            Amenities
          </Typography>
          {amenitiesOptions.map((amenity) => (
            <FormControlLabel
              key={amenity}
              control={
                <Checkbox
                  value={amenity}
                  checked={formData.amenities.includes(amenity)}
                  onChange={handleCheckboxChange}
                  size="small"
                />
              }
              label={amenity}
            />
          ))}

          <TextField
            label="Image URL"
            name="image"
            value={formData.image}
            onChange={handleChange}
            placeholder="Paste image link"
            {...textFieldStyle}
          />

          <TextField
            label="Owner Name"
            name="ownerName"
            value={formData.ownerName}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Owner Contact"
            name="ownerContact"
            value={formData.ownerContact}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />
          <TextField
            label="Timings (e.g. 6 AM - 10 PM)"
            name="timmings"
            value={formData.timmings}
            onChange={handleChange}
            required
            {...textFieldStyle}
          />

          <TextField
            label="Google Maps Link or Embed Code"
            name="mapLink"
            value={formData.mapLink}
            onChange={handleChange}
            placeholder="Paste Google Maps link or iframe code"
            {...textFieldStyle}
          />

          {/* 🗺️ Live Map Preview */}
          {formData.mapLink && (
            <Box sx={{ mt: 2 }}>
              <Typography fontSize="0.9rem" mb={1} color="textSecondary">
                Map Preview:
              </Typography>
              <iframe
                src={
                  formData.mapLink.includes("google.com/maps/embed")
                    ? formData.mapLink
                    : `https://www.google.com/maps/embed/v1/place?key=YOUR_GOOGLE_MAPS_API_KEY&q=${encodeURIComponent(
                        formData.location
                      )}`
                }
                width="100%"
                height="200"
                style={{ border: 0, borderRadius: "10px" }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </Box>
          )}

          <Box mt={3}>
            <Button type="submit" variant="contained"  fullWidth size="large"sx={{backgroundColor:"green"}}>
              
              {existingTurf ? "Update Turf" : "Add Turf"}
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
};

export default UserTurf;
