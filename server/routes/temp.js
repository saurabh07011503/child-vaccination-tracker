const express = require('express');
const router = express.Router();
const Hospital = require('../models/Hospital');

// Temporary route to auto-verify all hospitals
router.get('/verify-all-hospitals', async (req, res) => {
  try {
    const result = await Hospital.updateMany(
      {}, 
      { $set: { isVerified: true } }
    );

    res.status(200).json({
      success: true,
      message: `${result.modifiedCount} hospitals verified successfully`,
      data: result
    });
  } catch (error) {
    console.error('Auto-verify hospitals error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message
    });
  }
});

module.exports = router;
