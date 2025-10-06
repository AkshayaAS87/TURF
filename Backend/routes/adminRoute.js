
// const express = require('express');
// const router = express.Router();
// const jwt = require('jsonwebtoken');
// const adminModel = require('../models/adminModels');

// // ✅ Admin Login Only
// router.post('/login', async (req, res) => {
//   try {
//     const { AdminId, Password } = req.body;

//     // check admin exist
//     const admin = await adminModel.findOne({ AdminId });
//     if (!admin) {
//       return res.status(404).json({ message: '❌ Admin not found' });
//     }

//     // ✅ plain-text password check (testing purpose)
//     if (Password !== admin.Password) {
//       return res.status(401).json({ message: '❌ Invalid credentials' });
//     }

//     // JWT token
//     const token = jwt.sign(
//       { id: admin._id, role: 'admin' },
//       process.env.JWT_SECRET || 'secretkey',
//       { expiresIn: '2h' }
//     );

//     res.status(200).json({
//       message: '✅ Admin login successful',
//       token,
//     });
//   } catch (err) {
//     console.error('❌ Error in admin login:', err);
//     res.status(500).json({ message: 'Server error' });
//   }
// });

// module.exports = router;
