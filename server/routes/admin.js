const express = require('express');
const router = express.Router();
const {
  verifyHospital,
  getAllHospitals,
  updateHospitalStatus,
} = require('../controllers/adminController');
const { protect, authorize } = require('../middleware/auth');

// All routes require authentication and admin authorization
router.use(protect);
router.use(authorize('admin'));

// Hospital management routes
router.get('/hospitals', getAllHospitals);
router.put('/hospitals/:id/verify', verifyHospital);
router.put('/hospitals/:id/status', updateHospitalStatus);

module.exports = router;
