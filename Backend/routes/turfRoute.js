const express = require("express");
const router = express.Router();
const Turf = require("../models/dataModels");

// Get all turfs / filter by location and price
router.get("/data", async (req, res) => {
  try {
    const { location, minPrice, maxPrice } = req.query;
    let filter = {};
    if (location) filter.location = location;
    if (minPrice || maxPrice) filter.price = {};
    if (minPrice) filter.price.$gte = minPrice;
    if (maxPrice) filter.price.$lte = maxPrice;

    const turfs = await Turf.find(filter);
    res.json(turfs);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get turf by ID
router.get("/data/:id", async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) return res.status(404).json({ message: "Turf not found" });
    res.json(turf);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
