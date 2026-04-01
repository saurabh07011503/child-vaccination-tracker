const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

const childSchema = new mongoose.Schema({
  childId: {
    type: String,
    unique: true,
    default: () => `CHILD-${uuidv4().slice(0, 8).toUpperCase()}`,
    required: true,
  },
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Parent',
    required: [true, 'Parent ID is required'],
  },
  // Mandatory fields
  firstName: {
    type: String,
    required: [true, 'First name is required'],
    trim: true,
  },
  lastName: {
    type: String,
    required: [true, 'Last name is required'],
    trim: true,
  },
  dateOfBirth: {
    type: Date,
    required: [true, 'Date of birth is required'],
    validate: {
      validator: function(value) {
        return value <= new Date();
      },
      message: 'Date of birth cannot be in the future',
    },
  },
  gender: {
    type: String,
    required: [true, 'Gender is required'],
    enum: ['Male', 'Female', 'Other'],
  },
  bloodGroup: {
    type: String,
    enum: ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'],
    default: 'Unknown',
  },
  birthWeight: {
    type: Number, // in kg
    required: [true, 'Birth weight is required'],
  },
  birthHeight: {
    type: Number, // in cm
    required: [true, 'Birth height is required'],
  },
  // Optional fields
  profileImage: {
    type: String,
    default: null,
  },
  allergies: [{
    type: String,
    trim: true,
  }],
  medicalConditions: [{
    type: String,
    trim: true,
  }],
  notes: {
    type: String,
    trim: true,
  },
  isActive: {
    type: Boolean,
    default: true,
  },
}, {
  timestamps: true,
});

// Virtual for full name
childSchema.virtual('fullName').get(function() {
  return `${this.firstName} ${this.lastName}`;
});

// Virtual for age calculation
childSchema.virtual('ageInMonths').get(function() {
  const today = new Date();
  const birthDate = new Date(this.dateOfBirth);
  const months = (today.getFullYear() - birthDate.getFullYear()) * 12 +
                 (today.getMonth() - birthDate.getMonth());
  return months;
});

// Index for faster queries
childSchema.index({ parentId: 1, isActive: 1 });
childSchema.index({ childId: 1 });

const Child = mongoose.model('Child', childSchema);

module.exports = Child;