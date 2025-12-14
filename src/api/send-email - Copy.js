/**
 * Email API Endpoint for Jo Viaggio
 * 
 * This matches the working Python code structure:
 * - Login with: joviaggio@gmail.com
 * - Send FROM: sales@joviaggio.com
 * - Uses Gmail App Password from environment variable
 */

const nodemailer = require('nodemailer');

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request (CORS preflight)
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ 
      success: false,
      error: 'Method not allowed. Use POST.' 
    });
  }

  try {
    const { to, subject, html } = req.body;

    console.log('📧 Email API called:', { to, subject: subject?.substring(0, 50) });

    // Validate input
    if (!to || !subject || !html) {
      console.error('❌ Missing required fields');
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject, html',
      });
    }

    // Get Gmail app password from environment
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
    
    if (!gmailAppPassword) {
      console.error('❌ GMAIL_APP_PASSWORD not set in environment');
      return res.status(500).json({
        success: false,
        error: 'Email service not configured. Missing GMAIL_APP_PASSWORD.',
      });
    }

    console.log('🔐 Gmail app password found:', gmailAppPassword ? `${gmailAppPassword.length} chars` : 'MISSING');

    // Create transporter - LOGIN with joviaggio@gmail.com
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // Use STARTTLS
      auth: {
        user: 'joviaggio@gmail.com', // LOGIN user
        pass: gmailAppPassword,       // App password
      },
      debug: true, // Enable debug logs
      logger: true, // Enable logger
    });

    console.log('📮 Attempting to send email...');

    // Send email - FROM sales@joviaggio.com
    const info = await transporter.sendMail({
      from: '"Jo Viaggio" <sales@joviaggio.com>', // FROM address
      to,
      subject,
      html,
    });

    console.log('✅ Email sent successfully:', info.messageId);

    return res.status(200).json({
      success: true,
      messageId: info.messageId,
      message: 'Email sent successfully',
    });

  } catch (error) {
    console.error('❌ Error sending email:', error);
    console.error('Error details:', {
      message: error.message,
      code: error.code,
      command: error.command,
    });

    return res.status(500).json({
      success: false,
      error: error.message,
      code: error.code,
      details: 'Check server logs for more information',
    });
  }
}
