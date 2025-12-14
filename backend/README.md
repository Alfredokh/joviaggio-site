# Jo Viaggio Email API - Deployment Guide

This backend service handles email sending for the Jo Viaggio web application using Gmail SMTP.

## 📋 Prerequisites

- Node.js 14+ installed
- Gmail account with App Password configured
- Deployment platform account (Vercel, Heroku, Railway, etc.)

## 🔧 Gmail App Password Setup

1. Go to your Google Account settings: https://myaccount.google.com/
2. Navigate to Security → 2-Step Verification (enable if not already)
3. Scroll down to "App passwords"
4. Generate a new app password for "Mail"
5. Copy the 16-character password (this is your GMAIL_PASS)
6. Store this password in your Firebase database:
   - Collection: `API`
   - Document ID: `GmailPass`
   - Field: `Pass` = your-app-password

## 🚀 Deployment Options

### Option 1: Vercel (Recommended - Serverless)

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Create API folder structure in your project root:**
   ```
   /api
     └── send-email.js  (copy from /backend/vercel-function.js)
   ```

3. **Create vercel.json in project root:**
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "api/**/*.js",
         "use": "@vercel/node"
       }
     ],
     "env": {
       "GMAIL_PASS": "@gmail-pass"
     }
   }
   ```

4. **Deploy:**
   ```bash
   vercel
   ```

5. **Set environment variable in Vercel dashboard:**
   - Go to your project settings
   - Navigate to Environment Variables
   - Add: `GMAIL_PASS` = your-gmail-app-password

6. **Update frontend:**
   - Create `.env` file in project root:
   ```env
   VITE_EMAIL_API_URL=https://your-project.vercel.app/api/send-email
   ```
   - Restart your dev server after creating/updating `.env`

### Option 2: Railway (Easy deployment)

1. **Install Railway CLI:**
   ```bash
   npm install -g @railway/cli
   ```

2. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

3. **Initialize and deploy:**
   ```bash
   railway login
   railway init
   railway up
   ```

4. **Set environment variable:**
   ```bash
   railway variables set GMAIL_PASS=your-gmail-app-password
   ```

5. **Get your deployment URL:**
   ```bash
   railway domain
   ```

6. **Update frontend with your Railway URL**

### Option 3: Heroku

1. **Install Heroku CLI:**
   ```bash
   npm install -g heroku
   ```

2. **Create Heroku app:**
   ```bash
   cd backend
   heroku create joviaggio-email-api
   ```

3. **Set environment variable:**
   ```bash
   heroku config:set GMAIL_PASS=your-gmail-app-password
   ```

4. **Deploy:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git push heroku main
   ```

5. **Update frontend with your Heroku URL:**
   ```
   https://joviaggio-email-api.herokuapp.com/api/send-email
   ```

### Option 4: Local Development

1. **Install dependencies:**
   ```bash
   cd backend
   npm install
   ```

2. **Create .env file:**
   ```
   GMAIL_PASS=your-gmail-app-password
   PORT=3001
   ```

3. **Run server:**
   ```bash
   npm start
   ```

4. **Test the API:**
   ```bash
   curl -X POST http://localhost:3001/api/send-email \
     -H "Content-Type: application/json" \
     -d '{
       "to": "test@example.com",
       "subject": "Test Email",
       "html": "<h1>Test</h1>"
     }'
   ```

5. **For local development with frontend:**
   - Update `/services/emailService.ts`:
   ```typescript
   const BACKEND_URL = 'http://localhost:3001/api/send-email';
   ```

## 📝 Environment Variables

Set these in your deployment platform:

- `GMAIL_APP_PASSWORD`: Your Gmail App Password (optional - if set, overrides Firebase)
- `FIREBASE_SERVICE_ACCOUNT`: JSON string of your Firebase Service Account (optional - for local dev or non-Google Cloud environments)
- `PORT`: Port number (optional, default: 3001)

If `GMAIL_APP_PASSWORD` is not set in environment variables, the backend will attempt to fetch it from Firestore (`API/gmailPass` or `API/GmailPass`).

For Firebase Admin SDK to work:
- On Google Cloud Platform (GCP) or Firebase Hosting: It works automatically (no env vars needed)
- On Vercel/Heroku/Railway: You need to set `FIREBASE_SERVICE_ACCOUNT` with the JSON content of your service account key.

## 🔒 Security Notes

1. **Never commit sensitive data:**
   - Add `.env` to `.gitignore`
   - Don't hardcode passwords in code

2. **CORS Configuration:**
   - In production, restrict CORS to your domain only
   - Update `email-api.js` line with CORS settings:
   ```javascript
   app.use(cors({
     origin: 'https://your-domain.com'
   }));
   ```

3. **Rate Limiting:**
   - Consider adding rate limiting to prevent abuse
   - Use packages like `express-rate-limit`

## 🧪 Testing

Test the deployed endpoint:

```bash
curl -X POST https://your-deployed-url/api/send-email \
  -H "Content-Type: application/json" \
  -d '{
    "to": "sales@joviaggio.com",
    "subject": "Test Email",
    "html": "<h1>Test Email</h1><p>This is a test.</p>"
  }'
```

Expected response:
```json
{
  "success": true,
  "messageId": "<unique-message-id>"
}
```

## 📧 Email Templates

The email templates are defined in `/services/emailService.ts` and include:

1. **Admin Booking Email** - Sent to sales@joviaggio.com with full booking details
2. **Customer Confirmation Email** - Sent to customer with booking confirmation
3. **Contact Form Emails** - For general inquiries

All templates support:
- Multi-language (English, Arabic, German, Italian)
- Responsive HTML design
- Jo Viaggio branding

## 🐛 Troubleshooting

### Emails not sending

1. **Check Gmail App Password:**
   - Verify it's correct in environment variables
   - Try regenerating the app password

2. **Check Gmail settings:**
   - Ensure 2FA is enabled
   - Verify "Less secure app access" is NOT enabled (use App Password instead)

3. **Check logs:**
   - Vercel: `vercel logs`
   - Railway: `railway logs`
   - Heroku: `heroku logs --tail`

### CORS errors

- Ensure CORS is enabled in your backend
- Check that the frontend URL is allowed in CORS configuration

### 503/504 errors

- Check if your backend is running
- Verify environment variables are set correctly
- Check deployment logs for errors

## 📞 Support

For issues with deployment, contact your development team or refer to:
- Vercel Docs: https://vercel.com/docs
- Railway Docs: https://docs.railway.app
- Heroku Docs: https://devcenter.heroku.com
- Nodemailer Docs: https://nodemailer.com/

## 🔄 Updating Frontend Configuration

After deployment, update the frontend email service:

1. Create/edit `.env` file in your project root
2. Add your deployed backend URL:
   ```env
   VITE_EMAIL_API_URL=https://your-deployed-backend.com/api/send-email
   ```
3. Restart your development server (important!)
4. Redeploy your frontend application with the new environment variable

## ✅ Production Checklist

- [ ] Gmail App Password generated and tested
- [ ] Password stored in Firebase (`API/GmailPass/Pass`)
- [ ] Backend deployed and accessible
- [ ] Environment variables set in deployment platform
- [ ] Test email sent successfully
- [ ] Frontend updated with backend URL
- [ ] CORS configured for production domain
- [ ] Error monitoring set up (optional but recommended)
- [ ] Rate limiting configured (optional but recommended)
