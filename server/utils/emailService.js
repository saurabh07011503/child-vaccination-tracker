const nodemailer = require('nodemailer');

// Create a transporter object using SMTP
const transporter = nodemailer.createTransport({
  service: 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
});

// Function to send appointment confirmation email
exports.sendAppointmentConfirmation = async (appointment, parentEmail, childName, hospitalName) => {
  try {
    const mailOptions = {
      from: `"Vaccine Tracker" <${process.env.EMAIL_USER}>`,
      to: parentEmail,
      subject: 'Vaccination Appointment Confirmation',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Vaccination Appointment Confirmed!</h2>
          <p>Hello,</p>
          <p>Your vaccination appointment has been successfully booked. Here are the details:</p>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Child's Name:</strong> ${childName}</p>
            <p><strong>Vaccine:</strong> ${appointment.vaccineName}</p>
            <p><strong>Date:</strong> ${new Date(appointment.appointmentDate).toDateString()}</p>
            <p><strong>Time:</strong> ${appointment.appointmentTime}</p>
            <p><strong>Hospital:</strong> ${hospitalName}</p>
            <p><strong>Appointment ID:</strong> ${appointment.appointmentId}</p>
          </div>
          
          <p>Please arrive 15 minutes before your scheduled time and bring your child's vaccination card.</p>
          
          <p>If you need to reschedule or cancel, please do so at least 24 hours in advance.</p>
          
          <p>Best regards,<br>Vaccine Tracker Team</p>
          
          <div style="margin-top: 20px; font-size: 12px; color: #6b7280;">
            <p>This is an automated message. Please do not reply to this email.</p>
          </div>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Appointment confirmation email sent to:', parentEmail);
  } catch (error) {
    console.error('❌ Error sending confirmation email:', error);
    // Don't throw error to prevent affecting the main appointment booking flow
  }
};

// Function to send appointment status update
exports.sendAppointmentStatusUpdate = async (appointment, parentEmail, childName, hospitalName) => {
  try {
    const mailOptions = {
      from: `"Vaccine Tracker" <${process.env.EMAIL_USER}>`,
      to: parentEmail,
      subject: `Appointment ${appointment.status} - ${appointment.vaccineName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #2563eb;">Appointment ${appointment.status}</h2>
          <p>Hello,</p>
          <p>Your vaccination appointment status has been updated to <strong>${appointment.status}</strong>.</p>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Child's Name:</strong> ${childName}</p>
            <p><strong>Vaccine:</strong> ${appointment.vaccineName}</p>
            <p><strong>Date:</strong> ${new Date(appointment.appointmentDate).toDateString()}</p>
            <p><strong>Time:</strong> ${appointment.appointmentTime}</p>
            <p><strong>Hospital:</strong> ${hospitalName}</p>
            <p><strong>Status:</strong> ${appointment.status}</p>
          </div>
          
          <p>${getStatusMessage(appointment.status)}</p>
          
          <p>Best regards,<br>Vaccine Tracker Team</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('Appointment status update email sent');
  } catch (error) {
    console.error('Error sending status update email:', error);
  }
};

function getStatusMessage(status) {
  switch (status) {
    case 'Confirmed':
      return 'Your appointment has been confirmed. We look forward to seeing you!';
    case 'Cancelled':
      return 'Your appointment has been cancelled. If this was a mistake, please contact the hospital directly.';
    case 'Completed':
      return 'Thank you for visiting us! The vaccination has been recorded in your child\'s records.';
    case 'Rescheduled':
      return 'Your appointment has been rescheduled. Please check the new date and time above.';
    default:
      return 'Your appointment status has been updated.';
  }
}

// Function to send 24h appointment reminder
exports.sendAppointmentReminder = async (appointment, parentEmail, childName, hospitalName) => {
  try {
    const mailOptions = {
      from: `"Vaccine Tracker" <${process.env.EMAIL_USER}>`,
      to: parentEmail,
      subject: `Reminder: Vaccination Appointment Tomorrow - ${appointment.vaccineName}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #f59e0b;">Appointment Reminder</h2>
          <p>Hello,</p>
          <p>This is a reminder that your child has a vaccination appointment scheduled for <strong>tomorrow</strong>.</p>
          
          <div style="background-color: #f3f4f6; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Child's Name:</strong> ${childName}</p>
            <p><strong>Vaccine:</strong> ${appointment.vaccineName}</p>
            <p><strong>Date:</strong> ${new Date(appointment.appointmentDate).toDateString()}</p>
            <p><strong>Time:</strong> ${appointment.appointmentTime}</p>
            <p><strong>Hospital:</strong> ${hospitalName}</p>
          </div>
          
          <p>Please arrive 15 minutes before your scheduled time and bring your child's vaccination card.</p>
          
          <p>If you cannot make it, please reschedule or cancel via the app as soon as possible.</p>
          
          <p>Best regards,<br>Vaccine Tracker Team</p>
        </div>
      `
    };

    await transporter.sendMail(mailOptions);
    console.log('✅ Appointment reminder email sent to:', parentEmail);
  } catch (error) {
    console.error('❌ Error sending reminder email:', error);
  }
};
