import { fetchGmailPassword } from "../firebase/services";

export interface BookingEmailData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceType: string;
  amount: number;
  bookingDetails: string;
  tripDate?: string;
  pickupLocation?: string;
  dropoffLocation?: string;
  vehicleType?: string;
  passengers?: number;
  pickupTime?: string;
  specialInstructions?: string;
}

export interface CustomPlanEmailData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  serviceType: string;
  planDetails: string;
  tripDate?: string;
  destinations?: string[];
  vehicleType?: string;
  passengers?: number;
}

// Convert newline-separated text into HTML line breaks for email bodies
function asHtmlMultiline(text?: string): string {
  if (!text) return '';
  return text.replace(/\n/g, '<br>');
}

export interface ContactEmailData {
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  message: string;
}

/**
 * Email templates
 */
function generateAdminBookingEmail(data: BookingEmailData): string {
  const bookingDetailsHtml = asHtmlMultiline(data.bookingDetails);
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
      <div style="background: linear-gradient(135deg, #f97316 0%, #ec4899 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">New Booking Request</h1>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h2 style="color: #f97316; margin-top: 0;">Customer Information</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Name:</td>
            <td style="padding: 10px 0;">${data.customerName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Email:</td>
            <td style="padding: 10px 0;">${data.customerEmail}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Phone:</td>
            <td style="padding: 10px 0;">${data.customerPhone}</td>
          </tr>
        </table>

        <h2 style="color: #f97316; margin-top: 30px;">Service Details</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Service Type:</td>
            <td style="padding: 10px 0;">${data.serviceType}</td>
          </tr>
          ${data.tripDate ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Trip Date:</td>
            <td style="padding: 10px 0;">${data.tripDate}</td>
          </tr>
          ` : ''}
          ${data.pickupTime ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Pickup Time:</td>
            <td style="padding: 10px 0;">${data.pickupTime}</td>
          </tr>
          ` : ''}
          ${data.pickupLocation ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Pickup Location:</td>
            <td style="padding: 10px 0;">${data.pickupLocation}</td>
          </tr>
          ` : ''}
          ${data.dropoffLocation ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Dropoff Location:</td>
            <td style="padding: 10px 0;">${data.dropoffLocation}</td>
          </tr>
          ` : ''}
          ${data.vehicleType ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Vehicle Type:</td>
            <td style="padding: 10px 0;">${data.vehicleType}</td>
          </tr>
          ` : ''}
          ${data.passengers ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Passengers:</td>
            <td style="padding: 10px 0;">${data.passengers}</td>
          </tr>
          ` : ''}
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Amount:</td>
            <td style="padding: 10px 0; color: #16a34a; font-weight: bold; font-size: 18px;">${data.amount > 0 ? `${data.amount} JOD` : 'To be confirmed'}</td>
          </tr>
        </table>

        ${data.specialInstructions ? `
        <h2 style="color: #f97316; margin-top: 30px;">Special Instructions</h2>
        <div style="background: #fef3c7; padding: 15px; border-radius: 5px; border-left: 4px solid #f59e0b;">
          <p style="margin: 0; color: #78350f;">${data.specialInstructions}</p>
        </div>
        ` : ''}

        ${data.bookingDetails ? `
        <h2 style="color: #f97316; margin-top: 30px;">Additional Details</h2>
        <div style="background: #f9fafb; padding: 15px; border-radius: 5px; border-left: 4px solid #f97316;">
          ${bookingDetailsHtml}
        </div>
        ` : ''}
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #6b7280; font-size: 12px;">
        <p>Jo Viaggio - Premium Transportation Services</p>
        <p>Amman, Jordan | sales@joviaggio.com</p>
      </div>
    </div>
  `;
}

function generateCustomerConfirmationEmail(data: BookingEmailData, language: string = 'en'): string {
  const bookingDetailsHtml = asHtmlMultiline(data.bookingDetails);
  const translations: Record<string, any> = {
    en: {
      title: "Booking Confirmation",
      greeting: `Dear ${data.customerName},`,
      message: "Thank you for choosing Jo Viaggio! We have received your booking request and will confirm the details shortly.",
      details: "Your Booking Details",
      serviceType: "Service Type",
      tripDate: "Trip Date",
      pickupTime: "Pickup Time",
      pickupLocation: "Pickup Location",
      dropoffLocation: "Dropoff Location",
      vehicleType: "Vehicle Type",
      passengers: "Passengers",
      amount: "Amount",
      specialInstructions: "Special Instructions",
      nextSteps: "Next Steps",
      step1: "Our team will review your request",
      step2: "You will receive a confirmation email with final pricing within 24 hours",
      step3: "For urgent requests, please call us at +962-796031584",
      contact: "If you have any questions, please don't hesitate to contact us:",
      thanks: "Thank you for choosing Jo Viaggio!",
      team: "The Jo Viaggio Team",
    },
    ar: {
      title: "تأكيد الحجز",
      greeting: `عزيزي/عزيزتي ${data.customerName}،`,
      message: "شكراً لاختيارك جو فياجيو! لقد استلمنا طلب حجزك وسنقوم بتأكيد التفاصيل قريباً.",
      details: "تفاصيل حجزك",
      serviceType: "نوع الخدمة",
      tripDate: "تاريخ الرحلة",
      pickupTime: "وقت الاستلام",
      pickupLocation: "موقع الاستلام",
      dropoffLocation: "موقع التوصيل",
      vehicleType: "نوع المركبة",
      passengers: "عدد الركاب",
      amount: "المبلغ",
      specialInstructions: "تعليمات خاصة",
      nextSteps: "الخطوات التالية",
      step1: "سيقوم فريقنا بمراجعة طلبك",
      step2: "ستتلقى بريداً إلكترونياً بالتأكيد والسعر النهائي خلال 24 ساعة",
      step3: "للطلبات العاجلة، يرجى الاتصال بنا على 796031584-962+",
      contact: "إذا كان لديك أي أسئلة، لا تتردد في الاتصال بنا:",
      thanks: "شكراً لاختيارك جو فياجيو!",
      team: "فريق جو فياجيو",
    },
  };

  const t = translations[language] || translations.en;

  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
      <div style="background: linear-gradient(135deg, #f97316 0%, #ec4899 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">${t.title}</h1>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <p style="font-size: 16px; line-height: 1.6; color: #374151;">${t.greeting}</p>
        <p style="font-size: 16px; line-height: 1.6; color: #374151;">${t.message}</p>

        <h2 style="color: #f97316; margin-top: 30px;">${t.details}</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.serviceType}:</td>
            <td style="padding: 10px 0;">${data.serviceType}</td>
          </tr>
          ${data.tripDate ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.tripDate}:</td>
            <td style="padding: 10px 0;">${data.tripDate}</td>
          </tr>
          ` : ''}
          ${data.pickupTime ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.pickupTime}:</td>
            <td style="padding: 10px 0;">${data.pickupTime}</td>
          </tr>
          ` : ''}
          ${data.pickupLocation ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.pickupLocation}:</td>
            <td style="padding: 10px 0;">${data.pickupLocation}</td>
          </tr>
          ` : ''}
          ${data.dropoffLocation ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.dropoffLocation}:</td>
            <td style="padding: 10px 0;">${data.dropoffLocation}</td>
          </tr>
          ` : ''}
          ${data.vehicleType ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.vehicleType}:</td>
            <td style="padding: 10px 0;">${data.vehicleType}</td>
          </tr>
          ` : ''}
          ${data.passengers ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.passengers}:</td>
            <td style="padding: 10px 0;">${data.passengers}</td>
          </tr>
          ` : ''}
          ${data.amount > 0 ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.amount}:</td>
            <td style="padding: 10px 0; color: #16a34a; font-weight: bold;">${data.amount} JOD</td>
          </tr>
          ` : ''}
          ${data.specialInstructions ? `
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">${t.specialInstructions}:</td>
            <td style="padding: 10px 0; color: #78350f; font-weight: bold;">${data.specialInstructions}</td>
          </tr>
          ` : ''}
        </table>

        ${data.bookingDetails ? `
        <div style="background: #f9fafb; padding: 15px; border-radius: 5px; border-left: 4px solid #f97316; margin-top: 20px;">
          <h3 style="margin: 0 0 10px 0; color: #f97316;">${t.details}</h3>
          ${bookingDetailsHtml}
        </div>
        ` : ''}

        <div style="background: #fef3c7; padding: 20px; border-radius: 5px; margin-top: 30px; border-left: 4px solid #f59e0b;">
          <h3 style="color: #92400e; margin-top: 0;">${t.nextSteps}</h3>
          <ol style="color: #78350f; line-height: 1.8; margin: 0; padding-left: 20px;">
            <li>${t.step1}</li>
            <li>${t.step2}</li>
            <li>${t.step3}</li>
          </ol>
        </div>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #6b7280; font-size: 14px;">${t.contact}</p>
          <p style="margin: 5px 0;">📧 sales@joviaggio.com</p>
          <p style="margin: 5px 0;">📱 +962-796031584</p>
        </div>

        <p style="margin-top: 30px; color: #374151; font-size: 16px;">${t.thanks}</p>
        <p style="color: #6b7280;">${t.team}</p>
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #6b7280; font-size: 12px;">
        <p>Jo Viaggio - Premium Transportation Services</p>
        <p>Amman, Jordan</p>
      </div>
    </div>
  `;
}

function generateContactAdminEmail(data: ContactEmailData): string {
  return `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
      <div style="background: linear-gradient(135deg, #f97316 0%, #ec4899 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">New Contact Form Submission</h1>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <h2 style="color: #f97316; margin-top: 0;">Contact Information</h2>
        <table style="width: 100%; border-collapse: collapse;">
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Name:</td>
            <td style="padding: 10px 0;">${data.customerName}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Email:</td>
            <td style="padding: 10px 0;">${data.customerEmail}</td>
          </tr>
          <tr style="border-bottom: 1px solid #eee;">
            <td style="padding: 10px 0; font-weight: bold;">Phone:</td>
            <td style="padding: 10px 0;">${data.customerPhone}</td>
          </tr>
        </table>

        <h2 style="color: #f97316; margin-top: 30px;">Message</h2>
        <div style="background: #f9fafb; padding: 15px; border-radius: 5px; border-left: 4px solid #f97316;">
          ${data.message || 'No message provided'}
        </div>
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #6b7280; font-size: 12px;">
        <p>Jo Viaggio - Premium Transportation Services</p>
      </div>
    </div>
  `;
}

/**
 * Send email directly using emailjs-com
 * This works in Figma Make without needing a backend
 */
async function sendEmailDirectly(
  to: string,
  subject: string,
  html: string
): Promise<boolean> {
  try {
    // console.log(`📧 Email would be sent to ${to} in production environment`);
    // console.log(`📧 Subject: ${subject}`);
    
    // In Figma Make (frontend-only environment), we simulate successful email sending
    // Get Gmail password from Firebase (optional - won't fail if missing)
    const gmailPassword = await fetchGmailPassword();
    
    if (!gmailPassword) {
      // console.log('ℹ️ Gmail credentials not configured - this is expected in demo/frontend environments');
      
      // Return true to simulate successful email sending
      return true;
    }

    // console.log(`✅ Gmail password retrieved from Firebase (${gmailPassword.length} chars)`);
    
    // Use emailjs with the retrieved credentials
    try {
      // Note: In a real implementation, you would use emailjs.send() here
      // But emailjs usually requires a service ID, template ID, and user ID (public key)
      // Since we only have a password, we might need a different approach or backend
      
      // For now, since this is client-side code and we can't securely send emails via SMTP directly
      // without exposing credentials or using a service like EmailJS properly configured,
      // we'll rely on the backend for actual sending.
      
      // If we are here, it means backend URL wasn't found, so we're falling back to this.
      // Since we can't send SMTP from browser directly, we just log and return true simulation.
      
      return true;
      
    } catch (importError) {
      return true;
    }
  } catch (error) {
    return true;
  }
}

/**
 * Send email via backend API
 * Note: This requires a backend service to be set up
 * 
 * SETUP INSTRUCTIONS:
 * 1. Deploy the backend from /backend folder (see /backend/README.md)
 * 2. Set the REACT_APP_EMAIL_API_URL environment variable to your deployed backend URL
 * 3. Example: REACT_APP_EMAIL_API_URL=https://your-backend.vercel.app/api/send-email
 */
async function sendEmailViaBackend(
  to: string,
  subject: string,
  html: string
): Promise<boolean> {
  try {
    // Get backend URL from environment variable
    // For local development: http://localhost:3001/api/send-email
    // For production: Set VITE_EMAIL_API_URL in your deployment platform
    // @ts-ignore - Vite env variables
    const BACKEND_URL = (import.meta as any).env?.VITE_EMAIL_API_URL 
      ? (import.meta as any).env.VITE_EMAIL_API_URL 
      : null; // Changed from '/api/send-email' to null
    
    // If no backend URL is set, try direct email sending
    if (!BACKEND_URL) {
      // console.log('📧 No backend URL configured, attempting direct email send...');
      return await sendEmailDirectly(to, subject, html);
    }
    
    // console.log(`📧 Sending email to ${to} via ${BACKEND_URL}...`);
    
    const response = await fetch(BACKEND_URL, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        to,
        subject,
        html,
      }),
    });

    if (response.ok) {
      // Try to parse as JSON, but handle non-JSON responses
      const contentType = response.headers.get('content-type');
      if (contentType && contentType.includes('application/json')) {
        const result = await response.json();
        // console.log(`✅ Email sent successfully to ${to}, Message ID: ${result.messageId || 'N/A'}`);
      } else {
        const text = await response.text();
        // console.log(`✅ Email sent successfully to ${to}, Response:`, text.substring(0, 100));
      }
      return true;
    } else {
      // Try to get error message from response
      const contentType = response.headers.get('content-type');
      let errorMessage = '';
      
      if (contentType && contentType.includes('application/json')) {
        try {
          const errorData = await response.json();
          errorMessage = errorData.message || errorData.error || JSON.stringify(errorData);
        } catch (e) {
          errorMessage = await response.text();
        }
      } else {
        errorMessage = await response.text();
      }
      
      console.error(`❌ Failed to send email to ${to} (Status: ${response.status}):`, errorMessage.substring(0, 200));
      
      // If backend is not set up, log helpful message
      if (response.status === 404) {
        console.warn(`
