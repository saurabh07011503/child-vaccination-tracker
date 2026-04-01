require('dotenv').config();
const nodemailer = require('nodemailer');

async function testEmail() {
  console.log('Testing with USER:', process.env.EMAIL_USER);
  console.log('Testing with PASS:', process.env.EMAIL_PASS ? '***' + process.env.EMAIL_PASS.slice(-4) : 'MISSING');
  
  const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  try {
    await transporter.verify();
    console.log('✅ SMTP Connection successful!');
    
    // Try sending a test email to the sender's own address
    const info = await transporter.sendMail({
      from: process.env.EMAIL_USER,
      to: process.env.EMAIL_USER,
      subject: 'Test Email from Vaccine Tracker',
      text: 'If you receive this, email configuration is working correctly.'
    });
    console.log('✅ Test email sent! Message ID:', info.messageId);
    
  } catch (error) {
    console.error('❌ SMTP Connection failed:', error.message);
    if (error.response) console.error('Response:', error.response);
  }
}

testEmail();
