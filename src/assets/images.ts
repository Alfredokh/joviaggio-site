/**
 * CENTRALIZED IMAGE MANAGEMENT
 * ============================
 * 
 * All images used across the Jo Viaggio app are defined here.
 * To change any image in the future, simply edit the URL in this file.
 * 
 * HOW TO CHANGE IMAGES:
 * ---------------------
 * 1. Find the image you want to change below
 * 2. Replace the URL or import path
 * 3. Save the file - all components will automatically use the new image
 * 
 * IMAGE SOURCES:
 * --------------
 * - Unsplash URLs: Free stock photos (https://unsplash.com)
 * - figma:asset: Images imported from Figma designs
 * - Your own hosted images: Upload to any image hosting service and paste URL
 */

// ============================================
// FLEET VEHICLE IMAGES (from Figma imports)
// ============================================
import sedanImg from "./c9a35ecc366847c86639d34e6d5baa6e5f1bac83.png";
import hyundaiStariaImg from "./0155863c1680ea969cc21214aa73c3a52472eeac.png";
import toyotaHiaceImg from "./567509a66a9755e1e6f3f005cc3fc304ad937b1b.png";
import miniBusImg from "./41a0a6547051fca05f51311f20b643234d3b38fb.png";
import busShuttleImg from "./1af34d8991ac565642baa63bc6f8f49bf4b2520a.png";

// ============================================
// LOGO
// ============================================
import logoImg from "./b5618ef93696678e9e05a1d7e14e2b22cd7705eb.png";

// ============================================
// HERO BANNER SLIDES (3 rotating banner images)
// ============================================
export const heroSlides = {
  // Slide 1: Petra, Jordan - Ancient historical site
  petra: "https://images.unsplash.com/photo-1575650693902-8ead804c0732?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxQZXRyYSUyMEpvcmRhbiUyMGFuY2llbnR8ZW58MXx8fHwxNzY0ODQ1NzE3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  
  // Slide 2: Dead Sea - Famous Jordan landmark
  deadSea: "https://images.unsplash.com/photo-1560754685-497c3a780b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxEZWFkJTIwU2VhJTIwSXNyYWVsJTIwSm9yZGFufGVufDF8fHx8MTc2NDg0NTcxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  
  // Slide 3: Airport Terminal - Modern airport facility
  airport: "https://images.unsplash.com/photo-1758669246636-17a5f6d972ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhaXJwb3J0JTIwdGVybWluYWwlMjBtb2Rlcm58ZW58MXx8fHwxNzY0NzkyNTQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ============================================
// ABOUT US PAGE IMAGES
// ============================================
export const aboutImages = {
  // Fleet showcase image
  fleetShowcase: "https://images.unsplash.com/photo-1760465066570-6c2261f851e6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2ZWhpY2xlJTIwZmxlZXR8ZW58MXx8fHwxNzY0ODQ1NzE4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
  
  // Professional driver in uniform
  professionalDriver: "https://images.unsplash.com/photo-1749813391302-063526b5d0d0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBkcml2ZXIlMjB1bmlmb3JtfGVufDF8fHx8MTc2NDg0NTcxOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
};

// ============================================
// FLEET VEHICLE IMAGES COLLECTION
// ============================================
export const fleetImages = {
  sedan: sedanImg,
  van: hyundaiStariaImg,
  miniBus: toyotaHiaceImg,
  largeShuttle: miniBusImg,
  coaster: busShuttleImg,
};

// ============================================
// BRAND ASSETS
// ============================================
export const brandAssets = {
  logo: logoImg,
};

// ============================================
// QUICK REFERENCE GUIDE
// ============================================
// To change the hero banner images: Edit heroSlides object above
// To change about us images: Edit aboutImages object above
// To change fleet vehicle images: Replace the figma:asset import at the top
// To change the logo: Replace the logoImg import at the top
