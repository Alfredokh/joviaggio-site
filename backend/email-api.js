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
// Firebase client SDK fallback (uses same config as frontend for read-only access)
const { initializeApp: initClientApp } = require('firebase/app');
const { getFirestore: getClientFirestore, doc: clientDoc, getDoc: clientGetDoc, getDocs: clientGetDocs, collection: clientCollection } = require('firebase/firestore');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const admin = require('firebase-admin');

// Client SDK config (public, same as frontend)
const firebaseClientConfig = {
  apiKey: "AIzaSyBLSyIApRVk6RN-wsdtVL36oFFzso2bPmA",
  authDomain: "carrental-55b9c.firebaseapp.com",
  databaseURL: "https://carrental-55b9c-default-rtdb.firebaseio.com",
  projectId: "carrental-55b9c",
  storageBucket: "carrental-55b9c.firebasestorage.app",
  messagingSenderId: "1051545565327",
  appId: "1:1051545565327:web:fed7ce91e43ea347abd8fa",
  measurementId: "G-X2094KLM8R"
};

let clientDb = null;
function getClientDb() {
  if (clientDb) return clientDb;
  const clientApp = initClientApp(firebaseClientConfig);
  clientDb = getClientFirestore(clientApp);
  return clientDb;
}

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

// NOTE: Make sure to point to the correct database if you have multiple
// You might need to specify the databaseId if it's not the default one
const db = admin.firestore();
// If you are using a named database (like 'carRental' mentioned in the issue)
// You might need to initialize it differently if it's not the default database.
// However, typically in Firebase console, if it says "carRental", it might be the project ID or just a conceptual name.
// If "carRental" is actually a non-default database ID, we would need:
// const db = admin.firestore().database('carRental'); 
// But let's stick to default for now unless we are sure.

// Fetch Gmail password from Firestore
async function getGmailPassword() {
  try {
    console.log("🔍 Attempting to fetch Gmail password from Firestore...");
    
    // Check specific document API/gmailPass
    // Note: Collection names and Document IDs are case-sensitive!
    // Trying all possible casing variations
    
    const variations = [
      { collection: 'API', doc: 'gmailPass' },
      { collection: 'API', doc: 'GmailPass' }, // Try Capitalized
      { collection: 'api', doc: 'gmailPass' }, // Try lowercase collection
      { collection: 'api', doc: 'GmailPass' }
    ];

    for (const v of variations) {
       console.log(`🔍 Checking ${v.collection}/${v.doc}...`);
       const docRef = db.collection(v.collection).doc(v.doc);
       const doc = await docRef.get();
       
       if (doc.exists) {
         console.log(`✅ Document '${v.collection}/${v.doc}' found`);
         const data = doc.data();
         console.log(`📄 Document data:`, JSON.stringify(data));
         
         if (data && data.Pass) {
           console.log("✅ Password found in 'Pass' field");
           return data.Pass;
         } else if (data && data.pass) {
            console.log("✅ Password found in 'pass' field");
            return data.pass;
         } else {
           console.log("⚠️ Document found but 'Pass' field is missing or empty");
         }
       }
    }
    
    // Fallback: List all documents in API collection to see what's there
    console.log("🔍 listing all documents in 'API' collection for debugging...");
    const apiCollection = await db.collection('API').get();
    if (apiCollection.empty) {
        console.log("⚠️ 'API' collection is empty or does not exist");
    } else {
        apiCollection.forEach(doc => {
            console.log(`📄 Found doc: ${doc.id} => ${JSON.stringify(doc.data())}`);
            if (doc.data().Pass) {
                console.log(`✅ Found Pass in ${doc.id}, returning it...`);
                // If we found it here but missed it above, return it anyway
                return doc.data().Pass;
            }
        });
        
        // Return if loop found it (the return inside forEach doesn't return from function)
        for (const doc of apiCollection.docs) {
             if (doc.data().Pass) return doc.data().Pass;
        }
    }
    
    console.error("❌ Failed to find Gmail password in Firestore");
    // Try client SDK fallback (uses same rules as frontend)
    return await getGmailPasswordClient();
  } catch (error) {
    console.error('Error fetching Gmail password from Firestore:', error);
    // If admin SDK fails entirely, attempt client SDK fallback
    try {
      return await getGmailPasswordClient();
    } catch (fallbackError) {
      console.error('Client SDK fallback also failed:', fallbackError);
      return null;
    }
  }
}

// Fallback using Firebase client SDK (read-only; relies on Firestore rules allowing reads)
async function getGmailPasswordClient() {
  console.log("🔍 Fallback: fetching Gmail password via Firebase client SDK...");
  const cdb = getClientDb();
  const primaryDoc = await clientGetDoc(clientDoc(cdb, 'API', 'gmailPass'));
  if (primaryDoc.exists()) {
    const data = primaryDoc.data();
    if (data && data.Pass) {
      console.log("✅ Client SDK: found Pass in API/gmailPass");
      return data.Pass;
    }
  }

  // Try all documents in API collection
  const snapshot = await clientGetDocs(clientCollection(cdb, 'API'));
  for (const d of snapshot.docs) {
    const data = d.data();
    if (data && data.Pass) {
      console.log(`✅ Client SDK: found Pass in API/${d.id}`);
      return data.Pass;
    }
  }

  console.warn("⚠️ Client SDK fallback did not find Pass field");
  return null;
}

// Email configuration - Dynamic function instead of static object
async function createTransporter() {
  // Fetch Gmail password from Firestore
  // Note: We are using "App Password" here, but the field name in Firestore is "Pass"
  
  // 1. Try environment variable first
  let pass = process.env.GMAIL_APP_PASSWORD;
  
  // 2. If it's a string wrapped in quotes (e.g. "'pass'"), remove them
  if (pass && (pass.startsWith("'") && pass.endsWith("'") || pass.startsWith('"') && pass.endsWith('"'))) {
    pass = pass.slice(1, -1);
  }

  // 3. Remove spaces if user copied it with spaces
  if (pass) {
    pass = pass.replace(/\s+/g, '');
  }
  
  if (!pass) {
    pass = await getGmailPassword();
  }
  
  // Hardcoded Fallback for testing ONLY if Firestore fails in local dev
  // This is a temporary measure to verify email sending works if we had the password
  // In production, this should NOT be used.
  // if (!pass) {
  //   console.log("⚠️ Using hardcoded fallback password for testing...");
  //   pass = "your-app-password-here"; 
  // }
  
  if (!pass) {
    throw new Error('Gmail App Password not found in environment or Firestore');
  }

  // console.log(`📧 Using App Password (length: ${pass.length})`);

  return nodemailer.createTransport({
    host: 'smtp.gmail.com',
    port: 587,
    secure: false, // TLS
    auth: {
      user: 'joviaggio@gmail.com', // User for authentication
      pass: pass, // App Password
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