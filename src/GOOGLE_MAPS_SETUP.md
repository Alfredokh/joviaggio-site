# Google Maps API Setup for Jo Viaggio

## ⚠️ "No API key found in Firebase"

This warning appears because the Google Maps API key hasn't been added to Firebase yet. This is **optional** but recommended for the location picker to work.

---

## 🗺️ Quick Fix (5 minutes)

### Step 1: Get Google Maps API Key

1. **Go to Google Cloud Console:**
   - https://console.cloud.google.com/

2. **Create/Select Project:**
   - Create new project or select existing one
   - Name it "Jo Viaggio" or similar

3. **Enable Required APIs:**
   - Go to "APIs & Services" → "Library"
   - Search and enable these APIs:
     - ✅ Maps JavaScript API
     - ✅ Places API
     - ✅ Geocoding API

4. **Create API Key:**
   - Go to "APIs & Services" → "Credentials"
   - Click "Create Credentials" → "API Key"
   - Copy the API key (looks like: `AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXX`)

5. **Restrict API Key (Recommended):**
   - Click on your API key
   - Under "Application restrictions":
     - Select "HTTP referrers (web sites)"
     - Add your domains:
       - `localhost:*` (for development)
       - `your-production-domain.com/*`
   - Under "API restrictions":
     - Select "Restrict key"
     - Select only the APIs you enabled above
   - Click "Save"

### Step 2: Add to Firebase

1. **Open Firebase Console:**
   - https://console.firebase.google.com/

2. **Go to Firestore Database:**
   - Select your project
   - Click "Firestore Database" in left menu

3. **Navigate to API Collection:**
   - Click on `API` collection
   - If it doesn't exist, create it

4. **Add the API Key:**
   - Create a new document (or edit existing)
   - Document ID: Any name (e.g., "GoogleMapsConfig")
   - Add field:
     - **Field name:** `key`
     - **Type:** string
     - **Value:** Your Google Maps API key
   - Click "Save"

### Step 3: Verify

1. **Refresh your app** in the browser
2. **Check console** - the warning should be gone
3. **Test location picker:**
   - Go to booking form
   - Click on the location input
   - Try searching for a location in Jordan
   - Map should load and show results

---

## 🎯 Expected Firebase Structure

```
Firestore Database
├── API (collection)
│   ├── GoogleMapsConfig (document) [or any name]
│   │   └── key: "AIzaSyDXXXXXXXXXXXXXXXXXXXXXXXXXXXX"
│   │
│   └── GmailPass (document)
│       └── Pass: "your-gmail-app-password"
│
├── CarDetails (collection)
│   └── [your car documents]
│
├── Destinations (collection)
│   └── [your destinations]
│
├── FX (collection)
│   └── [currency rates]
│
└── customerDetails (collection)
    └── [customer submissions]
```

---

## ✅ Testing Google Maps

After adding the key:

1. **Open Airport/Border Transfer booking page**
2. **Click on "Pickup Location" input**
3. **Type a location** (e.g., "Queen Alia Airport")
4. **Should see:**
   - ✅ Autocomplete dropdown with suggestions
   - ✅ Map loads when you select a location
   - ✅ Marker appears on the map
   - ✅ No warning in console

---

## 🐛 Troubleshooting

### Warning still appears?

1. **Check Firestore:**
   - Field name is exactly `key` (lowercase)
   - Value is your actual API key
   - No extra spaces

2. **Check API key is valid:**
   - Try it in browser:
   ```
   https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY
   ```
   - Should load without errors

3. **Check APIs are enabled:**
   - Maps JavaScript API ✅
   - Places API ✅
   - Geocoding API ✅

### "This page can't load Google Maps correctly"?

**Billing not enabled:**
- Google Maps requires billing account
- Don't worry - they have generous free tier
- Go to: https://console.cloud.google.com/billing
- Enable billing (free $200/month credit)

### "RefererNotAllowedMapError"?

**API key restrictions too strict:**
- Go to Google Cloud Console → Credentials
- Edit your API key
- Under "Application restrictions":
  - Add `localhost:*`
  - Add your production domain
- Save and wait a few minutes

### Locations only showing Jordan?

**This is intentional!** The app is configured to only show locations within Jordan. This is by design.

---

## 💰 Google Maps Pricing

**Free Tier:**
- $200 free credit per month
- Covers approximately:
  - 28,000 map loads
  - 40,000 autocomplete requests
  - 100,000 geocoding requests

**For most small businesses, this is FREE.**

---

## 🔒 Security Best Practices

1. **✅ DO:**
   - Restrict API key to your domains
   - Restrict API key to only needed APIs
   - Monitor usage in Google Cloud Console
   - Set up usage quotas/alerts

2. **❌ DON'T:**
   - Share your API key publicly
   - Commit API key to GitHub (it's in Firebase, not code)
   - Leave API key unrestricted
   - Enable unnecessary APIs

---

## ℹ️ Is Google Maps Required?

**No!** The app will work without it, but:

**Without Google Maps:**
- ❌ Location picker won't show map
- ❌ Autocomplete won't suggest locations
- ✅ Users can still type addresses manually
- ✅ Forms will still submit
- ✅ Emails will still send

**With Google Maps:**
- ✅ Interactive map for location selection
- ✅ Autocomplete suggestions
- ✅ Better user experience
- ✅ Accurate coordinates for routing

---

## 🎉 Done!

After adding the Google Maps API key to Firebase:
- ✅ Warning will disappear
- ✅ Map will load in booking forms
- ✅ Autocomplete will work
- ✅ Full functionality enabled

---

## 📝 Summary Checklist

- [ ] Google Cloud project created
- [ ] Maps JavaScript API enabled
- [ ] Places API enabled
- [ ] Geocoding API enabled
- [ ] API key created
- [ ] API key restricted (recommended)
- [ ] Billing enabled (required by Google)
- [ ] API key added to Firebase `API` collection
- [ ] Field name is `key`
- [ ] App refreshed
- [ ] Warning gone
- [ ] Location picker tested and working

---

## Need Help?

If you're stuck:
1. Check that the field name is exactly `key` (lowercase)
2. Verify the API key is valid (copy/paste carefully)
3. Make sure required APIs are enabled
4. Wait a few minutes after making changes
5. Refresh your browser (hard refresh: Ctrl+Shift+R)

The warning is harmless - the app works fine without Google Maps, you just won't have the interactive map and autocomplete features.
