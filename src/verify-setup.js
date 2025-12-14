/**
 * Setup Verification Script for Jo Viaggio
 * Run this to check if your environment is configured correctly
 * 
 * Usage: node verify-setup.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 Jo Viaggio Setup Verification\n');
console.log('='.repeat(50));

let allGood = true;

// Check 1: Frontend .env file
console.log('\n1️⃣  Checking frontend .env file...');
const frontendEnvPath = path.join(__dirname, '.env');
if (fs.existsSync(frontendEnvPath)) {
  const envContent = fs.readFileSync(frontendEnvPath, 'utf8');
  if (envContent.includes('VITE_EMAIL_API_URL')) {
    const match = envContent.match(/VITE_EMAIL_API_URL=(.+)/);
    if (match && match[1] && !match[1].includes('your-')) {
      console.log('   ✅ Frontend .env exists and configured');
      console.log(`   📝 Email API URL: ${match[1].trim()}`);
    } else {
      console.log('   ⚠️  Frontend .env exists but needs configuration');
      console.log('   ➡️  Edit .env and set VITE_EMAIL_API_URL');
      allGood = false;
    }
  } else {
    console.log('   ❌ VITE_EMAIL_API_URL not found in .env');
    allGood = false;
  }
} else {
  console.log('   ❌ Frontend .env file not found');
  console.log('   ➡️  Copy .env.example to .env');
  allGood = false;
}

// Check 2: Backend .env file
console.log('\n2️⃣  Checking backend .env file...');
const backendEnvPath = path.join(__dirname, 'backend', '.env');
if (fs.existsSync(backendEnvPath)) {
  const envContent = fs.readFileSync(backendEnvPath, 'utf8');
  if (envContent.includes('GMAIL_PASS')) {
    const match = envContent.match(/GMAIL_PASS=(.+)/);
    if (match && match[1] && !match[1].includes('your-')) {
      console.log('   ✅ Backend .env exists and configured');
      const passLength = match[1].trim().length;
      console.log(`   📝 Gmail password length: ${passLength} characters`);
      if (passLength !== 16) {
        console.log('   ⚠️  Gmail App Password should be 16 characters');
      }
    } else {
      console.log('   ⚠️  Backend .env exists but needs Gmail password');
      console.log('   ➡️  Edit backend/.env and set GMAIL_PASS');
      allGood = false;
    }
  } else {
    console.log('   ❌ GMAIL_PASS not found in backend/.env');
    allGood = false;
  }
} else {
  console.log('   ❌ Backend .env file not found');
  console.log('   ➡️  Copy backend/.env.example to backend/.env');
  allGood = false;
}

// Check 3: Backend dependencies
console.log('\n3️⃣  Checking backend dependencies...');
const nodeModulesPath = path.join(__dirname, 'backend', 'node_modules');
if (fs.existsSync(nodeModulesPath)) {
  console.log('   ✅ Backend dependencies installed');
} else {
  console.log('   ❌ Backend dependencies not installed');
  console.log('   ➡️  Run: cd backend && npm install');
  allGood = false;
}

// Check 4: Required files
console.log('\n4️⃣  Checking required files...');
const requiredFiles = [
  'services/emailService.ts',
  'firebase/services.ts',
  'backend/email-api.js',
  'backend/package.json',
];

let filesOk = true;
for (const file of requiredFiles) {
  const filePath = path.join(__dirname, file);
  if (!fs.existsSync(filePath)) {
    console.log(`   ❌ Missing: ${file}`);
    filesOk = false;
    allGood = false;
  }
}
if (filesOk) {
  console.log('   ✅ All required files present');
}

// Check 5: Firebase configuration info
console.log('\n5️⃣  Firebase Configuration (manual check required)');
console.log('   📋 You need to verify these in Firebase Console:');
console.log('   ');
console.log('   Collection: API');
console.log('   Document: GmailPass');
console.log('   Field: Pass = your-gmail-app-password');
console.log('   ');
console.log('   Collection: API');
console.log('   Document: (any name)');
console.log('   Field: key = your-google-maps-api-key');

// Summary
console.log('\n' + '='.repeat(50));
if (allGood) {
  console.log('\n✅ Setup looks good! Next steps:\n');
  console.log('1. Verify Firebase configuration (see above)');
  console.log('2. Start backend: cd backend && npm start');
  console.log('3. Start frontend: npm run dev');
  console.log('4. Test: Fill out contact form and check emails\n');
} else {
  console.log('\n⚠️  Setup incomplete. Please fix the issues above.\n');
  console.log('Quick fixes:');
  console.log('• Frontend .env: Set VITE_EMAIL_API_URL');
  console.log('• Backend .env: Set GMAIL_PASS (16-char App Password)');
  console.log('• Install backend deps: cd backend && npm install');
  console.log('\nFor help, see QUICK_START.md\n');
}

console.log('='.repeat(50) + '\n');
