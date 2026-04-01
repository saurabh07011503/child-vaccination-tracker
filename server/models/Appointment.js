const mongoose = require('mongoose');

const appointmentSchema = new mongoose.Schema({
  appointmentId: {
    type: String,
    unique: true,
    required: true,
  },
  childId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Child',
    required: [true, 'Child ID is required'],
  },
  parentId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Parent',
    required: [true, 'Parent ID is required'],
  },
  hospitalId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Hospital',
    required: [true, 'Hospital ID is required'],
  },
  vaccineId: {
    type: String,
    required: [true, 'Vaccine ID is required'],
  },
  vaccineName: {
    type: String,
    required: [true, 'Vaccine name is required'],
  },
  appointmentDate: {
    type: Date,
    required: [true, 'Appointment date is required'],
  },
  appointmentTime: {
    type: String,
    required: [true, 'Appointment time is required'],
  },
  status: {
    type: String,
    enum: ['Pending', 'Confirmed', 'Completed', 'Rescheduled', 'Cancelled'],
    default: 'Pending',
  },
  notes: {
    type: String,
    trim: true,
  },
  cancellationReason: {
    type: String,
    trim: true,
  },
  completedDate: {
    type: Date,
  },
  rescheduledFrom: {
    type: Date,
  },
  rescheduledReason: {
    type: String,
  },
  reminderSent: {
    type: Boolean,
    default: false,
  },
}, {
  timestamps: true,
});

// Index for queries
appointmentSchema.index({ hospitalId: 1, appointmentDate: 1 });
appointmentSchema.index({ childId: 1, status: 1 });
appointmentSchema.index({ parentId: 1 });

const Appointment = mongoose.model('Appointment', appointmentSchema);

module.exports = Appointment;