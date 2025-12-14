/**
 * Test Script for Jo Viaggio Email API
 * 
 * Usage:
 * 1. Set your backend URL below
 * 2. Run: node test-email.js
 */

const BACKEND_URL = process.env.BACKEND_URL || 'http://localhost:3001/api/send-email';
const TEST_EMAIL = process.env.TEST_EMAIL || 'your-email@example.com';

async function testEmailAPI() {
  console.log('🧪 Testing Jo Viaggio Email API...\n');
  console.log(`Backend URL: ${BACKEND_URL}`);
  console.log(`Test Email: ${TEST_EMAIL}\n`);

  try {
    // Test 1: Simple text email
    console.log('Test 1: Sending simple test email...');
    const response1 = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: TEST_EMAIL,
        subject: 'Jo Viaggio - Test Email',
        html: '<h1>Test Email</h1><p>If you receive this, the email API is working!</p>',
      }),
    });

    const result1 = await response1.json();
    
    if (result1.success) {
      console.log('✅ Test 1 PASSED - Simple email sent successfully');
      console.log(`   Message ID: ${result1.messageId}\n`);
    } else {
      console.log('❌ Test 1 FAILED');
      console.log(`   Error: ${JSON.stringify(result1)}\n`);
    }

    // Test 2: Booking confirmation email (customer)
    console.log('Test 2: Sending booking confirmation email...');
    const bookingHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
        <div style="background: linear-gradient(135deg, #f97316 0%, #ec4899 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0;">Booking Confirmation</h1>
        </div>
        <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
          <p>Dear Test Customer,</p>
          <p>Thank you for choosing Jo Viaggio! This is a test booking confirmation.</p>
          <h2 style="color: #f97316;">Booking Details</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 0; font-weight: bold;">Service Type:</td>
              <td style="padding: 10px 0;">Airport Drop Off</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 0; font-weight: bold;">Vehicle:</td>
              <td style="padding: 10px 0;">Sedan</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 0; font-weight: bold;">Amount:</td>
              <td style="padding: 10px 0; color: #16a34a; font-weight: bold;">25 JOD</td>
            </tr>
          </table>
          <p style="margin-top: 20px;">Thank you for choosing Jo Viaggio!</p>
        </div>
      </div>
    `;

    const response2 = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: TEST_EMAIL,
        subject: 'Booking Confirmation - Jo Viaggio',
        html: bookingHtml,
      }),
    });

    const result2 = await response2.json();
    
    if (result2.success) {
      console.log('✅ Test 2 PASSED - Booking email sent successfully');
      console.log(`   Message ID: ${result2.messageId}\n`);
    } else {
      console.log('❌ Test 2 FAILED');
      console.log(`   Error: ${JSON.stringify(result2)}\n`);
    }

    // Test 3: Admin notification email
    console.log('Test 3: Sending admin notification email...');
    const adminHtml = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
        <div style="background: linear-gradient(135deg, #f97316 0%, #ec4899 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
          <h1 style="color: white; margin: 0;">New Booking Request</h1>
        </div>
        <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px;">
          <h2 style="color: #f97316;">Customer Information</h2>
          <table style="width: 100%; border-collapse: collapse;">
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 0; font-weight: bold;">Name:</td>
              <td style="padding: 10px 0;">Test Customer</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 0; font-weight: bold;">Email:</td>
              <td style="padding: 10px 0;">test@example.com</td>
            </tr>
            <tr style="border-bottom: 1px solid #eee;">
              <td style="padding: 10px 0; font-weight: bold;">Phone:</td>
              <td style="padding: 10px 0;">+962-123-456-789</td>
            </tr>
          </table>
          <h2 style="color: #f97316; margin-top: 20px;">Service Details</h2>
          <p>Service Type: Airport Transfer</p>
          <p>Amount: <strong style="color: #16a34a;">25 JOD</strong></p>
        </div>
      </div>
    `;

    const response3 = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        to: 'sales@joviaggio.com',
        subject: 'New Booking Request - Test Customer',
        html: adminHtml,
      }),
    });

    const result3 = await response3.json();
    
    if (result3.success) {
      console.log('✅ Test 3 PASSED - Admin email sent successfully');
      console.log(`   Message ID: ${result3.messageId}\n`);
    } else {
      console.log('❌ Test 3 FAILED');
      console.log(`   Error: ${JSON.stringify(result3)}\n`);
    }

    // Summary
    console.log('\n📊 Test Summary:');
    const allPassed = result1.success && result2.success && result3.success;
    
    if (allPassed) {
      console.log('✅ All tests passed! Email API is working correctly.');
      console.log(`\n📧 Check your inbox at ${TEST_EMAIL} for test emails.`);
      console.log('📧 Check sales@joviaggio.com for admin notification.\n');
    } else {
      console.log('❌ Some tests failed. Please check the configuration.');
      console.log('\nTroubleshooting:');
      console.log('1. Verify GMAIL_PASS is set correctly in environment variables');
      console.log('2. Check that the backend is running and accessible');
      console.log('3. Review backend logs for detailed error messages\n');
    }

  } catch (error) {
    console.error('\n❌ Error running tests:', error.message);
    console.log('\nPossible issues:');
    console.log('1. Backend is not running or not accessible');
    console.log('2. BACKEND_URL is incorrect');
    console.log('3. Network connection issues');
    console.log('\nCurrent settings:');
    console.log(`  BACKEND_URL: ${BACKEND_URL}`);
    console.log(`  TEST_EMAIL: ${TEST_EMAIL}\n`);
  }
}

// Run tests
testEmailAPI();
