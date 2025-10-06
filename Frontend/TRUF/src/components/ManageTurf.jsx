
// import React, { useEffect, useState } from "react";
// import {
//   Box,
//   Typography,
//   Button,
//   Table,
//   TableBody,
//   TableCell,
//   TableContainer,
//   TableHead,
//   TableRow,
//   Paper,
//   CircularProgress,
// } from "@mui/material";
// import { useNavigate } from "react-router-dom";
// import axios from "axios";

// const ManageTurfs = () => {
//   const [turfs, setTurfs] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     fetchTurfs();
//   }, []);

//   const fetchTurfs = async () => {
//     try {
//       setLoading(true);
//       const res = await axios.get("http://localhost:5900/api/data");
//       setTurfs(res.data);
//       setLoading(false);
//     } catch (err) {
//       setError("Failed to fetch turfs.");
//       setLoading(false);
//     }
//   };

//   const handleDelete = async (id) => {
//     if (window.confirm("Are you sure you want to delete this turf?")) {
//       try {
//         await axios.delete(`http://localhost:5900/api/data/${id}`);
//         setTurfs(turfs.filter((t) => t._id !== id));
//       } catch {
//         alert("Failed to delete turf!");
//       }
//     }
//   };

//   const handleUpdate = (turf) => {
//     navigate("/add", { state: { turf } });
//   };

//   const handleAdd = () => {
//     navigate("/add");
//   };

//   return (
//     <Box sx={{ p: { xs: 2, md: 4 }, minHeight: "100vh", bgcolor: "#f9fafc" }}>
//       {/* Header Section */}
//       <Box
//         sx={{
//           display: "flex",
//           justifyContent: "space-between",
//           alignItems: "center",
//           mb: 3,
//           position: "relative",
//         }}
//       >
//         {/* Go Back button on left */}
//         <Button
//           variant="contained"
          
//           onClick={() => navigate("/admindashboard")}
//           sx={{ borderRadius: "8px", backgroundColor:"green" }}
//         >
//           Go Back
//         </Button>

//         {/* Heading in center */}
//         <Typography
//           variant="h5"
//           fontWeight={400}
          
//           sx={{
//             position: "absolute",
//             left: "50%",
//             transform: "translateX(-50%)"
//             ,fontSize:"35px"
//           }}
//         >
//           Manage Turfs
//         </Typography>

//         {/* Add Turf button on right */}
//         <Button
//           variant="contained"
          
//           onClick={handleAdd}
//           sx={{ borderRadius: "8px", px: 3 , backgroundColor:"green"}}
//         >
//           + Add Turf
//         </Button>
//       </Box>

//       {/* Table Section */}
//       <Paper elevation={3} sx={{ borderRadius: 2, overflow: "hidden" }}>
//         {loading ? (
//           <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
//             <CircularProgress />
//           </Box>
//         ) : error ? (
//           <Typography sx={{ textAlign: "center", color: "error.main", py: 6 }}>
//             {error}
//           </Typography>
//         ) : turfs.length === 0 ? (
//           <Typography
//             sx={{ textAlign: "center", color: "text.secondary", py: 6 }}
//           >
//             No turfs found.
//           </Typography>
//         ) : (
//           <TableContainer>
//             <Table>
//               <TableHead sx={{  backgroundColor:"green"}}>
//                 <TableRow>
//                   <TableCell sx={{ color: "white", fontWeight: 600 }}>
//                     Reg ID
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: 600 }}>
//                     Name
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: 600 }}>
//                     Location
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: 600 }}>
//                     Owner Name
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: 600 }}>
//                     Price/hr
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: 600 }}>
//                     Map Link
//                   </TableCell>
//                   <TableCell sx={{ color: "white", fontWeight: 600 }}>
//                     Actions
//                   </TableCell>
//                 </TableRow>
//               </TableHead>
//               <TableBody>
//                 {turfs.map((turf) => (
//                   <TableRow key={turf._id} hover>
//                     <TableCell>{turf.regId}</TableCell>
//                     <TableCell>{turf.name}</TableCell>
//                     <TableCell>{turf.location}</TableCell>
//                     <TableCell>{turf.ownerName}</TableCell>
//                     <TableCell>₹{turf.price}</TableCell>
//                     <TableCell>
//                       {turf.mapLink ? (
//                         <Button
//                           variant="outlined"
//                           size="small"
//                           href={turf.mapLink}
//                           target="_blank"
//                           rel="noopener noreferrer"
//                         >
//                           View Map
//                         </Button>
//                       ) : (
//                         "-"
//                       )}
//                     </TableCell>
//                     <TableCell>
//                       <Button
//                         size="small"
//                         variant="contained"
//                         color="warning"
//                         onClick={() => handleUpdate(turf)}
//                         sx={{ mr: 1 }}
//                       >
//                         Update
//                       </Button>
//                       <Button
//                         size="small"
//                         variant="contained"
//                         color="error"
//                         onClick={() => handleDelete(turf._id)}
//                       >
//                         Delete
//                       </Button>
//                     </TableCell>
//                   </TableRow>
//                 ))}
//               </TableBody>
//             </Table>
//           </TableContainer>
//         )}
//       </Paper>
//     </Box>
//   );
// };

