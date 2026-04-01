const Child = require('../models/Child');
const Parent = require('../models/Parent');
const { getChildVaccineSchedule } = require('../data/vaccinationSchedule');

// @desc    Add a new child
// @route   POST /api/children
// @access  Private (Parent only)
const addChild = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      dateOfBirth,
      gender,
      bloodGroup,
      birthWeight,
      birthHeight,
      allergies,
      medicalConditions,
      notes,
    } = req.body;

    // Validate required fields
    if (!firstName || !lastName || !dateOfBirth || !gender || !birthWeight || !birthHeight) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Create child
    const child = await Child.create({
      parentId: req.user._id,
      firstName,
      lastName,
      dateOfBirth,
      gender,
      bloodGroup,
      birthWeight,
      birthHeight,
      allergies: allergies || [],
      medicalConditions: medicalConditions || [],
      notes,
    });

    // Update parent's children array
    await Parent.findByIdAndUpdate(
      req.user._id,
      { $push: { children: child._id } }
    );

    res.status(201).json({
      success: true,
      message: 'Child added successfully',
      data: child,
    });
  } catch (error) {
    console.error('Add child error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get all children of a parent
// @route   GET /api/children
// @access  Private (Parent only)
const getChildren = async (req, res) => {
  try {
    const children = await Child.find({
      parentId: req.user._id,
      isActive: true,
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: children.length,
      data: children,
    });
  } catch (error) {
    console.error('Get children error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get single child by ID
// @route   GET /api/children/:id
// @access  Private (Parent only)
const getChildById = async (req, res) => {
  try {
    const child = await Child.findOne({
      _id: req.params.id,
      parentId: req.user._id,
      isActive: true,
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: 'Child not found',
      });
    }

    res.status(200).json({
      success: true,
      data: child,
    });
  } catch (error) {
    console.error('Get child error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Update child information
// @route   PUT /api/children/:id
// @access  Private (Parent only)
const updateChild = async (req, res) => {
  try {
    const child = await Child.findOne({
      _id: req.params.id,
      parentId: req.user._id,
      isActive: true,
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: 'Child not found',
      });
    }

    // Update fields
    const allowedUpdates = [
      'firstName',
      'lastName',
      'dateOfBirth',
      'gender',
      'bloodGroup',
      'birthWeight',
      'birthHeight',
      'allergies',
      'medicalConditions',
      'notes',
      'profileImage',
    ];

    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        child[field] = req.body[field];
      }
    });

    await child.save();

    res.status(200).json({
      success: true,
      message: 'Child updated successfully',
      data: child,
    });
  } catch (error) {
    console.error('Update child error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Delete (deactivate) child
// @route   DELETE /api/children/:id
// @access  Private (Parent only)
const deleteChild = async (req, res) => {
  try {
    const child = await Child.findOne({
      _id: req.params.id,
      parentId: req.user._id,
      isActive: true,
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: 'Child not found',
      });
    }

    child.isActive = false;
    await child.save();

    res.status(200).json({
      success: true,
      message: 'Child deleted successfully',
    });
  } catch (error) {
    console.error('Delete child error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get vaccination schedule for a child
// @route   GET /api/children/:id/vaccination-schedule
// @access  Private (Parent only)
const getVaccinationSchedule = async (req, res) => {
  try {
    const child = await Child.findOne({
      _id: req.params.id,
      parentId: req.user._id,
      isActive: true,
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: 'Child not found',
      });
    }

    // Get vaccination schedule based on child's DOB
    const schedule = getChildVaccineSchedule(child.dateOfBirth);

    res.status(200).json({
      success: true,
      data: {
        child: {
          id: child._id,
          name: child.fullName,
          dateOfBirth: child.dateOfBirth,
          ageInMonths: child.ageInMonths,
        },
        schedule,
      },
    });
  } catch (error) {
    console.error('Get vaccination schedule error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

module.exports = {
  addChild,
  getChildren,
  getChildById,
  updateChild,
  deleteChild,
  getVaccinationSchedule,
};