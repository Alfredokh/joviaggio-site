# ✅ Email Fix Checklist

## 🎯 Before You Start

- [ ] Your Python email code works ✅ (confirmed)
- [ ] You have the Gmail app password (16 characters)
- [ ] You have access to modify the `.env` file

---

## 📝 Step-by-Step Checklist

### Part 1: Set Up Environment (5 minutes)

- [ ] **Create `.env` file** in project root (if it doesn't exist)
  ```bash
  touch .env
  ```

- [ ] **Add this line to `.env`:**
  ```env
  GMAIL_APP_PASSWORD=your_actual_password_here
  ```

- [ ] **Verify the password:**
  - [ ] It's 16 characters long
  - [ ] No spaces in the actual password
  - [ ] It's the SAME password from your Python script

- [ ] **Restart your application:**
  ```bash
  # Stop: Ctrl+C
  # Start: npm run dev (or your start command)
  ```

### Part 2: Test Email System (3 minutes)

- [ ] **Open your app** in browser

- [ ] **Find the Email Tester button:**
  - [ ] Look at bottom-right corner of homepage
  - [ ] Blue button that says "📧 Email Tester"

- [ ] **Click the button** to open Email Tester

- [ ] **Check Firebase Password section:**
  - [ ] Password loaded successfully ✅
  - [ ] Shows 16 characters ✅
  - [ ] No red error messages ✅

- [ ] **Send test email:**
  - [ ] Enter your email in "To" field
  - [ ] Click "Send Test Email"
  - [ ] Wait for response

- [ ] **Check debug logs:**
  - [ ] Should show "✅ Email sent successfully!"
  - [ ] Status should be 200 OK
  - [ ] No error messages

- [ ] **Check your inbox:**
  - [ ] Email arrived (check spam if not in inbox)
  - [ ] FROM shows "Jo Viaggio <sales@joviaggio.com>"
  - [ ] Email is properly formatted

### Part 3: Test Booking Flow (5 minutes)

- [ ] **Make a test booking:**
  - [ ] Go to "Airport Transfer" or "Custom Plan"
  - [ ] Fill out the form
  - [ ] Use YOUR email address
  - [ ] Complete the booking

- [ ] **Verify customer email:**
  - [ ] Check your inbox
  - [ ] Booking confirmation received
  - [ ] FROM address is correct
  - [ ] All details are correct

- [ ] **Verify admin email:**
  - [ ] Check sales@joviaggio.com inbox
  - [ ] Admin notification received
  - [ ] All booking details included

### Part 4: Clean Up (1 minute)

- [ ] **Remove test button** (when everything works)
  - We'll do this together - just let me know!

- [ ] **Verify production setup:**
  - [ ] If using Vercel, add `GMAIL_APP_PASSWORD` to environment variables
  - [ ] Redeploy if needed
  - [ ] Test in production

---

## ✅ Success Criteria

### All these should be true:

- [x] Code is updated to match Python script
- [ ] Environment variable is set
- [ ] App is restarted
- [ ] Email Tester sends successfully
- [ ] Test email arrives in inbox
- [ ] Booking confirmation emails work
- [ ] Admin notifications work
- [ ] FROM address is sales@joviaggio.com
- [ ] No errors in console

---

## ❌ Troubleshooting

If any step fails, check:

### Email Tester shows "No password found"
→ **Fix**: Check Firebase has `API/gmailPass/Pass` field

### Email Tester shows "Auth failed"  
→ **Fix**: Wrong password - verify it matches Python script

### HTTP 500 error
→ **Fix**: Check server logs for error details

### Email not arriving
→ **Fix**: Check spam folder, verify email address

### Button not appearing
→ **Fix**: Refresh page, check App.tsx has the button code

---

## 📊 Progress Tracker

Update as you go:

```
Environment Setup:    [ ] Not Started  [ ] In Progress  [ ] ✅ Complete
Email Tester Test:    [ ] Not Started  [ ] In Progress  [ ] ✅ Complete
Booking Flow Test:    [ ] Not Started  [ ] In Progress  [ ] ✅ Complete
Production Deploy:    [ ] Not Started  [ ] In Progress  [ ] ✅ Complete
```

---

## 🎉 Done!

When all checkboxes are checked, your email system is fully working!

**Next Steps:**
1. Remove the Email Tester button (let me know)
2. Test in production
3. Monitor for any issues

---

## 📞 Quick Reference

| Item | Value |
|------|-------|
| Env Variable | `GMAIL_APP_PASSWORD` |
| Login User | `joviaggio@gmail.com` |
| FROM Address | `sales@joviaggio.com` |
| SMTP Server | `smtp.gmail.com:587` |
| API Endpoint | `/api/send-email` |
| Test Button Location | Bottom-right of homepage |

---

**Ready? Start with Part 1!** ☝️
