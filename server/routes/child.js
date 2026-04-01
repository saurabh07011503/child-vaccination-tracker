const express = require('express');
const router = express.Router();
const {
  addChild,
  getChildren,
  getChildById,
  updateChild,
  deleteChild,
  getVaccinationSchedule,
} = require('../controllers/childController');
const { protect, authorize } = require('../middleware/auth');

// All routes require authentication and parent authorization
router.use(protect);
router.use(authorize('parent'));

// Child CRUD routes
router.route('/')
  .post(addChild)
  .get(getChildren);

router.route('/:id')
  .get(getChildById)
  .put(updateChild)
  .delete(deleteChild);

// Vaccination schedule
router.get('/:id/vaccination-schedule', getVaccinationSchedule);

module.exports = router;