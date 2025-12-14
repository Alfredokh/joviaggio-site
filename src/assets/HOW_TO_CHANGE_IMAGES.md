# 📸 How to Change Images in Jo Viaggio App

All images in the Jo Viaggio transportation app are centrally managed in **one file** for easy updates.

## 🎯 Quick Start

To change any image in the app:

1. Open the file: `/assets/images.ts`
2. Find the image you want to change
3. Replace the URL or import path
4. Save the file ✅

That's it! All components automatically use the updated image.

---

## 📋 Available Images to Change

### 🎠 Hero Banner Slides (3 images)

Located in the `heroSlides` object:

```typescript
export const heroSlides = {
  petra: "URL_HERE",      // Slide 1: Petra, Jordan
  deadSea: "URL_HERE",    // Slide 2: Dead Sea
  airport: "URL_HERE",    // Slide 3: Airport Terminal
};
```

**Where they appear:** Rotating banner on homepage

---

### 👔 About Us Page Images (2 images)

Located in the `aboutImages` object:

```typescript
export const aboutImages = {
  fleetShowcase: "URL_HERE",        // Fleet showcase photo
  professionalDriver: "URL_HERE",   // Professional driver in uniform
};
```

**Where they appear:** About Us page content sections

---

### 🚗 Fleet Vehicle Images (5 images)

Located at the top of `/assets/images.ts` as imports:

```typescript
import sedanImg from "figma:asset/...";
import hyundaiStariaImg from "figma:asset/...";
import toyotaHiaceImg from "figma:asset/...";
import miniBusImg from "figma:asset/...";
import busShuttleImg from "figma:asset/...";
```

**Where they appear:** Our Fleet page vehicle cards

**Note:** These are Figma-imported images. To change them, you'll need to either:
- Import new designs from Figma
- Replace with your own hosted image URLs (see "Using Your Own Images" below)

---

### 🎨 Brand Logo

Located at the top of `/assets/images.ts`:

```typescript
import logoImg from "figma:asset/...";
```

**Where it appears:** Header, About Us page, Fleet page

---

## 🔄 3 Ways to Change Images

### Option 1: Keep Current Unsplash Images
- No change needed
- Free, professional stock photos
- Already optimized

### Option 2: Use New Unsplash Images
1. Go to [unsplash.com](https://unsplash.com)
2. Search for the image you want
3. Right-click on the image → "Copy image address"
4. Paste the URL in `/assets/images.ts`

Example:
```typescript
petra: "https://images.unsplash.com/photo-YOUR-NEW-IMAGE-ID"
```

### Option 3: Use Your Own Hosted Images
1. Upload your image to any hosting service:
   - Cloudinary
   - Imgur
   - AWS S3
   - Your own server
2. Get the direct image URL
3. Replace the URL in `/assets/images.ts`

Example:
```typescript
petra: "https://your-cdn.com/images/petra.jpg"
```

---

## 📝 Example: Changing a Hero Banner Image

**Before:**
```typescript
export const heroSlides = {
  petra: "https://images.unsplash.com/photo-1575650693902-8ead804c0732...",
  deadSea: "https://images.unsplash.com/photo-1560754685-497c3a780b56...",
  airport: "https://images.unsplash.com/photo-1758669246636-17a5f6d972ec...",
};
```

**After:**
```typescript
export const heroSlides = {
  petra: "https://your-server.com/my-custom-petra-photo.jpg",  // ← Changed!
  deadSea: "https://images.unsplash.com/photo-1560754685-497c3a780b56...",
  airport: "https://images.unsplash.com/photo-1758669246636-17a5f6d972ec...",
};
```

Save the file, and the new image appears immediately! 🎉

---

## ⚠️ Important Notes

1. **Image URLs must be direct links** to the image file (ending in .jpg, .png, etc.)
2. **Use HTTPS URLs** for security
3. **Optimize images** before uploading (recommended max: 2MB per image)
4. **Aspect ratios matter:**
   - Hero slides: Wide landscape (16:9 or wider)
   - About Us images: Flexible, but landscape works best
   - Fleet vehicles: Transparent backgrounds preferred

---

## 🔍 Finding Images in Components

If you need to see which component uses which image:

- **Hero slider images:** `HeroSlider.tsx` imports `heroSlides`
- **About Us images:** `AboutUs.tsx` imports `aboutImages`
- **Fleet images:** `OurFleet.tsx` imports `fleetImages`
- **Logo:** Used in `Header.tsx`, `AboutUs.tsx`, `OurFleet.tsx`

---

## 💡 Pro Tip

Keep your original image URLs commented out for easy rollback:

```typescript
export const heroSlides = {
  // Original: "https://images.unsplash.com/photo-1575650693902..."
  petra: "https://your-server.com/new-image.jpg",  // Current image
};
```

---

## 🆘 Troubleshooting

**Image not showing?**
- ✅ Check URL is accessible (open in browser)
- ✅ Verify URL starts with `https://`
- ✅ Confirm URL ends with image extension (.jpg, .png)
- ✅ Make sure quotes are properly closed

**Need help?**
Contact your developer or refer to `/assets/images.ts` for the complete image configuration.

---

Last updated: December 2024
