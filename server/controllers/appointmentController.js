const Appointment = require('../models/Appointment');
const Child = require('../models/Child');
const Hospital = require('../models/Hospital');
const Parent = require('../models/Parent');
const { v4: uuidv4 } = require('uuid');
const { sendAppointmentConfirmation, sendAppointmentStatusUpdate } = require('../utils/emailService');

// @desc    Book an appointment
// @route   POST /api/appointments
// @access  Private (Parent only)
const bookAppointment = async (req, res) => {
  try {
    const {
      childId,
      hospitalId,
      vaccineId,
      vaccineName,
      appointmentDate,
      appointmentTime,
      notes,
    } = req.body;

    // Validate required fields
    if (!childId || !hospitalId || !vaccineId || !vaccineName || !appointmentDate || !appointmentTime) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields',
      });
    }

    // Verify child belongs to parent
    const child = await Child.findOne({
      _id: childId,
      parentId: req.user._id,
      isActive: true,
    });

    if (!child) {
      return res.status(404).json({
        success: false,
        message: 'Child not found',
      });
    }

    // Verify hospital exists
    const hospital = await Hospital.findById(hospitalId);
    if (!hospital) {
      return res.status(404).json({
        success: false,
        message: 'Hospital not found',
      });
    }

    // Check hospital capacity for the date (max 20 appointments per day)
    const appointmentDateObj = new Date(appointmentDate);
    const startOfDay = new Date(appointmentDateObj.setHours(0, 0, 0, 0));
    const endOfDay = new Date(appointmentDateObj.setHours(23, 59, 59, 999));

    const appointmentsCount = await Appointment.countDocuments({
      hospitalId,
      appointmentDate: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
      status: { $in: ['Pending', 'Confirmed'] },
    });

    if (appointmentsCount >= 20) {
      return res.status(400).json({
        success: false,
        message: 'Hospital has reached maximum capacity for this date. Please choose another date.',
      });
    }

    // Create new appointment
    const appointment = await Appointment.create({
      appointmentId: `APPT-${Date.now()}`,
      childId,
      parentId: req.user._id,
      hospitalId,
      vaccineId,
      vaccineName,
      appointmentDate,
      appointmentTime,
      status: 'Pending', // Changed from 'Scheduled' to 'Pending' to match the enum values in the model
      notes: notes || '',
    });

    // Send email notification
    try {
      const child = await Child.findById(childId);
      const hospital = await Hospital.findById(hospitalId);
      const parent = await Parent.findById(req.user._id);
      
      if (parent && parent.email) {
        await sendAppointmentConfirmation(
          appointment, 
          parent.email, 
          `${child.firstName} ${child.lastName}`,
          hospital.name
        );
      }
    } catch (error) {
      console.error('Error in email notification:', error);
      // Don't fail the appointment creation if email fails
    }

    // Populate appointment details
    await appointment.populate('childId', 'firstName lastName dateOfBirth');
    await appointment.populate('hospitalId', 'name address phone');

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      data: appointment,
    });
  } catch (error) {
    console.error('Book appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get all appointments for a parent
// @route   GET /api/appointments/parent
// @access  Private (Parent only)
const getParentAppointments = async (req, res) => {
  try {
    const { status, childId } = req.query;
    
    const filter = { parentId: req.user._id };
    if (status) filter.status = status;
    if (childId) filter.childId = childId;

    const appointments = await Appointment.find(filter)
      .populate('childId', 'firstName lastName dateOfBirth childId')
      .populate('hospitalId', 'name address phone email')
      .sort({ appointmentDate: -1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    console.error('Get parent appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get all appointments for a hospital
// @route   GET /api/appointments/hospital
// @access  Private (Hospital only)
const getHospitalAppointments = async (req, res) => {
  try {
    const { status, date } = req.query;
    
    const filter = { hospitalId: req.user._id };
    if (status) filter.status = status;
    
    if (date) {
      const appointmentDate = new Date(date);
      const startOfDay = new Date(appointmentDate.setHours(0, 0, 0, 0));
      const endOfDay = new Date(appointmentDate.setHours(23, 59, 59, 999));
      filter.appointmentDate = { $gte: startOfDay, $lte: endOfDay };
    }

    const appointments = await Appointment.find(filter)
      .populate('childId', 'firstName lastName dateOfBirth childId gender bloodGroup')
      .populate('parentId', 'name phone email')
      .sort({ appointmentDate: 1, appointmentTime: 1 });

    res.status(200).json({
      success: true,
      count: appointments.length,
      data: appointments,
    });
  } catch (error) {
    console.error('Get hospital appointments error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get single appointment
// @route   GET /api/appointments/:id
// @access  Private
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id)
      .populate('childId', 'firstName lastName dateOfBirth childId gender bloodGroup allergies medicalConditions')
      .populate('parentId', 'name phone email address')
      .populate('hospitalId', 'name address phone email');

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Check authorization
    if (
      appointment.parentId._id.toString() !== req.user._id.toString() &&
      appointment.hospitalId._id.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({
        success: false,
        message: 'Not authorized to view this appointment',
      });
    }

    res.status(200).json({
      success: true,
      data: appointment,
    });
  } catch (error) {
    console.error('Get appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Update appointment status (Hospital only)
// @route   PUT /api/appointments/:id/status
// @access  Private (Hospital only)
const updateAppointmentStatus = async (req, res) => {
  try {
    const { status, notes, completedDate, rescheduledReason } = req.body;

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      hospitalId: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    const oldStatus = appointment.status;

    // Update status
    if (status) {
      appointment.status = status;
    }

    if (notes) {
      appointment.notes = notes;
    }

    if (status === 'Completed' && completedDate) {
      appointment.completedDate = completedDate;
    }

    if (status === 'Rescheduled') {
      appointment.rescheduledFrom = appointment.appointmentDate;
      if (rescheduledReason) {
        appointment.rescheduledReason = rescheduledReason;
      }
    }

    await appointment.save();

    // Send status update email if status changed
    if (oldStatus !== status && ['Confirmed', 'Cancelled', 'Completed', 'Rescheduled'].includes(status)) {
      try {
        const child = await Child.findById(appointment.childId);
        const hospital = await Hospital.findById(appointment.hospitalId);
        const parent = await Parent.findById(appointment.parentId);
        
        if (parent && parent.email) {
          await sendAppointmentStatusUpdate(
            appointment,
            parent.email,
            `${child.firstName} ${child.lastName}`,
            hospital.name
          );
        }
      } catch (error) {
        console.error('Error in status update email:', error);
        // Don't fail the status update if email fails
      }
    }

    await appointment.populate('childId', 'firstName lastName');
    await appointment.populate('parentId', 'name phone');

    res.status(200).json({
      success: true,
      message: 'Appointment status updated successfully',
      data: appointment,
    });
  } catch (error) {
    console.error('Update appointment status error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Reschedule appointment (Parent only)
// @route   PUT /api/appointments/:id/reschedule
// @access  Private (Parent only)
const rescheduleAppointment = async (req, res) => {
  try {
    const { appointmentDate, appointmentTime, rescheduledReason } = req.body;

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      parentId: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    // Check hospital capacity for new date
    const appointmentDateObj = new Date(appointmentDate);
    const startOfDay = new Date(appointmentDateObj.setHours(0, 0, 0, 0));
    const endOfDay = new Date(appointmentDateObj.setHours(23, 59, 59, 999));

    const appointmentsCount = await Appointment.countDocuments({
      hospitalId: appointment.hospitalId,
      appointmentDate: {
        $gte: startOfDay,
        $lte: endOfDay,
      },
      status: { $in: ['Pending', 'Confirmed'] },
      _id: { $ne: appointment._id }, // Exclude current appointment
    });

    if (appointmentsCount >= 20) {
      return res.status(400).json({
        success: false,
        message: 'Hospital has reached maximum capacity for this date. Please choose another date.',
      });
    }

    // Update appointment
    appointment.rescheduledFrom = appointment.appointmentDate;
    appointment.appointmentDate = appointmentDate;
    appointment.appointmentTime = appointmentTime;
    appointment.rescheduledReason = rescheduledReason;
    appointment.status = 'Rescheduled';

    await appointment.save();

    // Send status update email for rescheduling
    try {
      const child = await Child.findById(appointment.childId);
      const hospital = await Hospital.findById(appointment.hospitalId);
      const parent = await Parent.findById(appointment.parentId);
      
      if (parent && parent.email) {
        await sendAppointmentStatusUpdate(
          appointment,
          parent.email,
          `${child.firstName} ${child.lastName}`,
          hospital.name
        );
      }
    } catch (error) {
      console.error('Error in reschedule email notification:', error);
    }

    res.status(200).json({
      success: true,
      message: 'Appointment rescheduled successfully',
      data: appointment,
    });
  } catch (error) {
    console.error('Reschedule appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Cancel appointment
// @route   PUT /api/appointments/:id/cancel
// @access  Private (Parent only)
const cancelAppointment = async (req, res) => {
  try {
    const { cancellationReason } = req.body;

    const appointment = await Appointment.findOne({
      _id: req.params.id,
      parentId: req.user._id,
    });

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: 'Appointment not found',
      });
    }

    appointment.status = 'Cancelled';
    appointment.cancellationReason = cancellationReason;

    await appointment.save();

    res.status(200).json({
      success: true,
      message: 'Appointment cancelled successfully',
      data: appointment,
    });
  } catch (error) {
    console.error('Cancel appointment error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get available hospitals
// @route   GET /api/appointments/hospitals
// @access  Private (Parent only)
const getAvailableHospitals = async (req, res) => {
  try {
    // Get all hospitals first to debug
    const allHospitals = await Hospital.find({}).lean();
    console.log(`Total hospitals in database: ${allHospitals.length}`);
    if (allHospitals.length > 0) {
      console.log('Sample hospital:', JSON.stringify(allHospitals[0], null, 2));
    }
    
    const hospitals = await Hospital.find({
      isActive: true,
      // Removed isVerified: true to show all active hospitals
    }).select('name address phone email facilities operatingHours location');
    
    console.log(`Filtered hospitals: ${hospitals.length}`);
    console.log('Available hospitals:', hospitals.map(h => h.name));

    res.status(200).json({
      success: true,
      count: hospitals.length,
      data: hospitals,
    });
  } catch (error) {
    console.error('Get available hospitals error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

// @desc    Get appointment statistics for hospital
// @route   GET /api/appointments/hospital/stats
// @access  Private (Hospital only)
const getHospitalStats = async (req, res) => {
  try {
    const today = new Date();
    const startOfToday = new Date(today.setHours(0, 0, 0, 0));
    const endOfToday = new Date(today.setHours(23, 59, 59, 999));

    const stats = {
      today: await Appointment.countDocuments({
        hospitalId: req.user._id,
        appointmentDate: { $gte: startOfToday, $lte: endOfToday },
      }),
      pending: await Appointment.countDocuments({
        hospitalId: req.user._id,
        status: 'Pending',
      }),
      confirmed: await Appointment.countDocuments({
        hospitalId: req.user._id,
        status: 'Confirmed',
      }),
      completed: await Appointment.countDocuments({
        hospitalId: req.user._id,
        status: 'Completed',
      }),
      total: await Appointment.countDocuments({
        hospitalId: req.user._id,
      }),
    };

    res.status(200).json({
      success: true,
      data: stats,
    });
  } catch (error) {
    console.error('Get hospital stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

module.exports = {
  bookAppointment,
  getParentAppointments,
  getHospitalAppointments,
  getAppointmentById,
  updateAppointmentStatus,
  rescheduleAppointment,
  cancelAppointment,
  getAvailableHospitals,
  getHospitalStats,
};