# 🗺️ Google Maps Setup - Visual Step-by-Step Guide

## ⏱️ Total Time: 5 Minutes

---

## 📋 What You'll Need

- ✅ Google account
- ✅ Credit card (for Google Cloud billing - stays FREE for normal use)
- ✅ Firebase project (you already have this)

---

## 🎯 Part 1: Get Google Maps API Key

### Step 1: Go to Google Cloud Console

**URL:** https://console.cloud.google.com/

### Step 2: Create or Select Project

**Option A - Create New Project:**
1. Click the project dropdown at the top
2. Click "New Project"
3. Name: `Jo Viaggio`
4. Click "Create"
5. Wait for project to be created (15 seconds)
6. Select your new project

**Option B - Use Existing Project:**
1. Click the project dropdown
2. Select your existing project

### Step 3: Enable Required APIs

**Navigate to:** APIs & Services → Library

**Enable these 2 APIs:**

1. **Maps JavaScript API**
   - Search for: "Maps JavaScript API"
   - Click on it
   - Click "Enable"
   - Wait for it to enable

2. **Places API**
   - Click "← Go back" or search again
   - Search for: "Places API"
   - Click on it
   - Click "Enable"
   - Wait for it to enable

### Step 4: Enable Billing (Required)

**⚠️ Don't worry - It's FREE for normal usage!**

Google gives you **$200 free credit per month**, which covers:
- 28,000+ map loads
- 40,000+ autocomplete requests
- Most small businesses never pay anything

**Steps:**
1. Go to: https://console.cloud.google.com/billing
2. Click "Link a Billing Account" or "Add Billing Account"
3. Enter payment information
4. Click "Submit and enable billing"

### Step 5: Create API Key

**Navigate to:** APIs & Services → Credentials

1. Click "Create Credentials" button at the top
2. Select "API Key"
3. A dialog appears with your key: `AIzaSyA...` (37 characters)
4. **COPY THIS KEY** - you'll need it in a moment
5. Click "Restrict Key" (recommended for security)

### Step 6: Restrict API Key (Recommended)

**On the API key details page:**

**Application restrictions:**
1. Select "HTTP referrers (web sites)"
2. Click "Add an item"
3. Enter: `localhost:*`
4. Click "Add an item" again
5. Enter: `127.0.0.1:*`
6. (Later add your production domain: `yourdomain.com/*`)

**API restrictions:**
1. Select "Restrict key"
2. From dropdown, select:
   - ✅ Maps JavaScript API
   - ✅ Places API
3. Click "Save" at the bottom

**Wait 2-3 minutes for changes to take effect**

---

## 🔥 Part 2: Add API Key to Firebase

### Step 1: Open Firebase Console

**URL:** https://console.firebase.google.com/

1. Select your project
2. Click "Firestore Database" in the left sidebar

### Step 2: Navigate to API Collection

**You should see collections like:**
- CarDetails
- Destinations
- FX
- API ← Click this one
- customerDetails

**If you don't see "API" collection:**
- Don't worry, you might need to create it
- Skip to "Option B" below

### Step 3: Add the API Key

**Option A - API Collection Exists:**

1. Click on `API` collection
2. You should see document: `GmailPass`
3. Click "Add Document" button
4. **Document ID:** Type `GoogleMapsKey` (or click "Auto-ID")
5. **Add field:**
   - Field name: `key` (lowercase, no quotes)
   - Field type: string
   - Field value: Paste your API key `AIzaSyA...`
6. Click "Save"

**Option B - API Collection Doesn't Exist:**

1. Click "Start collection"
2. **Collection ID:** `API`
3. Click "Next"
4. **Document ID:** `GoogleMapsKey`
5. **Add field:**
   - Field name: `key`
   - Field type: string  
   - Field value: Paste your API key
6. Click "Save"

### Step 4: Verify in Firebase

**Check your Firebase structure looks like:**

```
📁 API (collection)
  ├── 📄 GmailPass
  │   └── Pass: "your-gmail-password"
  │
  └── 📄 GoogleMapsKey
      └── key: "AIzaSyA..."
```

---

## ✅ Part 3: Test It

### Step 1: Refresh Your App

1. Go to your app in browser
2. Press `Ctrl + Shift + R` (hard refresh)
3. Or close and reopen the browser tab

### Step 2: Check Console

