/**
 * Backend Email API for Jo Viaggio
 * 
 * DEPLOYMENT INSTRUCTIONS:
 * 1. Deploy this as a serverless function (e.g., Vercel, Netlify Functions, AWS Lambda)
 * 2. Or deploy as a simple Express.js server
 * 3. Update the BACKEND_URL in /services/emailService.ts to point to your deployed endpoint
 * 
 * SETUP:
 * npm install express nodemailer cors dotenv firebase-admin
 * 
 * ENVIRONMENT VARIABLES:
 * Set these in your deployment environment:
 * - GMAIL_USER=joviaggio@gmail.com (for SMTP login)
 * - GMAIL_APP_PASSWORD=<your-gmail-app-password>
 * - FIREBASE_CONFIG=<your-firebase-config-json> (optional - for fetching password from Firestore)
 * 
 * Note: Login uses joviaggio@gmail.com but sends FROM sales@joviaggio.com
 */

const express = require('express');
const nodemailer = require('nodemailer');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const admin = require('firebase-admin');

// Initialize Firebase Admin (only once)
if (!admin.apps.length) {
  // Use environment variable for service account if available, or default to auto-discovery
  try {
    if (process.env.FIREBASE_SERVICE_ACCOUNT) {
      const serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT);
      admin.initializeApp({
        credential: admin.credential.cert(serviceAccount)
      });
    } else {
      admin.initializeApp();
    }
  } catch (error) {
    console.error('Failed to initialize Firebase Admin:', error);
  }
}

const db = admin.firestore();

// Fetch Gmail password from Firestore
async function getGmailPassword() {
  try {
    // Check specific document API/gmailPass
    const docRef = db.collection('API').doc('gmailPass');
    const doc = await docRef.get();
    
    if (doc.exists && doc.data().Pass) {
      return doc.data().Pass;
    }
    
    // Fallback query if document ID might be different
    const snapshot = await db.collection('API').where(admin.firestore.FieldPath.documentId(), '==', 'gmailPass').get();
    if (!snapshot.empty && snapshot.docs[0].data().Pass) {
      return snapshot.docs[0].data().Pass;
    }
    
    return null;
  } catch (error) {
    console.error('Error fetching Gmail password from Firestore:', error);
    return null;
  }
}

// Email configuration - Dynamic function instead of static object
async function createTransporter() {
  // Try to get password from environment first, then Firestore
  let pass = process.env.GMAIL_APP_PASSWORD;
  
  if (!pass) {
    pass = await getGmailPassword();
  }
  
  if (!pass) {
    throw new Error('Gmail password not found in environment or Firestore');
  }

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // TLS
    auth: {
      user: 'joviaggio@gmail.com',
      pass: pass,
    },
  });
}

/**
 * POST /api/send-email
 * Body: { to: string, subject: string, html: string }
 */
app.post('/api/send-email', async (req, res) => {
  try {
    const { to, subject, html } = req.body;

    // Validate input
    if (!to || !subject || !html) {
      return res.status(400).json({
        success: false,
        error: 'Missing required fields: to, subject, html',
      });
    }

    // Create transporter dynamically
    const transporter = await createTransporter();

    // Send email
    const info = await transporter.sendMail({
      from: '"Jo Viaggio" <sales@joviaggio.com>',
      to,
      subject,
      html,
    });

    console.log('✅ Email sent successfully:', info.messageId);

    res.json({
      success: true,
      messageId: info.messageId,
    });
  } catch (error) {
    console.error('❌ Error sending email:', error);
    res.status(500).json({
      success: false,
      error: error.message,
    });
  }
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'Jo Viaggio Email API' });
});

// For serverless deployment (e.g., Vercel)
module.exports = app;

// For local development
if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => {
    console.log(`🚀 Email API server running on port ${PORT}`);
  });
}