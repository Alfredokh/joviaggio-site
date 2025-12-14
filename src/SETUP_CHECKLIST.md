# Jo Viaggio Email Setup Checklist ✅

Use this checklist to ensure everything is configured correctly.

## Pre-Setup

- [ ] Gmail account with 2FA enabled
- [ ] Firebase project set up
- [ ] Node.js installed

## Step 1: Gmail App Password

- [ ] Go to https://myaccount.google.com/apppasswords
- [ ] Generate App Password for "Mail"
- [ ] Copy 16-character password (no spaces)
- [ ] Save it somewhere safe (you'll need it twice)

## Step 2: Firebase Configuration

- [ ] Open Firebase Console
- [ ] Go to Firestore Database
- [ ] Navigate to `API` collection
- [ ] Create/update document `GmailPass`:
  - [ ] Field: `Pass` = your-gmail-app-password
- [ ] Create document for Google Maps (optional):
  - [ ] Field: `key` = your-google-maps-api-key

## Step 3: Frontend Environment

- [ ] Check `.env` file exists in project root
- [ ] `.env` contains: `VITE_EMAIL_API_URL=http://localhost:3001/api/send-email`
- [ ] `.env` is in `.gitignore` (don't commit it!)

## Step 4: Backend Environment

- [ ] Check `backend/.env` file exists
- [ ] `backend/.env` contains: `GMAIL_PASS=your-16-char-password`
- [ ] Password is exactly 16 characters (no spaces)
- [ ] `backend/.env` is in `.gitignore`

## Step 5: Install Dependencies

- [ ] Frontend: `npm install` (in project root)
- [ ] Backend: `cd backend && npm install`

## Step 6: Verify Setup

- [ ] Run: `node verify-setup.js`
- [ ] All checks pass ✅

## Step 7: Start Services

### Backend:
- [ ] Open terminal 1
- [ ] Run: `cd backend`
- [ ] Run: `npm start`
- [ ] See: "🚀 Email API server running on port 3001"
- [ ] Leave running

### Frontend:
- [ ] Open terminal 2
- [ ] Run: `npm run dev`
- [ ] See: Development server URL
- [ ] Leave running

## Step 8: Test Backend

- [ ] Open terminal 3
- [ ] Run: `curl http://localhost:3001/api/health`
- [ ] See: `{"status":"ok","service":"Jo Viaggio Email API"}`

## Step 9: Test Email Sending

- [ ] Run: `cd backend`
- [ ] Run: `BACKEND_URL=http://localhost:3001/api/send-email TEST_EMAIL=your-email@example.com node test-email.js`
- [ ] All 3 tests pass ✅
- [ ] Check your email inbox

## Step 10: Test in Application

- [ ] Open app in browser
- [ ] Fill out contact form
- [ ] Submit form
- [ ] Check browser console:
  - [ ] See: "✅ Email sent successfully to sales@joviaggio.com"
  - [ ] See: "✅ Email sent successfully to [your-email]"
  - [ ] See: "✅ Contact form emails sent successfully"
- [ ] Check emails:
  - [ ] Admin email received at sales@joviaggio.com
  - [ ] Customer email received at your address

## Troubleshooting

If any step fails:

1. Check the error message carefully
2. Refer to `/ERROR_FIX_COMPLETE.md`
3. Refer to `/TROUBLESHOOTING.md`
4. Make sure you restarted dev server after creating `.env`

## Common Mistakes

❌ **Forgot to restart dev server** after creating `.env`
✅ **Solution:** Stop (Ctrl+C) and run `npm run dev` again

❌ **Used regular Gmail password** instead of App Password
✅ **Solution:** Generate App Password at https://myaccount.google.com/apppasswords

❌ **Password has spaces** (like `abcd efgh ijkl mnop`)
✅ **Solution:** Remove spaces: `abcdefghijklmnop`

❌ **Backend not running** when testing frontend
✅ **Solution:** Start backend in separate terminal

❌ **Wrong port** in VITE_EMAIL_API_URL
✅ **Solution:** Use `:3001` not `:3000`

## Production Deployment

After everything works locally:

- [ ] Deploy backend (Vercel/Railway/Heroku)
- [ ] Get backend production URL
- [ ] Update `.env` with production URL
- [ ] Set environment variable in deployment platform
- [ ] Deploy frontend
- [ ] Test production deployment
- [ ] Verify emails sent from production

## Quick Commands Reference

```bash
# Verify setup
node verify-setup.js

# Start backend
cd backend && npm start

# Start frontend  
npm run dev

# Test backend health
curl http://localhost:3001/api/health

# Test email
cd backend && node test-email.js
```

## Done! 🎉

When all items are checked:
- ✅ Environment configured
- ✅ Services running
- ✅ Tests passing
- ✅ Emails sending

You're ready to use the email functionality!

For detailed help, see:
- **QUICK_START.md** - Quick setup guide
- **ERROR_FIX_COMPLETE.md** - Recent fixes
- **TROUBLESHOOTING.md** - Common issues
- **EMAIL_SETUP.md** - Complete documentation
