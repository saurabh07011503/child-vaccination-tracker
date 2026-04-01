const express = require('express');
const router = express.Router();
const {
  bookAppointment,
  getParentAppointments,
  getHospitalAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  rescheduleAppointment,
  cancelAppointment,
  getAvailableHospitals,
  getHospitalStats,
} = require('../controllers/appointmentController');
const { protect, authorize } = require('../middleware/auth');

// All routes require authentication
router.use(protect);

// Parent routes
router.post('/', authorize('parent'), bookAppointment);
router.get('/parent', authorize('parent'), getParentAppointments);
router.get('/hospitals', authorize('parent'), getAvailableHospitals);
router.put('/:id/reschedule', authorize('parent'), rescheduleAppointment);
router.put('/:id/cancel', authorize('parent'), cancelAppointment);

// Hospital routes
router.get('/hospital', authorize('hospital'), getHospitalAppointments);
router.get('/hospital/stats', authorize('hospital'), getHospitalStats);
router.put('/:id/status', authorize('hospital'), updateAppointmentStatus);

// Shared routes (both parent and hospital)
router.get('/:id', getAppointmentById);

module.exports = router;