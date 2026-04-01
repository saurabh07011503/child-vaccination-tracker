const Hospital = require('../models/Hospital');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id, userType: 'hospital' }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// @desc    Register a new hospital
// @route   POST /api/auth/hospital/signup
// @access  Public
exports.signup = async (req, res) => {
  try {
    const { 
      name, 
      email, 
      phone, 
      password, 
      registrationNumber,
      address,
      location,
      facilities,
      operatingHours
    } = req.body;

    // Check if hospital already exists
    const existingHospital = await Hospital.findOne({ 
      $or: [{ email }, { phone }, { registrationNumber }] 
    });

    if (existingHospital) {
      let message = 'Hospital already registered';
      if (existingHospital.email === email) message = 'Email already registered';
      else if (existingHospital.phone === phone) message = 'Phone number already registered';
      else if (existingHospital.registrationNumber === registrationNumber) 
        message = 'Registration number already exists';

      return res.status(400).json({
        success: false,
        message
      });
    }

    // Create hospital (auto-verified for testing purposes)
    const hospital = await Hospital.create({
      name,
      email,
      phone,
      password,
      registrationNumber,
      address,
      location,
      facilities,
      operatingHours,
      isVerified: true // Auto-verify for testing
    });

    // Generate token
    const token = generateToken(hospital._id);

    res.status(201).json({
      success: true,
      message: 'Hospital registered successfully and auto-verified.',
      data: {
        token,
        user: {
          id: hospital._id,
          name: hospital.name,
          email: hospital.email,
          phone: hospital.phone,
          registrationNumber: hospital.registrationNumber,
          address: hospital.address,
          isVerified: hospital.isVerified,
          userType: 'hospital'
        }
      }
    });
  } catch (error) {
    console.error('Signup Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error registering hospital',
      error: error.message
    });
  }
};

// @desc    Login hospital
// @route   POST /api/auth/hospital/login
// @access  Public
exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Validate input
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: 'Please provide email and password'
      });
    }

    // Find hospital and include password
    const hospital = await Hospital.findOne({ email }).select('+password');

    if (!hospital) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if account is active
    if (!hospital.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Account is deactivated. Please contact support.'
      });
    }

    // Compare password
    const isPasswordMatch = await hospital.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate token
    const token = generateToken(hospital._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: hospital._id,
          name: hospital.name,
          email: hospital.email,
          phone: hospital.phone,
          registrationNumber: hospital.registrationNumber,
          address: hospital.address,
          location: hospital.location,
          facilities: hospital.facilities,
          operatingHours: hospital.operatingHours,
          isVerified: hospital.isVerified,
          profileImage: hospital.profileImage,
          userType: 'hospital'
        }
      }
    });
  } catch (error) {
    console.error('Login Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error logging in',
      error: error.message
    });
  }
};

// @desc    Get hospital profile
// @route   GET /api/auth/hospital/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const hospital = await Hospital.findById(req.user.id);

    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: hospital._id,
        name: hospital.name,
        email: hospital.email,
        phone: hospital.phone,
        registrationNumber: hospital.registrationNumber,
        address: hospital.address,
        location: hospital.location,
        facilities: hospital.facilities,
        operatingHours: hospital.operatingHours,
        isVerified: hospital.isVerified,
        profileImage: hospital.profileImage,
        userType: 'hospital'
      }
    });
  } catch (error) {
    console.error('Get Profile Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching profile',
      error: error.message
    });
  }
};
