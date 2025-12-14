# Quick Start Guide - Jo Viaggio Email Integration

## 🚀 5-Minute Setup

### Step 1: Get Gmail App Password (2 min)

1. Go to https://myaccount.google.com/apppasswords
2. Generate password for "Mail"
3. Copy the 16-character password (no spaces): `abcdefghijklmnop`

### Step 2: Configure Firebase (1 min)

1. Open Firebase Console → Firestore
2. Go to `API` collection
3. Create/edit document `GmailPass`:
   ```
   Pass: abcdefghijklmnop  (your app password)
   ```

### Step 3: Setup Environment Files (1 min)

**I've already created `.env` and `backend/.env` for you!**

**Edit `.env` in project root** (if needed):
```env
VITE_EMAIL_API_URL=http://localhost:3001/api/send-email
```

**Edit `/backend/.env`** - Replace with your Gmail App Password:
```env
GMAIL_PASS=abcdefghijklmnop
PORT=3001
```

**Verify your setup:**
```bash
node verify-setup.js
```

### Step 4: Start Backend (1 min)

```bash
cd backend
npm install
npm start
```

Backend running at: http://localhost:3001

### Step 5: Start Frontend

```bash
# In project root (separate terminal)
npm run dev
```

**Important:** Restart dev server if you created `.env` while it was running!

## ✅ Test It

1. Open your app in browser
2. Fill out contact form
3. Submit
4. Check both emails:
   - sales@joviaggio.com (admin notification)
   - Your email address (confirmation)

## 🧪 Test Backend Directly

```bash
# From project root
cd backend
node test-email.js
```

## 📁 File Checklist

Make sure you have:
- [ ] `.env` in project root with `VITE_EMAIL_API_URL`
- [ ] `/backend/.env` with `GMAIL_PASS`
- [ ] Firebase has `API/GmailPass/Pass` field
- [ ] Both files in `.gitignore`

## 🔧 Common Issues

### "process is not defined"
- Use `VITE_EMAIL_API_URL` (not `REACT_APP_EMAIL_API_URL`)
- Restart dev server

### "404 Not Found"
- Check backend is running: `http://localhost:3001/api/health`
- Check `.env` has correct URL

### "Invalid credentials"
- Use App Password, not regular Gmail password
- Remove any spaces from password
- Verify it's saved in Firebase correctly

## 📚 More Help

- **Full setup:** `/EMAIL_SETUP.md`
- **Deployment:** `/backend/README.md`
- **Troubleshooting:** `/TROUBLESHOOTING.md`

## 🎯 What Happens When User Submits

```
User fills form → Save to Firebase → Send 2 emails:
  1. Admin: sales@joviaggio.com (full details)
  2. Customer: their email (confirmation in their language)
```

## 🌍 Multi-Language

Emails automatically sent in user's selected language:
- English
- Arabic (RTL)
- German  
- Italian

## 🔒 Security

- Never commit `.env` files
- Use App Passwords, not regular passwords
- Store secrets in Firebase or environment variables only

---

**That's it!** You should now have working email functionality. Test with the contact form to verify everything works.
