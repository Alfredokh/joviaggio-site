# Troubleshooting Guide - Jo Viaggio

## Email Issues

### ❌ Error: "Cannot read properties of undefined (reading 'VITE_EMAIL_API_URL')"

**Cause:** `.env` file is missing or not loaded.

**Solution:**
1. Check if `.env` file exists in project root:
   ```bash
   ls -la .env
   ```
2. If missing, I've created it for you! Just verify it exists.
3. Check content (should have):
   ```env
   VITE_EMAIL_API_URL=http://localhost:3001/api/send-email
   ```
4. **Restart your development server** (CRITICAL!):
   ```bash
   # Stop the server (Ctrl+C) and restart
   npm run dev
   ```
5. Verify in browser console:
   ```javascript
   console.log(import.meta.env.VITE_EMAIL_API_URL)
   ```

### ❌ Error: "process is not defined"

**This is fixed!** We now use `import.meta.env` instead of `process.env`.

If you still see this, make sure you have the latest code.

### ❌ Emails not sending

**Check these in order:**

1. **Is the backend running?**
   ```bash
   # Test backend directly
   curl -X POST http://localhost:3001/api/send-email \
     -H "Content-Type: application/json" \
     -d '{"to":"test@example.com","subject":"Test","html":"<h1>Test</h1>"}'
   ```

2. **Is GMAIL_PASS set correctly?**
   - Check Firebase: `API/GmailPass/Pass` field exists
   - Check backend env: `GMAIL_PASS` is set in deployment
   - Verify it's the 16-character App Password (not your regular Gmail password)

3. **Is frontend configured?**
   - Check `.env` file exists with `VITE_EMAIL_API_URL`
   - Restart dev server after creating/editing `.env`
   - Check browser console for the actual URL being used

4. **Run the test script:**
   ```bash
   cd backend
   BACKEND_URL=http://localhost:3001/api/send-email \
   TEST_EMAIL=your-email@example.com \
   node test-email.js
   ```

### ⚠️ Warning: "No API key found in Firebase"

**This is about Google Maps, not email.**

**Solution:**
1. Go to Firebase Console → Firestore
2. Navigate to `API` collection
3. Check if document with key field exists
4. Add your Google Maps API key:
   - Collection: `API`
   - Document ID: (any name, e.g., "GoogleMapsKey")
   - Field: `key` = `your-google-maps-api-key`

### ⚠️ Google Maps Autocomplete deprecation warning

**This warning is suppressed** - we're aware of the new PlaceAutocompleteElement but using backward-compatible code. The functionality still works perfectly.

If you want to fully migrate (optional):
- See: https://developers.google.com/maps/documentation/javascript/places-migration-overview
- Update `/components/LocationSearchInput.tsx`

## Environment Variables

### Frontend (.env file in project root)
```env
# Email API endpoint
VITE_EMAIL_API_URL=http://localhost:3001/api/send-email

# For production, use your deployed backend URL:
# VITE_EMAIL_API_URL=https://your-backend.vercel.app/api/send-email
```

### Backend (/backend/.env file)
```env
# Gmail App Password (16 characters, no spaces)
GMAIL_PASS=abcdefghijklmnop

# Server port (optional)
PORT=3001
```

### Important Notes:
- **Always restart dev server** after changing `.env` files
- `.env` files should be in `.gitignore` (never commit them!)
- Use `.env.example` as a template

## Common Errors

### "Failed to load Google Maps script"

**Causes:**
- No API key in Firebase
- Invalid API key
- API key doesn't have Maps JavaScript API enabled
- Network issues

**Solutions:**
1. Verify API key in Firebase Console
2. Check Google Cloud Console:
   - API key exists
   - Maps JavaScript API is enabled
   - Places API is enabled
   - No restrictions blocking your domain
3. Check browser console for specific error details

### "Location outside Jordan bounds"

**Cause:** User selected a location outside Jordan.

**This is expected** - the app is restricted to Jordan locations only. Users should select a different location.

### CORS Error when calling email API