// export default ManageTurfs;
import React, { useEffect, useState } from "react";
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const ManageTurfs = () => {
  const [turfs, setTurfs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    fetchTurfs();
  }, []);

  const fetchTurfs = async () => {
    try {
      setLoading(true);
      const res = await axios.get("http://localhost:5900/api/data");
      setTurfs(res.data);
      setLoading(false);
    } catch (err) {
      setError("Failed to fetch turfs.");
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this turf?")) {
      try {
        await axios.delete(`http://localhost:5900/api/data/${id}`);
        setTurfs(turfs.filter((t) => t._id !== id));
      } catch {
        alert("Failed to delete turf!");
      }
    }
  };

  const handleUpdate = (turf) => {
    navigate("/add", { state: { turf } });
  };

  const handleAdd = () => {
    navigate("/add");
  };

  const handleViewMap = (mapLink) => {
    if (!mapLink) return;
    let url = mapLink.includes("/embed?") 
      ? mapLink.replace("/embed?", "/place/?q=") 
      : mapLink;
    window.open(url, "_blank");
  };

  return (
    <Box sx={{ p: { xs: 2, md: 4 }, minHeight: "100vh", bgcolor: "#f9fafc" }}>
      {/* Header Section */}
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 3,
          position: "relative",
        }}
      >
        <Button
          variant="contained"
          onClick={() => navigate("/admindashboard")}
          sx={{ borderRadius: "8px", backgroundColor: "green" }}
        >
          Go Back
        </Button>

        <Typography
          variant="h5"
          fontWeight={400}
          sx={{
            position: "absolute",
            left: "50%",
            transform: "translateX(-50%)",
            fontSize: "35px",
          }}
        >
          Manage Turfs
        </Typography>

        <Button
          variant="contained"
          onClick={handleAdd}
          sx={{ borderRadius: "8px", px: 3, backgroundColor: "green" }}
        >
          + Add Turf
        </Button>
      </Box>

      {/* Table Section */}
      <Paper elevation={3} sx={{ borderRadius: 2, overflow: "hidden" }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 6 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Typography sx={{ textAlign: "center", color: "error.main", py: 6 }}>
            {error}
          </Typography>
        ) : turfs.length === 0 ? (
          <Typography
            sx={{ textAlign: "center", color: "text.secondary", py: 6 }}
          >
            No turfs found.
          </Typography>
        ) : (
          <TableContainer>
            <Table>
              <TableHead sx={{ backgroundColor: "green" }}>
                <TableRow>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Reg ID</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Name</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Location</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Owner Name</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Price/hr</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Map Link</TableCell>
                  <TableCell sx={{ color: "white", fontWeight: 600 }}>Actions</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {turfs.map((turf) => (
                  <TableRow key={turf._id} hover>
                    <TableCell>{turf.regId}</TableCell>
                    <TableCell>{turf.name}</TableCell>
                    <TableCell>{turf.location}</TableCell>
                    <TableCell>{turf.ownerName}</TableCell>
                    <TableCell>₹{turf.price}</TableCell>
                    <TableCell>
                      {turf.mapLink ? (
                        <Button
                          variant="outlined"
                          size="small"
                          onClick={() => handleViewMap(turf.mapLink)}
                        >
                          View Map
                        </Button>
                      ) : (
                        "-"
                      )}
                    </TableCell>
                    <TableCell>
                      <Button
                        size="small"
                        variant="contained"
                        color="warning"
                        onClick={() => handleUpdate(turf)}
                        sx={{ mr: 1 }}
                      >
                        Update
                      </Button>
                      <Button
                        size="small"
                        variant="contained"
                        color="error"
                        onClick={() => handleDelete(turf._id)}
                      >
                        Delete
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Paper>
    </Box>
  );
};

export default ManageTurfs;
