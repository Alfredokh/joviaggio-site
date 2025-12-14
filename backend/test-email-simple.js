/**
 * Simple Email Test Script
 * Matches your working Python code exactly
 * 
 * Usage:
 * 1. cd backend
 * 2. npm install nodemailer
 * 3. GMAIL_APP_PASSWORD=your_password node test-email-simple.js your-email@example.com
 */

const nodemailer = require('nodemailer');

// Get password and recipient from command line
const GMAIL_APP_PASSWORD = process.env.GMAIL_APP_PASSWORD;
const RECIPIENT = process.argv[2] || 'test@example.com';

console.log('📧 Jo Viaggio Email Test\n');
console.log('Configuration:');
console.log('  SMTP Server: smtp.gmail.com');
console.log('  Port: 587');
console.log('  Login User: joviaggio@gmail.com');
console.log('  FROM Address: sales@joviaggio.com');
console.log('  Recipient:', RECIPIENT);
console.log('  Password:', GMAIL_APP_PASSWORD ? `Set (${GMAIL_APP_PASSWORD.length} chars)` : 'NOT SET');
console.log('\n');

if (!GMAIL_APP_PASSWORD) {
  console.error('❌ ERROR: GMAIL_APP_PASSWORD not set!');
  console.error('');
  console.error('Usage:');
  console.error('  GMAIL_APP_PASSWORD=your_password node test-email-simple.js recipient@example.com');
  console.error('');
  process.exit(1);
}

async function sendTestEmail() {
  try {
    console.log('🔧 Creating email transporter...');
    
    // Create transporter - exactly like Python code
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // STARTTLS
      auth: {
        user: 'joviaggio@gmail.com', // LOGIN user
        pass: GMAIL_APP_PASSWORD,     // App password
      },
      debug: true,  // Show SMTP debug logs
      logger: true, // Enable logger
    });

    console.log('✅ Transporter created\n');
    console.log('📮 Sending test email...\n');

    // Send email - FROM sales@joviaggio.com
    const info = await transporter.sendMail({
      from: '"Jo Viaggio" <sales@joviaggio.com>', // FROM address
      to: RECIPIENT,
      subject: 'Test Email from Jo Viaggio',
      text: 'Your booking is confirmed! This is a test email.',
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0;">Jo Viaggio</h1>
            <p style="color: white; margin: 10px 0 0 0;">Transportation Services</p>
          </div>
          <div style="padding: 30px; background: #f9f9f9;">
            <h2 style="color: #333;">Test Email</h2>
            <p style="color: #666; line-height: 1.6;">
              Your booking is confirmed! This is a test email to verify the email system is working correctly.
            </p>
            <div style="margin-top: 30px; padding: 20px; background: white; border-left: 4px solid #FF6B35;">
              <p style="margin: 0; color: #666;"><strong>Sent at:</strong> ${new Date().toLocaleString()}</p>
              <p style="margin: 10px 0 0 0; color: #666;"><strong>Message ID:</strong> Will be shown after sending</p>
            </div>
          </div>
          <div style="padding: 20px; text-align: center; background: #333; color: white;">
            <p style="margin: 0; font-size: 12px;">© ${new Date().getFullYear()} Jo Viaggio. All rights reserved.</p>
          </div>
        </div>
      `,
    });

    console.log('\n✅ SUCCESS! Email sent!\n');
    console.log('Details:');
    console.log('  Message ID:', info.messageId);
    console.log('  Response:', info.response);
    console.log('  Accepted:', info.accepted);
    console.log('  Rejected:', info.rejected);
    console.log('\n📬 Check your inbox at:', RECIPIENT);
    console.log('   (Check spam folder if not in inbox)\n');

  } catch (error) {
    console.error('\n❌ ERROR sending email:\n');
    console.error('Error Message:', error.message);
    console.error('Error Code:', error.code);
    console.error('Command:', error.command);
    console.error('\nFull Error:', error);
    console.error('\n');
    
    if (error.code === 'EAUTH') {
      console.error('🔐 Authentication Failed!');
      console.error('   - Check that GMAIL_APP_PASSWORD is correct');
      console.error('   - Verify it\'s the same password that works in Python');
      console.error('   - Password should be 16 characters (no spaces)');
    } else if (error.code === 'ECONNECTION') {
      console.error('🌐 Connection Failed!');
      console.error('   - Check internet connection');
      console.error('   - Verify smtp.gmail.com is accessible');
      console.error('   - Check firewall settings');
    }
    
    process.exit(1);
  }
}

// Run the test
sendTestEmail();
