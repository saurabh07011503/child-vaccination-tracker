const Hospital = require('../models/Hospital');

// @desc    Verify a hospital
// @route   PUT /api/admin/hospitals/:id/verify
// @access  Private (Admin only)
exports.verifyHospital = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.params.id);

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found',
      });
    }

    hospital.isVerified = true;
    await hospital.save();

    res.status(200).json({
      success: true,
      message: 'Hospital verified successfully',
      data: {
        id: hospital._id,
        name: hospital.name,
        email: hospital.email,
        isVerified: hospital.isVerified,
      },
    });
  } catch (error) {
    console.error('Verify hospital error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get all hospitals
// @route   GET /api/admin/hospitals
// @access  Private (Admin only)
exports.getAllHospitals = async (req, res) => {
  try {
    const hospitals = await Hospital.find().select('-password');

    res.status(200).json({
      success: true,
      count: hospitals.length,
      data: hospitals,
    });
  } catch (error) {
    console.error('Get all hospitals error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Update hospital verification status
// @route   PUT /api/admin/hospitals/:id/status
// @access  Private (Admin only)
exports.updateHospitalStatus = async (req, res) => {
  try {
    const { isVerified, isActive } = req.body;

    const hospital = await Hospital.findById(req.params.id);

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found',
      });
    }

    if (isVerified !== undefined) {
      hospital.isVerified = isVerified;
    }

    if (isActive !== undefined) {
      hospital.isActive = isActive;
    }

    await hospital.save();

    res.status(200).json({
      success: true,
      message: 'Hospital status updated successfully',
      data: {
        id: hospital._id,
        name: hospital.name,
        isVerified: hospital.isVerified,
        isActive: hospital.isActive,
      },
    });
  } catch (error) {
    console.error('Update hospital status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};
