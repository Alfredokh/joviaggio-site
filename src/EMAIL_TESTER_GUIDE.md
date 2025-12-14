# 📧 Email Tester - How to Access

## Quick Access

To access the Email Testing page, add `?test=email` to your URL:

```
https://your-app-url.com/?test=email
```

Or in development:
```
http://localhost:3000/?test=email
```

## What the Email Tester Does

### 1. 🔐 Shows Firebase Gmail App Password
- Fetches the password from Firebase (`API/gmailPass/Pass`)
- Displays the password (with show/hide toggle)
- Shows the password length for verification
- Confirms the document and field exist

### 2. 📨 Sends Test Emails
- Simple form to send a test email
- Pre-filled with sample content
- Just enter your email address and click "Send"
- Full debugging logs to see what's happening

### 3. 🐛 Debug Logs
- Shows detailed step-by-step process
- Timestamps on every action
- HTTP response details
- JSON parsing results
- Error messages if something fails

## How to Use

### Step 1: Access the Tester
1. Add `?test=email` to your URL
2. The email tester page will load

### Step 2: Check Firebase Password
1. Look at the "Firebase Gmail App Password" section
2. Verify the password is loaded
3. Click the eye icon to reveal/hide the password
4. Check that the password matches what you have in Firebase

### Step 3: Send Test Email
1. Enter your email address in the "To Email Address" field
2. (Optional) Modify the subject and body
3. Click "Send Test Email"
4. Watch the debug logs for detailed information
5. Check your inbox for the test email

## What to Look For

### ✅ Success Indicators
- Password loaded successfully (green checkmark)
- Password length matches expected (16 characters for Gmail app password)
- Email sent successfully (green success message)
- Status code 200 in the logs
- Test email arrives in inbox

### ❌ Problem Indicators
- No password found (red X)
- Wrong password length (should be 16 chars)
- HTTP error status (400, 401, 500, etc.)
- Response is HTML instead of JSON
- Email not arriving in inbox

## Common Issues and Solutions

### Issue 1: Password Not Found
**Symptom:** Red X saying "No password found in Firebase"

**Solution:**
1. Open Firebase Console
2. Go to Firestore Database
3. Check for collection: `API`
4. Check for document: `gmailPass`
5. Check for field: `Pass` (capital P)
6. Add the Gmail app password if missing

### Issue 2: Wrong Password
**Symptom:** Email sending fails, error in logs

**Solution:**
1. Verify the Gmail app password in Firebase
2. Generate a new app password if needed:
   - Go to Google Account Settings
   - Security → 2-Step Verification → App passwords
   - Generate new password for "Mail"
   - Update Firebase with new password

### Issue 3: Environment Variables Not Set
**Symptom:** Email sending fails, server error

**Solution:**
1. Check `.env` file has:
   ```
   GMAIL_USER=sales@joviaggio.com
   GMAIL_APP_PASSWORD=xxxx xxxx xxxx xxxx
   ```
2. Restart the server after changing .env

### Issue 4: Email Arrives but Looks Wrong
**Symptom:** Email arrives but formatting is broken

**Solution:**
- This is just a test email, the real booking emails use proper templates
- Check `/services/emailService.ts` for the actual email templates

## Debug Log Examples

### Successful Email Send:
```
[10:30:45] 🔍 Fetching Gmail password from Firebase...
[10:30:45] ✅ Gmail password document found
[10:30:45] 📋 Fields in document: Pass
[10:30:45] ✅ Gmail password retrieved (length: 16 characters)
[10:30:50] 📧 Preparing to send test email...
[10:30:50] 📨 To: test@example.com
[10:30:50] 📝 Subject: Test Email from Jo Viaggio
[10:30:50] 📄 Body length: 89 characters
[10:30:50] 🌐 Sending POST request to /api/send-email...
[10:30:52] 📡 Response status: 200 OK
[10:30:52] 📥 Response received (45 bytes)
[10:30:52] ✅ Response is valid JSON
[10:30:52] 📋 Response data: {"success": true}
[10:30:52] ✅ Email sent successfully!
```

### Failed Email Send:
```
[10:35:20] 🔍 Fetching Gmail password from Firebase...
[10:35:20] ✅ Gmail password document found
[10:35:20] ✅ Gmail password retrieved (length: 16 characters)
[10:35:25] 📧 Preparing to send test email...
[10:35:25] 🌐 Sending POST request to /api/send-email...
[10:35:27] 📡 Response status: 500 Internal Server Error
[10:35:27] ⚠️ Response is not JSON (HTML or plain text)
[10:35:27] ❌ Email sending failed with status 500
```

## Testing Checklist

Use this checklist to verify email functionality:

- [ ] Email tester page loads
- [ ] Firebase password is displayed
- [ ] Password length is 16 characters
- [ ] Can send test email without errors
- [ ] Email arrives in inbox within 1-2 minutes
- [ ] Email has proper formatting
- [ ] Email content matches what was sent
- [ ] Debug logs show success messages
- [ ] HTTP status is 200

## Next Steps

After verifying the email system with this tester:

1. **If test succeeds:** The email system is working! The booking emails should also work.
2. **If test fails:** Use the debug logs to identify the exact issue.
3. **Check booking flow:** Make a real booking to test the actual booking confirmation emails.

## Security Note

⚠️ **Important:** This tester page displays the Gmail app password. Make sure to:
- Only use it for debugging
- Don't share screenshots with the password visible
- Remove `?test=email` from URL before sharing links
- Consider removing this tester in production

## Quick Reference

| Item | Firebase Path | Field Name |
|------|---------------|------------|
| Gmail Password | `API/gmailPass` | `Pass` |
| Google Maps Key | `API/key` | `key` |
| EUR Rate | `FX/fx` | `EUR` |
| USD Rate | `FX/fx` | `USD` |

---

**Ready to test!** 🚀

Just add `?test=email` to your URL and start debugging!
