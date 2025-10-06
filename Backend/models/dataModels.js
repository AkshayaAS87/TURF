
const mongoose = require("mongoose");

const turfSchema = new mongoose.Schema({
  regId: { type: Number, unique: true },
  name: { type: String, required: true },
  location: { type: String, required: true },
  price: { type: Number, required: true },
  amenities: [{ type: String }],
  type: { type: String, required: true },
  image: { type: String },
  ownerName: { type: String, required: true },
  ownerContact: { type: String, required: true },
  avalability: { type: Boolean, default: true },
  timmings: { type: String, required: true },
  mapLink: { type: String },
});

module.exports = mongoose.model("datadetails", turfSchema);