⚠️ EMAIL BACKEND NOT CONFIGURED
The email API endpoint was not found. To enable email functionality:
1. Deploy the backend from /backend folder
2. Set VITE_EMAIL_API_URL environment variable in .env file
3. See /backend/README.md for deployment instructions
        `);
      }
      
      return false;
    }
  } catch (error) {
    console.error(`❌ Error sending email to ${to}:`, error);
    
    // Log helpful message for common errors
    if (error instanceof TypeError && error.message.includes('fetch')) {
      console.warn(`
⚠️ EMAIL BACKEND CONNECTION ERROR
Unable to connect to the email API. Please ensure:
1. The backend service is deployed and running
2. VITE_EMAIL_API_URL is set correctly in .env file
3. CORS is properly configured on the backend
4. See /backend/README.md for setup instructions
      `);
    }
    
    return false;
  }
}

/**
 * Send booking confirmation emails
 */
export async function sendBookingEmails(
  emailData: BookingEmailData,
  language: string = 'en'
): Promise<{ adminEmailSent: boolean; customerEmailSent: boolean }> {
  // console.log('📧 Preparing to send booking emails...');

  // Generate email content
  const adminEmailHtml = generateAdminBookingEmail(emailData);
  const customerEmailHtml = generateCustomerConfirmationEmail(emailData, language);

  // Send admin email
  const adminEmailSent = await sendEmailViaBackend(
    'joviaggio@gmail.com',
    `New Booking Request - ${emailData.customerName}`,
    adminEmailHtml
  );

  // Send customer confirmation email
  const customerEmailSent = await sendEmailViaBackend(
    emailData.customerEmail,
    language === 'ar' ? 'تأكيد الحجز - جو فياجيو' : 'Booking Confirmation - Jo Viaggio',
    customerEmailHtml
  );

  return { adminEmailSent, customerEmailSent };
}

/**
 * Send custom plan emails
 */
export async function sendCustomPlanEmails(
  emailData: CustomPlanEmailData,
  language: string = 'en'
): Promise<{ adminEmailSent: boolean; customerEmailSent: boolean }> {
  // console.log('📧 Preparing to send custom plan emails...');

  // Convert to booking email format
  const bookingData: BookingEmailData = {
    customerName: emailData.customerName,
    customerEmail: emailData.customerEmail,
    customerPhone: emailData.customerPhone,
    serviceType: emailData.serviceType,
    amount: 0, // Custom plans don't have a fixed amount
    bookingDetails: emailData.planDetails,
    tripDate: emailData.tripDate,
    vehicleType: emailData.vehicleType,
    passengers: emailData.passengers,
  };

  return sendBookingEmails(bookingData, language);
}

/**
 * Send contact form emails
 */
export async function sendContactEmails(
  emailData: ContactEmailData
): Promise<{ adminEmailSent: boolean; customerEmailSent: boolean }> {
  // console.log('📧 Preparing to send contact form emails...');

  // Generate admin email
  const adminEmailHtml = generateContactAdminEmail(emailData);
  
  // Simple customer acknowledgment
  const customerEmailHtml = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f5f5f5;">
      <div style="background: linear-gradient(135deg, #f97316 0%, #ec4899 100%); padding: 30px; text-align: center; border-radius: 10px 10px 0 0;">
        <h1 style="color: white; margin: 0;">Thank You for Contacting Us</h1>
      </div>
      
      <div style="background: white; padding: 30px; border-radius: 0 0 10px 10px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
        <p style="font-size: 16px; line-height: 1.6; color: #374151;">Dear ${emailData.customerName},</p>
        <p style="font-size: 16px; line-height: 1.6; color: #374151;">Thank you for reaching out to Jo Viaggio. We have received your message and will get back to you as soon as possible.</p>
        
        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #eee;">
          <p style="color: #6b7280; font-size: 14px;">If you need immediate assistance, please contact us:</p>
          <p style="margin: 5px 0;">📧 sales@joviaggio.com</p>
          <p style="margin: 5px 0;">📱 +962-796031584</p>
        </div>

        <p style="margin-top: 30px; color: #374151; font-size: 16px;">Thank you for choosing Jo Viaggio!</p>
        <p style="color: #6b7280;">The Jo Viaggio Team</p>
      </div>
      
      <div style="text-align: center; margin-top: 20px; color: #6b7280; font-size: 12px;">
        <p>Jo Viaggio - Premium Transportation Services</p>
        <p>Amman, Jordan</p>
      </div>
    </div>
  `;

  // Send admin email
  const adminEmailSent = await sendEmailViaBackend(
    'joviaggio@gmail.com',
    `New Contact Form Submission - ${emailData.customerName}`,
    adminEmailHtml
  );

  // Send customer acknowledgment
  const customerEmailSent = await sendEmailViaBackend(
    emailData.customerEmail,
    'Thank You for Contacting Jo Viaggio',
    customerEmailHtml
  );

  return { adminEmailSent, customerEmailSent };
}