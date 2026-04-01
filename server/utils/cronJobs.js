const cron = require('node-cron');
const Appointment = require('../models/Appointment');
const Child = require('../models/Child');
const Hospital = require('../models/Hospital');
const Parent = require('../models/Parent');
const { sendAppointmentReminder } = require('./emailService');

const processDailyReminders = async () => {
  console.log('Running daily 24h appointment reminder check...');
  try {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    // Start and end of tomorrow
    const startOfTomorrow = new Date(tomorrow.setHours(0, 0, 0, 0));
    const endOfTomorrow = new Date(tomorrow.setHours(23, 59, 59, 999));

    // Find appointments for tomorrow that are Pending/Confirmed
    // and haven't had a reminder sent yet
    const upcomingAppointments = await Appointment.find({
      appointmentDate: {
        $gte: startOfTomorrow,
        $lte: endOfTomorrow
      },
      status: { $in: ['Pending', 'Confirmed'] },
      reminderSent: { $ne: true }
    });

    console.log(`Found ${upcomingAppointments.length} appointments for tomorrow needing reminders.`);

    let sentCount = 0;
    for (const apt of upcomingAppointments) {
      try {
        const child = await Child.findById(apt.childId);
        const hospital = await Hospital.findById(apt.hospitalId);
        const parent = await Parent.findById(apt.parentId);

        if (parent && parent.email) {
          await sendAppointmentReminder(
            apt,
            parent.email,
            `${child.firstName} ${child.lastName}`,
            hospital.name
          );

          // Mark as sent so we don't send it again if server restarts
          apt.reminderSent = true;
          await apt.save();
          sentCount++;
        }
      } catch (err) {
        console.error(`Error processing reminder for appointment ${apt._id}:`, err);
      }
    }

    console.log(`Successfully sent ${sentCount} reminders.`);
  } catch (error) {
    console.error('Error running appointment reminder cron job:', error);
  }
};

const startCronJobs = () => {
  // Run everyday at 8:00 AM IST
  cron.schedule('0 8 * * *', processDailyReminders, {
    scheduled: true,
    timezone: 'Asia/Kolkata'
  });

  // Also run immediately on startup in case the server was down at 8:00 AM
  // The reminderSent flag ensures we don't send duplicate emails.
  setTimeout(() => {
    console.log('Checking for any missed daily reminders on startup...');
    processDailyReminders();
  }, 5000); // 5 sec delay to make sure DB connection is completely established

  console.log('⏳ Cron jobs initialized (Asia/Kolkata)');
};

module.exports = startCronJobs;
