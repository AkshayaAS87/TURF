const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    UserId: { type: String, required: true },
    Password: { type: String, required: true },
    phone: { type: String, required: true } // Use String for phone to avoid issues with leading zeros
});

module.exports = mongoose.model('userdetails', userSchema);
