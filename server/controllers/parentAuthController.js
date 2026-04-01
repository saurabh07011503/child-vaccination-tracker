const Parent = require('../models/Parent');
const jwt = require('jsonwebtoken');

// Generate JWT Token
const generateToken = (id) => {
  return jwt.sign({ id, userType: 'parent' }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// @desc    Register a new parent
// @route   POST /api/auth/parent/signup
// @access  Public
exports.signup = async (req, res) => {
  try {
    const { name, email, phone, password, address } = req.body;

    // Check if parent already exists
    const existingParent = await Parent.findOne({ 
      $or: [{ email }, { phone }] 
    });

    if (existingParent) {
      return res.status(400).json({
        success: false,
        message: existingParent.email === email 
          ? 'Email already registered' 
          : 'Phone number already registered'
      });
    }

    // Create parent
    const parent = await Parent.create({
      name,
      email,
      phone,
      password,
      address
    });

    // Generate token
    const token = generateToken(parent._id);

    res.status(201).json({
      success: true,
      message: 'Parent registered successfully',
      data: {
        token,
        user: {
          id: parent._id,
          name: parent.name,
          email: parent.email,
          phone: parent.phone,
          address: parent.address,
          userType: 'parent'
        }
      }
    });
  } catch (error) {
    console.error('Signup Error:', error);
    res.status(500).json({
      success: false,
      message: 'Error registering parent',
      error: error.message
    });
  }
};

// @desc    Login parent
// @route   POST /api/auth/parent/login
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

    // Find parent and include password
    const parent = await Parent.findOne({ email }).select('+password');

    if (!parent) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Check if account is active
    if (!parent.isActive) {
      return res.status(403).json({
        success: false,
        message: 'Account is deactivated. Please contact support.'
      });
    }

    // Compare password
    const isPasswordMatch = await parent.comparePassword(password);

    if (!isPasswordMatch) {
      return res.status(401).json({
        success: false,
        message: 'Invalid email or password'
      });
    }

    // Generate token
    const token = generateToken(parent._id);

    res.status(200).json({
      success: true,
      message: 'Login successful',
      data: {
        token,
        user: {
          id: parent._id,
          name: parent.name,
          email: parent.email,
          phone: parent.phone,
          address: parent.address,
          profileImage: parent.profileImage,
          userType: 'parent'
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

// @desc    Get parent profile
// @route   GET /api/auth/parent/profile
// @access  Private
exports.getProfile = async (req, res) => {
  try {
    const parent = await Parent.findById(req.user.id).populate('children');

    if (!parent) {
      return res.status(404).json({
        success: false,
        message: 'Parent not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {
        id: parent._id,
        name: parent.name,
        email: parent.email,
        phone: parent.phone,
        address: parent.address,
        profileImage: parent.profileImage,
        children: parent.children,
        userType: 'parent'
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
