
///////////////////////////////////////////////////////////////////////////
const express = require("express");
const router = express.Router();
const Turf = require("../models/dataModels");
const Counter = require("../models/idModels"); // Counter model
const Count = require("../models/countModels");

// GET all turfs (with optional filters)
router.get("/data", async (req, res) => {
  try {
    const { location, minPrice, maxPrice, type, amenities, availability } = req.query;
    let filter = {};

    if (location) filter.location = { $regex: location, $options: "i" };
    if (minPrice && maxPrice) filter.price = { $gte: Number(minPrice), $lte: Number(maxPrice) };
    if (type) filter.type = type;
    if (amenities) filter.amenities = { $all: amenities.split(",") };
    if (availability) filter.avalability = availability === "true";

    const turfs = await Turf.find(filter);
    res.json(turfs);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET single turf by ID
router.get("/data/:id", async (req, res) => {
  try {
    const turf = await Turf.findById(req.params.id);
    if (!turf) return res.status(404).json({ error: "Turf not found" });
    res.json(turf);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});
router.get("/data/count", async (req, res) => {
  try {
    const count = await Turf.countDocuments();
    res.json({ totalTurfs: count });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});


// POST create new turf with auto-increment regId
router.post("/post", async (req, res) => {
  try {
    // Get next regId
    let counter = await Counter.findOneAndUpdate(
      { id: "turf_regId" },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
    const regId = counter.seq;

    const { name, location, price, amenities, type, image, ownerName, ownerContact, avalability, timmings, mapLink } = req.body;

    const newTurf = new Turf({
      regId,
      name,
      location,
      price,
      amenities,
      type,
      image,
      ownerName,
      ownerContact,
      avalability,
      timmings,
      mapLink: mapLink, // mapLink from frontend
    });

    await newTurf.save();
    res.status(201).json(newTurf);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid data" });
  }
});

// PUT update turf
router.put("/data/:id", async (req, res) => {
  try {
    const updatedTurf = await Turf.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updatedTurf) return res.status(404).json({ error: "Turf not found" });
    res.json(updatedTurf);
  } catch (err) {
    console.error(err);
    res.status(400).json({ error: "Invalid update data" });
  }
});

// DELETE turf
router.delete("/data/:id", async (req, res) => {
  try {
    const deletedTurf = await Turf.findByIdAndDelete(req.params.id);
    if (!deletedTurf) return res.status(404).json({ error: "Turf not found" });
    res.json({ message: "Turf deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
