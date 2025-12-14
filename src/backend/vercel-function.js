/**
 * Vercel Serverless Function for Email Sending
 * 
 * DEPLOYMENT:
 * 1. Create a /api folder in your project root
 * 2. Copy this file to /api/send-email.js
 * 3. Deploy to Vercel
 * 4. Set environment variable GMAIL_APP_PASSWORD in Vercel dashboard
 * 
 * The endpoint will be available at: https://your-domain.vercel.app/api/send-email
 * 
 * IMPORTANT: Login uses joviaggio@gmail.com but sends FROM sales@joviaggio.com
 */

const nodemailer = require('nodemailer');

module.exports = async (req, res) => {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle OPTIONS request
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  // Only allow POST
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const { to, subject, html } = req.body;

    // Validate input
    if (!to || !subject || !html) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject, html',
      });
    }

    // Create transporter (login with joviaggio@gmail.com)
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false, // TLS
      auth: {
        user: 'joviaggio@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Send email (FROM sales@joviaggio.com)
    const info = await transporter.sendMail({
      from: '"Jo Viaggio" <sales@joviaggio.com>',
      to,
      subject,
      html,
    });

    console.log('✅ Email sent successfully:', info.messageId);

    return res.status(200).json({
      success: true,
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('❌ Error sending email:', error);
    return res.status(500).json({
      success: false,
      error: error.message,
    });
  }
};