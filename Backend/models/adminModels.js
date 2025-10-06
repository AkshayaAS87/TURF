
const mongoose = require('mongoose');

const adminSchema = new mongoose.Schema({
  AdminId: { type: String, required: true, unique: true },
  Password: { type: String, required: true }
});

// Force collection name = "admindetails"
module.exports = mongoose.model('Admin', adminSchema, 'admindetails');