**Cause:** Backend is blocking requests from your frontend domain.

**Solution:**

Update `/backend/email-api.js`:
```javascript
// For development (allow all):
app.use(cors());

// For production (restrict to your domain):
app.use(cors({
  origin: 'https://your-domain.com'
}));
```

### 404 when calling email API

**Causes:**
1. Backend not deployed/running
2. Wrong URL in `VITE_EMAIL_API_URL`
3. Backend endpoint path is different

**Solutions:**
1. Check backend is accessible:
   ```bash
   curl https://your-backend-url/api/send-email
   ```
2. Verify the URL in `.env` is correct
3. Check backend logs for errors

### Firebase "Permission denied"

**Cause:** Firestore security rules are too restrictive.

**Solution:**
Update Firestore rules to allow reading from API and Destinations collections:
```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    // Allow reading API keys
    match /API/{document=**} {
      allow read: if true;
    }
    
    // Allow writing customer details
    match /customerDetails/{document=**} {
      allow write: if true;
    }
    
    // Allow reading destinations
    match /Destinations/{document=**} {
      allow read: if true;
    }
    
    // ... other rules
  }
}
```

## Gmail Setup Issues

### "Invalid credentials" error

**Causes:**
1. Using regular Gmail password instead of App Password
2. App Password has spaces
3. Wrong password stored in Firebase

**Solutions:**
1. Generate new App Password:
   - https://myaccount.google.com/apppasswords
   - Must have 2FA enabled first
2. Copy password **without spaces**: `abcdefghijklmnop`
3. Store in Firebase: `API/GmailPass/Pass`
4. Update backend env variable: `GMAIL_PASS`

### "Less secure app access" error

**Don't use "Less secure app access"!**

Use App Passwords instead:
1. Enable 2-Step Verification
2. Generate App Password
3. Use App Password in backend

## Deployment Issues

### Vercel deployment fails

**Check:**
1. All dependencies in `package.json`
2. Environment variables set in Vercel dashboard
3. Build logs for specific errors
4. Node.js version compatibility

### Railway/Heroku deployment fails

**Check:**
1. `package.json` has start script
2. Environment variables set correctly
3. Port configuration (use `process.env.PORT`)
4. Deployment logs

## Testing

### Test Backend Locally
```bash
cd backend
npm install
echo "GMAIL_PASS=your-app-password" > .env
npm start
```

### Test Email API
```bash
node backend/test-email.js
```

### Test in Browser Console
```javascript
fetch('http://localhost:3001/api/send-email', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    to: 'test@example.com',
    subject: 'Test',
    html: '<h1>Test Email</h1>'
  })
})
.then(r => r.json())
.then(console.log)
.catch(console.error);
```

## Performance Issues

### Slow page loads

**Causes:**
- Firebase queries not optimized
- Too many API calls
- Large images

**Solutions:**
1. Check Firebase indexes
2. Cache API responses
3. Optimize images
4. Use lazy loading

### Email sending is slow

**This is normal** - SMTP typically takes 2-5 seconds per email. We send 2 emails per submission (admin + customer).

## Still Having Issues?

1. **Check browser console** for errors
2. **Check backend logs** for detailed errors
3. **Run test scripts** to isolate the problem
4. **Review documentation:**
   - `/EMAIL_SETUP.md` - Email setup
   - `/backend/README.md` - Backend deployment
   - `/IMPLEMENTATION_SUMMARY.md` - Overview

## Quick Checklist

Before asking for help, verify:

- [ ] `.env` file exists with correct variables
- [ ] Dev server restarted after editing `.env`
- [ ] Backend is running and accessible
- [ ] Gmail App Password is correct (16 chars, no spaces)
- [ ] Firebase has API key and Gmail password
- [ ] Browser console shows no errors
- [ ] Backend logs show no errors
- [ ] Test script passes all tests

## Contact

If you've tried everything and still stuck:
1. Include error messages from both browser console and backend logs
2. Include your `.env.example` (NOT actual `.env`!)
3. Include steps to reproduce the issue
4. Include what you've already tried
