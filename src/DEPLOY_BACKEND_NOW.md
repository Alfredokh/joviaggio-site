# 🚀 DEPLOY BACKEND NOW - The REAL Solution

## 🔍 Why Emails Don't Work

**The Problem:** Figma Make is a **frontend-only** environment. It can't run Node.js code or send emails directly.

**What You Tested:** The email tester returns 200 OK, but that's just Figma's HTML page, not an actual email API.

**The Solution:** Deploy the backend to a real server (Vercel, Netlify, etc.) where Node.js can run.

---

## ✅ BEST SOLUTION: Deploy to Vercel (5 minutes!)

Vercel is free and perfect for this. Here's how:

### Step 1: Prepare Your Backend Files

Your backend is already in the `/backend` folder:
- ✅ `email-api.js` - Express server
- ✅ `vercel-function.js` - Serverless function
- ✅ `package.json` - Dependencies
- ✅ Test scripts included

### Step 2: Deploy to Vercel

**Option A: Using Vercel CLI (Fastest)**

```bash
# Install Vercel CLI (one time only)
npm install -g vercel

# Go to backend folder
cd backend

# Deploy!
vercel deploy

# Follow the prompts:
# - Link to existing project? No
# - Project name? jo-viaggio-email-api
# - Directory? ./
# - Settings? Yes (accept defaults)

# Your API will be deployed to: https://jo-viaggio-email-api.vercel.app
```

**Option B: Using Vercel Website (No CLI needed)**

1. Go to [https://vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New" → "Project"
4. Import your GitHub repo
5. Set root directory to: `/backend`
6. Click "Deploy"

### Step 3: Set Environment Variable in Vercel

After deployment:

1. Go to your project dashboard
2. Click "Settings"
3. Click "Environment Variables"
4. Add variable:
   - **Name**: `GMAIL_APP_PASSWORD`
   - **Value**: your 16-character Gmail app password (same one from Firebase)
   - **Environment**: Production, Preview, Development (check all)
5. Click "Save"
6. **Redeploy** your project (important!)

### Step 4: Update Your Frontend

In your `.env` file (in the main project, not backend):

```env
VITE_EMAIL_API_URL=https://your-project-name.vercel.app/api/send-email
```

Replace `your-project-name` with your actual Vercel project name.

### Step 5: Test!

1. Restart your Figma Make app
2. Click the "📧 Email Tester" button
3. Send a test email
4. Check your inbox!

---

## 🎯 Alternative: Deploy to Netlify

### Step 1: Create Netlify Function

1. In your main project, create `/netlify/functions` folder
2. Copy `/backend/vercel-function.js` content to `/netlify/functions/send-email.js`
3. Update first line to:
```javascript
const nodemailer = require('nodemailer');

exports.handler = async (event, context) => {
  // Enable CORS
  const headers = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  };

  // Handle OPTIONS request
  if (event.httpMethod === 'OPTIONS') {
    return { statusCode: 200, headers, body: '' };
  }

  // Only allow POST
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers,
      body: JSON.stringify({ error: 'Method not allowed' }),
    };
  }

  try {
    const { to, subject, html } = JSON.parse(event.body);

    // Validate input
    if (!to || !subject || !html) {
      return {
        statusCode: 400,
        headers,
        body: JSON.stringify({
          success: false,
          error: 'Missing required fields: to, subject, html',
        }),
      };
    }

    // Create transporter
    const transporter = nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 587,
      secure: false,
      auth: {
        user: 'joviaggio@gmail.com',
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Send email
    const info = await transporter.sendMail({
      from: '"Jo Viaggio" <sales@joviaggio.com>',
      to,
      subject,
      html,
    });

    return {
      statusCode: 200,
      headers,
      body: JSON.stringify({
        success: true,
        messageId: info.messageId,
      }),
    };
  } catch (error) {
    return {
      statusCode: 500,
      headers,
      body: JSON.stringify({
        success: false,
        error: error.message,
      }),
    };
  }
};
```

### Step 2: Deploy to Netlify

1. Go to [https://app.netlify.com](https://app.netlify.com)
2. Connect your GitHub repo
3. Deploy settings:
   - Build command: (leave empty)
   - Publish directory: (leave as is)
4. Add environment variable: `GMAIL_APP_PASSWORD`
5. Deploy!

### Step 3: Update .env

```env
VITE_EMAIL_API_URL=https://your-site-name.netlify.app/.netlify/functions/send-email
```

---

## 📊 Comparison

| Method | Setup Time | Cost | Pros | Cons |
|--------|------------|------|------|------|
| **Vercel** | 5 min | FREE | Easy, fast, reliable | Need CLI or GitHub |
| **Netlify** | 10 min | FREE | Good for full site | Slightly more setup |
| **Your Own Server** | 30 min | Varies | Full control | Requires maintenance |
| **EmailJS** | 15 min | FREE (limited) | Pure frontend | Limited features |

---

## 🚨 IMPORTANT NOTES

### Security:
- ✅ Gmail app password is stored as environment variable (secure)
- ✅ Not exposed in frontend code
- ✅ Backend validates all requests

### Email Settings:
- **Login with**: `joviaggio@gmail.com`
- **Send FROM**: `sales@joviaggio.com`
- **Password**: Your 16-char Gmail app password

### Rate Limits:
- Gmail allows ~500 emails/day for free accounts
- For higher volume, consider:
  - Google Workspace (paid)
  - SendGrid (dedicated email service)
  - AWS SES (Amazon Simple Email Service)

---

## ✅ Verification Checklist

After deployment:

- [ ] Backend is deployed to Vercel/Netlify
- [ ] Environment variable `GMAIL_APP_PASSWORD` is set
- [ ] `VITE_EMAIL_API_URL` is set in frontend .env
- [ ] Frontend app is restarted
- [ ] Email Tester shows success (not 200 OK with HTML)
- [ ] Test email arrives in inbox
- [ ] FROM address shows "sales@joviaggio.com"
- [ ] Booking confirmation emails work
- [ ] Contact form emails work

---

## 🆘 Troubleshooting

### "TypeError: fetch failed"
→ Backend URL is wrong or backend is not deployed

### "Auth failed"
→ GMAIL_APP_PASSWORD not set in Vercel/Netlify

### "CORS error"
→ Backend needs CORS headers (already included in our code)

### "200 OK but no email"
→ You're still calling the frontend, not the backend. Check VITE_EMAIL_API_URL

### "Module not found: nodemailer"
→ Run `npm install` in backend folder before deploying

---

## 🎉 Success!

Once deployed, you'll see in the Email Tester logs:

```
✅ Email sent successfully to your@email.com
Message ID: <some-id@smtp.gmail.com>
```

And you'll receive actual emails in your inbox!

---

## 📞 Need Help?

1. Check the logs in Vercel/Netlify dashboard
2. Look at browser console for errors
3. Verify environment variables are set
4. Test with `/backend/test-email-simple.js` locally first

---

**Bottom Line:** Figma Make can't send emails directly. You MUST deploy the backend to a Node.js environment. Vercel is the easiest and takes 5 minutes!

🚀 **Ready? Let's deploy!**