**Before:**
```
⚠️ No API key found in Firebase - Google Maps features will be disabled
```

**After:**
```
✅ Google Maps API key fetched successfully
```

### Step 3: Test Location Picker

1. Go to "Airport/Border Transfer" page
2. Click on "Pickup Location" field
3. Start typing a location (e.g., "Queen Alia")
4. **You should see:**
   - ✅ Dropdown with suggestions
   - ✅ Map loads below
   - ✅ Pin markers appear

---

## 🐛 Troubleshooting

### Problem: "This page can't load Google Maps correctly"

**Solution:**
- Billing is not enabled yet
- Go to: https://console.cloud.google.com/billing
- Enable billing (it's free for normal usage)

### Problem: "RefererNotAllowedMapError"

**Solution:**
- API key restrictions are too strict
- Go to Google Cloud Console → Credentials
- Click your API key
- Under "Application restrictions":
  - Make sure `localhost:*` is listed
- Click "Save"
- **Wait 2-3 minutes** for changes to propagate
- Refresh your app

### Problem: Still see warning in console

**Check these:**

1. **Is field name exactly "key"?**
   - In Firebase, field name must be lowercase `key`
   - Not `Key`, not `API_KEY`, just `key`

2. **Is API key correct?**
   - Should be 39 characters starting with `AIzaSy`
   - No spaces or quotes

3. **Did you refresh browser?**
   - Hard refresh: `Ctrl + Shift + R`
   - Or clear cache

4. **Is it in the right collection?**
   - Collection name: `API`
   - Document can be any name
   - Field name: `key`

### Problem: Map loads but autocomplete doesn't work

**Solution:**
- "Places API" might not be enabled
- Go to: https://console.cloud.google.com/apis/library
- Search: "Places API"
- Click "Enable"
- **Also check:** API key restrictions allow Places API

### Problem: Getting charged by Google

**This shouldn't happen unless you have VERY high traffic.**

Free tier includes:
- 28,000 map loads per month
- 40,000 autocomplete requests per month

To monitor usage:
1. Go to: https://console.cloud.google.com/apis/dashboard
2. Check your usage metrics
3. Set up budget alerts if concerned

---

## 📊 Visual Checklist

Use this to verify each step:

- [ ] Google Cloud project created/selected
- [ ] Maps JavaScript API enabled
- [ ] Places API enabled  
- [ ] Billing enabled (free tier)
- [ ] API key created
- [ ] API key copied
- [ ] API key restricted to localhost
- [ ] API key restricted to needed APIs only
- [ ] Firebase opened
- [ ] API collection found/created
- [ ] Document created with field `key`
- [ ] API key pasted (no spaces)
- [ ] Saved in Firebase
- [ ] Browser refreshed
- [ ] Warning gone from console
- [ ] Map loads in booking form
- [ ] Autocomplete works

---

## 🎯 Quick Reference

### Google Cloud Console URLs:
- Main: https://console.cloud.google.com/
- APIs Library: https://console.cloud.google.com/apis/library
- Credentials: https://console.cloud.google.com/apis/credentials
- Billing: https://console.cloud.google.com/billing

### Required APIs:
- Maps JavaScript API
- Places API

### Firebase Structure:
```
Collection: API
Document: (any name)
Field: key = "AIzaSyA..."
```

### API Key Format:
- Length: 39 characters
- Starts with: `AIzaSy`
- Example: `AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXX`

---

## 💡 Pro Tips

1. **Save your API key somewhere safe** (password manager)
2. **Set up usage alerts** in Google Cloud Console
3. **Restrict key properly** to prevent abuse
4. **Don't commit API key to GitHub** (it's in Firebase, not code)
5. **Monitor usage** monthly to ensure staying in free tier

---

## ✅ Done!

After completing this guide:
- ✅ Warning will disappear
- ✅ Map will load in forms
- ✅ Location autocomplete will work
- ✅ Better user experience

---

## Need More Help?

- **Detailed text guide:** [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md)
- **Quick fix:** [FIX_GOOGLE_MAPS_NOW.md](./FIX_GOOGLE_MAPS_NOW.md)
- **Troubleshooting:** [TROUBLESHOOTING.md](./TROUBLESHOOTING.md)

---

**Total time:** 5-10 minutes including wait times

**Difficulty:** Easy (just follow the steps)

**Cost:** $0 (stays free for normal usage)
