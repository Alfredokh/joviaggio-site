# 📧 Email Setup Instructions - Jo Viaggio

## ✅ Working Python Code Reference

Your Python code that **works**:
```python
smtp_server = "smtp.gmail.com"
port = 587
sender = "sales@joviaggio.com"          # FROM address
gmail_user = "joviaggio@gmail.com"      # LOGIN username
gmail_app_password = "APP KEY"          # App password

# Login with joviaggio@gmail.com
# Send FROM sales@joviaggio.com
```

## 🔑 Key Configuration

### Critical Settings:
1. **SMTP Login User**: `joviaggio@gmail.com` (for authentication)
2. **FROM Email**: `sales@joviaggio.com` (what recipients see)
3. **App Password**: 16-character Gmail app password

### Environment Variables Needed:

Create or update `.env` file in your project root:

```env
# Gmail Configuration
GMAIL_USER=joviaggio@gmail.com
GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx

# Or if using Firebase for password storage:
# The app will fetch password from Firebase: API/gmailPass/Pass
```

## 🚀 Deployment Options

### Option 1: Backend Server (Recommended for Development)

1. **Navigate to backend folder:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Create `.env` file in backend folder:**
   ```env
   GMAIL_APP_PASSWORD=your_16_char_password_here
   ```

4. **Start the server:**
   ```bash
   node email-api.js
   ```

5. **Server will run on:** `http://localhost:3001`

6. **Update frontend to use it:**
   - In `/services/emailService.ts`, the `BACKEND_URL` should point to `http://localhost:3001/api/send-email`

### Option 2: Vercel Serverless Function (Recommended for Production)

1. **Copy the API endpoint:**
   - The file `/api/send-email.js` is ready

2. **Deploy to Vercel:**
   ```bash
   vercel deploy
   ```

3. **Set environment variable in Vercel Dashboard:**
   - Go to your project settings
   - Environment Variables section
   - Add: `GMAIL_APP_PASSWORD` = your 16-character password
   - Apply to Production, Preview, and Development

4. **Your endpoint will be:**
   ```
   https://your-project.vercel.app/api/send-email
   ```

### Option 3: Direct API Call (Current Setup)

The `/api/send-email.js` file is configured to work as a Vercel serverless function automatically when deployed.

## 🧪 Testing the Setup

### Method 1: Use the Email Tester (Built-in)

1. Click the "📧 Email Tester" button (bottom-right of homepage)
2. Check that Firebase password is loaded
3. Enter your email address
4. Click "Send Test Email"
5. Check the debug logs for details

### Method 2: Use Python Script (What You Already Did)

Your Python script already works! This confirms:
- ✅ Gmail credentials are correct
- ✅ SMTP server is accessible
- ✅ App password is valid

### Method 3: Use Backend Test Script

```bash
cd backend
node test-email.js
```

## 🔍 Troubleshooting

### Issue: "Auth failed" or "Invalid credentials"

**Check:**
1. Gmail user is `joviaggio@gmail.com` (not `sales@joviaggio.com`)
2. App password is correct and 16 characters
3. App password has no spaces when set in environment

### Issue: "Connection timeout" or "ECONNREFUSED"

**Check:**
1. Backend server is running (if using local server)
2. Port 587 is not blocked by firewall
3. Internet connection is working

### Issue: "Email not arriving"

**Check:**
1. Check spam folder
2. Verify recipient email is correct
3. Check Gmail "Sent" folder for `sales@joviaggio.com`
4. Check Google account for security alerts

### Issue: "Cannot find module 'nodemailer'"

**Fix:**
```bash
cd backend
npm install nodemailer express cors
```

Or if using /api folder:
```bash
npm install nodemailer
```

## 📋 Checklist

Before emails will work, verify:

- [ ] Gmail App Password is generated (16 characters)
- [ ] App Password is saved in Firebase: `API/gmailPass/Pass`
- [ ] Environment variable `GMAIL_APP_PASSWORD` is set
- [ ] Backend server is running (if using local setup)
- [ ] OR deployed to Vercel (if using serverless)
- [ ] Email tester shows password loaded
- [ ] Test email sends without errors
- [ ] Test email arrives in inbox

## 🔐 Gmail App Password Setup

If you need to generate a new Gmail App Password:

1. Go to Google Account: https://myaccount.google.com
2. Security → 2-Step Verification (must be enabled)
3. Scroll to "App passwords"
4. Select app: Mail
5. Select device: Other (Custom name)
6. Enter: "Jo Viaggio Email Service"
7. Click Generate
8. **Copy the 16-character password** (shown only once)
9. Save to Firebase: `API/gmailPass/Pass`
10. Save to `.env`: `GMAIL_APP_PASSWORD=xxxxxxxxxxxx`

## 📁 File Structure

```
/
├── api/
│   └── send-email.js           ← Serverless function (Vercel)
├── backend/
│   ├── email-api.js            ← Express server
│   ├── vercel-function.js      ← Alternative Vercel function
│   ├── test-email.js           ← Test script
│   └── package.json
├── services/
│   └── emailService.ts         ← Frontend email service
├── components/
│   └── EmailTester.tsx         ← Email testing UI
└── .env                        ← Environment variables
```

## 🎯 Current Status

Based on your Python test:
- ✅ SMTP credentials work
- ✅ Gmail allows sending
- ✅ App password is valid
- ⚠️ Need to configure backend with correct credentials

## 🚀 Next Steps

1. **Set environment variable:**
   ```bash
   GMAIL_APP_PASSWORD=your_password_here
   ```

2. **Test using Email Tester:**
   - Click "📧 Email Tester" button
   - Send test email
   - Verify it works

3. **If test succeeds:**
   - Booking confirmation emails will work
   - Contact form emails will work
   - All email features will be functional

4. **Deploy to production:**
   - Set `GMAIL_APP_PASSWORD` in Vercel environment variables
   - Deploy the app
   - Test in production

---

## 📞 Support

If you continue to have issues:
1. Check the Email Tester debug logs
2. Verify all environment variables are set
3. Ensure backend is running or deployed
4. Check Gmail account for security blocks

**Remember:** The key is:
- Login with `joviaggio@gmail.com`
- Send from `sales@joviaggio.com`
- Use the 16-character app password
