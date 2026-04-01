const express = require('express');
const router = express.Router();
const { signup, login, getProfile } = require('../controllers/hospitalAuthController');
const { protect, authorize } = require('../middleware/auth');

// Public routes
router.post('/signup', signup);
router.post('/login', login);

// Protected routes
router.get('/profile', protect, authorize('hospital'), getProfile);

module.exports = router;
