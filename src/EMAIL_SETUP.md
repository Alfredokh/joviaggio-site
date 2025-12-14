# Email Integration Setup Guide

This guide will help you set up the email functionality for Jo Viaggio transportation service.

## 📧 Overview

The application sends two types of emails after each transaction:

1. **Admin Email** → `sales@joviaggio.com` with complete service details
2. **Customer Email** → Customer's email address with booking confirmation

## 🎯 Quick Setup (3 Steps)

### Step 1: Configure Gmail App Password

1. **Enable 2-Factor Authentication on your Gmail account:**
   - Go to https://myaccount.google.com/security
   - Enable 2-Step Verification

2. **Generate App Password:**
   - Visit https://myaccount.google.com/apppasswords
   - Select "Mail" and "Other (Custom name)"
   - Name it "Jo Viaggio"
   - Click "Generate"
   - Copy the 16-character password (e.g., `abcd efgh ijkl mnop`)

3. **Store in Firebase:**
   - Open Firebase Console → Firestore Database
   - Navigate to `API` collection
   - Create/Update document with ID: `GmailPass`
   - Add field: `Pass` = `your-16-char-password` (without spaces)

### Step 2: Deploy Email Backend

Choose one of these deployment options:

#### **Option A: Vercel (Easiest - Recommended)**

```bash
# 1. Install Vercel CLI
npm install -g vercel

# 2. Create /api folder in your project root
mkdir -p api

# 3. Copy the serverless function
cp backend/vercel-function.js api/send-email.js

# 4. Deploy
vercel

# 5. Set environment variable in Vercel dashboard
# Go to your project → Settings → Environment Variables
# Add: GMAIL_PASS = your-app-password
```

Your API will be available at: `https://your-project.vercel.app/api/send-email`

#### **Option B: Railway**

```bash
# 1. Install Railway CLI
npm install -g @railway/cli

# 2. Deploy from backend folder
cd backend
railway login
railway init
railway up

# 3. Set environment variable
railway variables set GMAIL_PASS=your-gmail-app-password

# 4. Get your URL
railway domain
```

#### **Option C: Local Development**

```bash
# 1. Install dependencies
cd backend
npm install

# 2. Create .env file
echo "GMAIL_PASS=your-app-password" > .env
echo "PORT=3001" >> .env

# 3. Start server
npm start
```

Local API: `http://localhost:3001/api/send-email`

### Step 3: Configure Frontend

1. **Set environment variable** for your frontend:

   Create `.env` in project root (copy from `.env.example`):
   ```env
   VITE_EMAIL_API_URL=https://your-backend-url.com/api/send-email
   ```

   Examples:
   - Vercel: `https://joviaggio.vercel.app/api/send-email`
   - Railway: `https://joviaggio-production.up.railway.app/api/send-email`
   - Local: `http://localhost:3001/api/send-email`

2. **Rebuild and redeploy** your frontend application

## ✅ Testing

### Test Backend Directly:

```bash
curl -X POST https://your-backend-url/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your-test-email@example.com",
    "subject": "Test Email",
    "html": "<h1>Test</h1><p>This is a test email.</p>"
  }'
```

Expected response:
```json
{
  "success": true,
  "messageId": "<message-id@gmail.com>"
}
```

### Test in Application:

1. Fill out the contact form on your website
2. Submit a booking request
3. Check both admin and customer inboxes

## 📋 Email Templates

The system sends different emails based on the action:

### 1. Airport/Border Transfer Booking
- **Admin Email:** Full booking details with customer info, service type, pickup/dropoff locations, vehicle type, passengers, and calculated price
- **Customer Email:** Confirmation with booking summary and next steps (multi-language support)

### 2. Custom Plan Booking
- **Admin Email:** Custom plan details with destinations, duration, activities, and special requests
- **Customer Email:** Confirmation that request was received and pricing will be sent within 24 hours

### 3. Contact Form
- **Admin Email:** Contact inquiry with customer message
- **Customer Email:** Simple acknowledgment that message was received

All templates include:
- Jo Viaggio branding (orange-pink gradient)
- Responsive HTML design
- Professional formatting
- Contact information

## 🌍 Multi-Language Support

Customer emails are automatically sent in the user's selected language:
- English (en)
- Arabic (ar) - with RTL support
- German (de)
- Italian (it)

## 🔧 SMTP Configuration

The backend uses Gmail SMTP with these settings:
- **Server:** smtp.gmail.com
- **Port:** 587
- **Security:** TLS
- **Username:** joviaggio@gmail.com
- **Password:** Stored in Firebase (API/GmailPass/Pass)

## 🐛 Troubleshooting

### Emails not sending?

1. **Check backend logs:**
   - Vercel: `vercel logs`
   - Railway: `railway logs`
   - Local: Check console output

2. **Verify Gmail App Password:**
   - Re-generate if needed
   - Ensure it's saved correctly in Firebase
   - No spaces in the password

3. **Check environment variables:**
   - Backend: `GMAIL_PASS` is set
   - Frontend: `REACT_APP_EMAIL_API_URL` points to correct backend

4. **Test backend directly** using the curl command above

### 404 errors?

- Frontend can't find backend
- Check `VITE_EMAIL_API_URL` is set correctly in `.env` file
- Ensure backend is deployed and running
- Restart dev server after changing `.env` file

### CORS errors?

- Backend needs to allow requests from your frontend domain
- Update CORS configuration in `backend/email-api.js`

### "Less secure apps" error?

- Don't use "Less secure app access"
- Use App Password instead (see Step 1)

## 🔒 Security Best Practices

1. **Never commit passwords:**
   - Add `.env` to `.gitignore`
   - Use environment variables only

2. **Restrict CORS in production:**
   ```javascript
   // In backend/email-api.js
   app.use(cors({
     origin: 'https://your-actual-domain.com'
   }));
   ```

3. **Add rate limiting:**
   ```bash
   npm install express-rate-limit
   ```

4. **Monitor email usage:**
   - Gmail has sending limits (500/day for free accounts)
   - Consider upgrading to Google Workspace if needed

## 📁 File Structure

```
/
├── services/
│   └── emailService.ts          # Email service with templates
├── backend/
│   ├── email-api.js             # Express server for SMTP
│   ├── vercel-function.js       # Vercel serverless function
│   ├── package.json             # Backend dependencies
│   └── README.md                # Detailed deployment guide
├── components/
│   ├── BookingConfirmation.tsx  # Sends booking emails
│   ├── CustomPlanConfirmation.tsx # Sends custom plan emails
│   └── ContactUs.tsx            # Sends contact form emails
└── firebase/
    └── services.ts              # Firebase integration

```

## 📞 Support

For detailed deployment instructions, see:
- `/backend/README.md` - Complete backend deployment guide
- Vercel Documentation: https://vercel.com/docs
- Railway Documentation: https://docs.railway.app
- Nodemailer Documentation: https://nodemailer.com

## ✨ Features

✅ Dual email sending (admin + customer)
✅ Professional HTML templates
✅ Multi-language support (EN, AR, DE, IT)
✅ Firebase integration for customer data
✅ Responsive email design
✅ Automatic timestamp tracking
✅ Error handling and logging
✅ Price calculation integration
✅ Custom plan support

---

**Need help?** Check the troubleshooting section or review the backend deployment guide in `/backend/README.md`
