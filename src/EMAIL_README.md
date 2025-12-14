# Jo Viaggio - Email Integration Documentation

## 📧 Overview

The Jo Viaggio transportation service app now includes **automatic email notifications** for all customer interactions:

- **Airport/Border Transfers** - Sends booking details with calculated prices
- **Custom Plans** - Sends itinerary details for quote requests  
- **Contact Form** - Sends general inquiries

Each submission sends **TWO emails**:
1. **Admin Email** → sales@joviaggio.com (complete details)
2. **Customer Email** → Customer's email (confirmation in their language)

## 🚀 Quick Start

**New to this?** Start here: **[QUICK_START.md](./QUICK_START.md)** (5 minutes)

## 📚 Documentation

| Document | Purpose | When to Use |
|----------|---------|-------------|
| [QUICK_START.md](./QUICK_START.md) | 5-minute setup guide | **Start here!** First time setup |
| [FIXES_APPLIED.md](./FIXES_APPLIED.md) | Recent bug fixes | Just updated the code? |
| [EMAIL_SETUP.md](./EMAIL_SETUP.md) | Complete setup guide | Detailed setup instructions |
| [TROUBLESHOOTING.md](./TROUBLESHOOTING.md) | Common issues & solutions | Something not working? |
| [backend/README.md](./backend/README.md) | Backend deployment | Deploying to production? |
| [IMPLEMENTATION_SUMMARY.md](./IMPLEMENTATION_SUMMARY.md) | Technical overview | Understanding the code? |

## ⚡ Quick Reference

### Environment Variables

**Frontend (`.env` in project root):**
```env
VITE_EMAIL_API_URL=http://localhost:3001/api/send-email
```

**Backend (`/backend/.env`):**
```env
GMAIL_PASS=your-16-char-app-password
PORT=3001
```

### Firebase Configuration

**Collection:** `API`  
**Document:** `GmailPass`  
**Field:** `Pass` = your-gmail-app-password

### Start Commands

```bash
# Backend (terminal 1)
cd backend
npm install
npm start

# Frontend (terminal 2)  
npm run dev
```

## 🧪 Testing

```bash
# Test backend
cd backend
node test-email.js

# Or test manually in app
# → Fill contact form → Submit → Check emails
```

## ❓ Common Questions

### Why two .env files?
- Frontend `.env` → Tells app where backend is
- Backend `.env` → Stores Gmail password securely

### Why VITE_ prefix?
This is a Vite project (not Create React App). Vite requires `VITE_` prefix for environment variables.

### Why App Password instead of Gmail password?
Google requires App Passwords for SMTP. Regular passwords won't work. Generate at: https://myaccount.google.com/apppasswords

### Do I need to deploy a backend?
Yes, for email functionality. Options:
- **Vercel** (easiest - serverless)
- **Railway** (simple deployment)
- **Heroku** (traditional hosting)
- **Local** (development only)

See [backend/README.md](./backend/README.md) for deployment guides.

## 🔧 Recent Fixes

✅ Fixed "process is not defined" error  
✅ Suppressed Google Maps deprecation warning  
✅ Updated all docs to use `VITE_` prefix  
✅ Created comprehensive troubleshooting guide

See [FIXES_APPLIED.md](./FIXES_APPLIED.md) for details.

## 🎯 Architecture

```
User submits form
    ↓
Frontend saves to Firebase (customerDetails collection)
    ↓
Frontend calls backend API (/api/send-email)
    ↓
Backend uses Gmail SMTP to send:
    ├→ Admin email (sales@joviaggio.com)
    └→ Customer email (with confirmation)
    ↓
Success page shown to user
```

## 🌍 Features

✅ Dual email system (admin + customer)  
✅ Multi-language support (EN, AR, DE, IT)  
✅ Professional HTML templates  
✅ Firebase data persistence  
✅ Price calculation integration  
✅ Responsive email design  
✅ Error handling & logging  
✅ SMTP over TLS security

## 📞 Need Help?

1. Check [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)
2. Review browser console errors
3. Check backend logs
4. Run test script: `node backend/test-email.js`

## ✅ Setup Checklist

Before deploying to production:

- [ ] Gmail App Password generated
- [ ] Password stored in Firebase
- [ ] Frontend `.env` created with `VITE_EMAIL_API_URL`
- [ ] Backend `.env` created with `GMAIL_PASS`
- [ ] Backend deployed (Vercel/Railway/Heroku)
- [ ] Frontend environment variable updated for production
- [ ] Test emails sent successfully
- [ ] Multi-language emails verified
- [ ] Firebase saving confirmed

## 🚀 Production Deployment

1. **Deploy Backend:**
   - Follow [backend/README.md](./backend/README.md)
   - Get deployed URL (e.g., `https://your-app.vercel.app/api/send-email`)

2. **Update Frontend:**
   - Set `VITE_EMAIL_API_URL` to production backend URL
   - Deploy frontend application

3. **Test:**
   - Submit test booking
   - Verify both emails received
   - Check Firebase for saved data

## 📄 License & Credits

- **Project:** Jo Viaggio Transportation Service
- **Email Integration:** Implemented with Nodemailer + Gmail SMTP
- **Frontend:** React + TypeScript + Vite
- **Backend:** Express.js + Nodemailer
- **Database:** Firebase Firestore

---

**Ready to start?** → [QUICK_START.md](./QUICK_START.md)

**Having issues?** → [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

**Deploying?** → [backend/README.md](./backend/README.md)
