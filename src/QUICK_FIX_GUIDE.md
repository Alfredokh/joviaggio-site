# 🚀 Quick Fix Guide - Email Not Sending Issue

## 🎯 Problem Identified

Your **Python code works** but the app emails don't send. This is because:

### Working Python Configuration:
```python
gmail_user = "joviaggio@gmail.com"      # ✅ LOGIN username
sender = "sales@joviaggio.com"          # ✅ FROM address  
gmail_app_password = "APP KEY"          # ✅ 16-char password
```

### What Was Wrong in the App:
- ❌ FROM address was `joviaggio@gmail.com` (should be `sales@joviaggio.com`)
- ❌ Environment variable name was `GMAIL_PASS` (should be `GMAIL_APP_PASSWORD`)

## ✅ What I Fixed

### 1. Updated `/api/send-email.js` ✅
- Login with: `joviaggio@gmail.com`
- Send FROM: `sales@joviaggio.com`
- Use env var: `GMAIL_APP_PASSWORD`

### 2. Updated `/backend/email-api.js` ✅
- Same configuration as above

### 3. Updated `/backend/vercel-function.js` ✅  
- Same configuration as above

## 🔧 What You Need to Do

### Step 1: Set Environment Variable

Update your `.env` file (in project root):

```env
GMAIL_APP_PASSWORD=your_16_character_password_here
```

**Important:** Use `GMAIL_APP_PASSWORD` (not `GMAIL_PASS`)

### Step 2: Restart Your Server/App

If running locally:
```bash
# Stop the app (Ctrl+C)
# Start it again
npm run dev
```

If deployed on Vercel:
1. Go to Vercel dashboard
2. Your project → Settings → Environment Variables
3. Add: `GMAIL_APP_PASSWORD` = your password
4. Redeploy the app

### Step 3: Test with Email Tester

1. Click the "📧 Email Tester" button (bottom-right of homepage)
2. Enter your email address
3. Click "Send Test Email"
4. Check debug logs
5. Check your inbox

## 🎯 Expected Results

### ✅ Success Indicators:

1. **Email Tester shows:**
   - Firebase password loaded (16 characters)
   - Status 200 OK
   - "Email sent successfully"

2. **Debug logs show:**
   ```
   ✅ Email sent successfully!
   📡 Response status: 200 OK
   ```

3. **Email arrives in inbox:**
   - FROM: Jo Viaggio <sales@joviaggio.com>
   - Clean formatting
   - No spam folder

### ❌ If It Fails:

Check these in order:

1. **Environment Variable Not Set:**
   - Error: "GMAIL_APP_PASSWORD not set"
   - Fix: Add to `.env` file and restart

2. **Wrong Password:**
   - Error: "Auth failed" or "Invalid credentials"
   - Fix: Verify password in Firebase matches what you used in Python

3. **API Endpoint Not Working:**
   - Error: "Cannot POST /api/send-email" or 404
   - Fix: Ensure `/api/send-email.js` file exists

4. **CORS Error:**
   - Error: "CORS policy" in browser console
   - Fix: Already configured in `/api/send-email.js`

## 📦 Deployment Checklist

### For Local Development:
- [ ] `.env` file has `GMAIL_APP_PASSWORD`
- [ ] Server restarted after adding env var
- [ ] `/api/send-email.js` file exists
- [ ] Email tester button appears on homepage

### For Vercel Production:
- [ ] Environment variable added in Vercel dashboard
- [ ] Variable name is `GMAIL_APP_PASSWORD`
- [ ] Applied to Production environment
- [ ] App redeployed after adding variable

## 🧪 Testing Commands

### Test 1: Click Email Tester Button
```
1. Open app
2. Click "📧 Email Tester" (bottom-right)
3. Enter your email
4. Click "Send Test Email"
5. Check logs and inbox
```

### Test 2: Real Booking Flow
```
1. Make a test booking
2. Complete with your email
3. Check for confirmation email
4. Verify customer email arrives
5. Check admin also gets copy (sales@joviaggio.com)
```

### Test 3: Backend Server (Optional)
```bash
cd backend
npm install
GMAIL_APP_PASSWORD=your_password node email-api.js
# Then test via: http://localhost:3001/api/send-email
```

## 🎉 Success Criteria

When everything works, you'll have:

1. ✅ Email Tester sends successfully
2. ✅ Booking confirmations send to customers
3. ✅ Admin notifications send to sales@joviaggio.com
4. ✅ FROM address shows as "sales@joviaggio.com"
5. ✅ All emails beautifully formatted
6. ✅ No errors in console

## 📞 Next Steps

1. **Set the environment variable** (`GMAIL_APP_PASSWORD`)
2. **Test with Email Tester** (use the button)
3. **Verify emails arrive**
4. **Remove the test button** when done (we'll do this together)

## 🔑 Quick Reference

| Setting | Value |
|---------|-------|
| SMTP Server | smtp.gmail.com |
| Port | 587 |
| Security | STARTTLS |
| Login User | joviaggio@gmail.com |
| FROM Address | sales@joviaggio.com |
| Password | [16-char app password] |
| Env Variable | GMAIL_APP_PASSWORD |

---

**That's it!** The code is fixed. Just set the environment variable and test! 🚀
