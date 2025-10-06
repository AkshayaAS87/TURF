
// ///////////////////////////////////////////////////
// Admin Dashboard Page
import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Typography,
  Grid,
  Card,
  Button,
  IconButton,
  Drawer,
  AppBar,
  Toolbar,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Breadcrumbs,
  useMediaQuery,
} from "@mui/material";
import { Link } from "react-router-dom";
import { useTheme } from "@mui/material/styles";

import MenuIcon from "@mui/icons-material/Menu";
import DashboardIcon from "@mui/icons-material/Dashboard";
import EventIcon from "@mui/icons-material/Event";
import PeopleIcon from "@mui/icons-material/People";
import PaymentIcon from "@mui/icons-material/Payment";
import SettingsIcon from "@mui/icons-material/Settings";

// =========================================================
// Sidebar Component
// =========================================================
const Sidebar = ({ active, setActive, open, setOpen }) => {
  const menuItems = [
    { label: "Dashboard", icon: <DashboardIcon />, path: "/" },
    { label: "Manage Turfs", icon: <EventIcon />, path: "/manageturf" },
    { label: "Bookings", icon: <EventIcon />, path: "/manage" },
    { label: "Users", icon: <PeopleIcon />, path: "/profile" },
    { label: "Payments", icon: <PaymentIcon />, path: "/managepayment" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    window.location.href = "/one"; // redirect to login
  };

  return (
    <Box
      sx={{
        width: 240,
        bgcolor: "#fff",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        borderRight: "3px solid #e0e0e0",
      }}
    >
      <Box>
        <Typography
          variant="h6"
          sx={{ p: 2, fontWeight: 700, textAlign: "center", color: "green" }}
        >
          Admin Panel
        </Typography>
        <Divider />
        <List>
          {menuItems.map((item, i) => (
            <ListItem key={i} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                selected={active === item.label}
                onClick={() => {
                  setActive(item.label);
                  setOpen(false);
                }}
              >
                <ListItemIcon
                  sx={{ color: active === item.label ? "green" : "inherit" }}
                >
                  {item.icon}
                </ListItemIcon>
                <ListItemText
                  primary={item.label}
                  primaryTypographyProps={{
                    fontWeight: active === item.label ? 600 : 400,
                  }}
                />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Box>

      {/* Logout button */}
      <Box sx={{ p: 2 }}>
        <Button
          variant="contained"
          fullWidth
          onClick={handleLogout}
          sx={{ backgroundColor: "green", "&:hover": { backgroundColor: "#0b6b0b" } }}
        >
          Logout
        </Button>
      </Box>
    </Box>
  );
};

// =========================================================
// StatCard Component
// =========================================================
const StatCard = ({ title, value, icon }) => (
  <Card
    sx={{
      p: 2,
      borderRadius: 2,
      boxShadow: 3,
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
    }}
  >
    <Box>
      <Typography variant="body2" color="textSecondary">
        {title}
      </Typography>
      <Typography variant="h5" sx={{ fontWeight: 700 }}>
        {value}
      </Typography>
    </Box>
    {icon}
  </Card>
);

// =========================================================
// Main Admin Dashboard
// =========================================================
const AdminDashboard = () => {
  const [active, setActive] = useState("Dashboard");
  const [open, setOpen] = useState(false);
  const [totalTurf, setTotalTurf] = useState(0);
  const [totalUsers, setTotalUsers] = useState(0);
  const [pendingBookings, setPendingBookings] = useState(0);

  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  // 🟢 Fetch dashboard stats from backend
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [turfs, users, pending] = await Promise.all([
          axios.get("http://localhost:5900/api/stats/turfs"),
          axios.get("http://localhost:5900/api/stats/users"),
          axios.get("http://localhost:5900/api/stats/bookings/pending"),
        ]);

        setTotalTurf(turfs.data.total);
        setTotalUsers(users.data.total);
        setPendingBookings(pending.data.total);
      } catch (err) {
        console.error("Error fetching dashboard stats:", err);
      }
    };

    fetchStats();
  }, []);

  return (
    <Box sx={{ display: "flex", bgcolor: "#f9fafc", minHeight: "100vh" }}>
      {/* Sidebar */}
      {isMobile ? (
        <Drawer open={open} onClose={() => setOpen(false)}>
          <Sidebar active={active} setActive={setActive} open={open} setOpen={setOpen} />
        </Drawer>
      ) : (
        <Sidebar active={active} setActive={setActive} open={open} setOpen={setOpen} />
      )}

      {/* Main Content */}
      <Box sx={{ flexGrow: 1 }}>
        {/* AppBar */}
        <AppBar
          position="static"
          sx={{ bgcolor: "#fff", color: "text.primary", boxShadow: 1 }}
        >
          <Toolbar>
            {isMobile && (
              <IconButton edge="start" onClick={() => setOpen(true)} sx={{ mr: 2 }}>
                <MenuIcon />
              </IconButton>
            )}
            <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 600 }}>
              {active}
            </Typography>
            <Typography variant="body2" color="black">
              Welcome, Admin
            </Typography>
          </Toolbar>
        </AppBar>

        {/* Breadcrumb */}
        <Box sx={{ p: 2 }}>
          <Breadcrumbs aria-label="breadcrumb">
            <Link to="/" style={{ textDecoration: "none", color: "#1976d2" }}>
              Home
            </Link>
            <Typography color="text.primary">{active}</Typography>
          </Breadcrumbs>
        </Box>

        {/* Dashboard Content */}
        <Box sx={{ p: 3 }}>
          {active === "Dashboard" && (
            <>
              <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Total Turf"
                    value={totalTurf}
                    icon={<EventIcon color="primary" />}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Registered Clients"
                    value={totalUsers}
                    icon={<PeopleIcon color="info" />}
                  />
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                  <StatCard
                    title="Pending Bookings"
                    value={pendingBookings}
                    icon={<EventIcon color="warning" />}
                  />
                </Grid>
              </Grid>

              <Card sx={{ borderRadius: 2, boxShadow: 3 }}>
                <img
                  src="/naseem-buras-KDxFq4_SWSg-unsplash.jpg"
                  alt="Stadium"
                  style={{ width: "100%", height: "500px", objectFit: "cover" }}
                />
              </Card>
            </>
          )}
        </Box>
      </Box>
    </Box>
  );
};

export default AdminDashboard;
