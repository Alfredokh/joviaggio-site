import { useState, useEffect } from "react";
import { Mail, Send, Eye, EyeOff, CheckCircle, XCircle } from "lucide-react";
import { db } from "../firebase/config";
import { doc, getDoc } from "firebase/firestore";

export function EmailTester() {
  const [gmailPass, setGmailPass] = useState<string>("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(true);
  const [testEmail, setTestEmail] = useState({
    to: "",
    subject: "Test Email from Jo Viaggio",
    body: "This is a test email to verify the email system is working correctly.",
  });
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null);
  const [logs, setLogs] = useState<string[]>([]);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs(prev => [...prev, `[${timestamp}] ${message}`]);
    console.log(`📧 ${message}`);
  };

  useEffect(() => {
    const fetchGmailPass = async () => {
      try {
        addLog("🔍 Fetching Gmail password from Firebase...");
        const docRef = doc(db, "API", "gmailPass");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          const data = docSnap.data();
          addLog("✅ Gmail password document found");
          addLog(`📋 Fields in document: ${Object.keys(data).join(", ")}`);
          
          if (data.Pass) {
            setGmailPass(data.Pass);
            addLog(`✅ Gmail password retrieved (length: ${data.Pass.length} characters)`);
          } else {
            addLog("❌ 'Pass' field not found in document");
          }
        } else {
          addLog("❌ Gmail password document not found");
        }
      } catch (error) {
        addLog(`❌ Error fetching Gmail password: ${error}`);
        console.error("Error fetching Gmail password:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchGmailPass();
  }, []);

  const sendTestEmail = async () => {
    if (!testEmail.to) {
      setResult({ success: false, message: "Please enter a recipient email address" });
      return;
    }

    setSending(true);
    setResult(null);
    setLogs([]);
    
    try {
      addLog("📧 Preparing to send test email...");
      addLog(`📨 To: ${testEmail.to}`);
      addLog(`📝 Subject: ${testEmail.subject}`);
      addLog(`📄 Body length: ${testEmail.body.length} characters`);

      const emailData = {
        to: testEmail.to,
        subject: testEmail.subject,
        html: `
          <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
            <div style="background: linear-gradient(135deg, #FF6B35 0%, #F7931E 100%); padding: 30px; text-align: center;">
              <h1 style="color: white; margin: 0;">Jo Viaggio</h1>
              <p style="color: white; margin: 10px 0 0 0;">Email System Test</p>
            </div>
            <div style="padding: 30px; background: #f9f9f9;">
              <h2 style="color: #333;">Test Email</h2>
              <p style="color: #666; line-height: 1.6;">${testEmail.body}</p>
              <div style="margin-top: 30px; padding: 20px; background: white; border-left: 4px solid #FF6B35;">
                <p style="margin: 0; color: #666;"><strong>Sent at:</strong> ${new Date().toLocaleString()}</p>
              </div>
            </div>
            <div style="padding: 20px; text-align: center; background: #333; color: white;">
              <p style="margin: 0; font-size: 12px;">© ${new Date().getFullYear()} Jo Viaggio. All rights reserved.</p>
            </div>
          </div>
        `,
      };

      addLog("🌐 Sending POST request to /api/send-email...");
      
      const response = await fetch("/api/send-email", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(emailData),
      });

      addLog(`📡 Response status: ${response.status} ${response.statusText}`);
      
      const responseText = await response.text();
      addLog(`📥 Response received (${responseText.length} bytes)`);
      
      // Try to parse as JSON first
      let responseData;
      try {
        responseData = JSON.parse(responseText);
        addLog(`✅ Response is valid JSON`);
        addLog(`📋 Response data: ${JSON.stringify(responseData, null, 2)}`);
      } catch {
        addLog(`⚠️ Response is not JSON (HTML or plain text)`);
        addLog(`📄 First 200 chars: ${responseText.substring(0, 200)}`);
      }

      if (response.ok) {
        addLog("✅ Email sent successfully!");
        setResult({ 
          success: true, 
          message: `Email sent successfully to ${testEmail.to}!` 
        });
      } else {
        addLog(`❌ Email sending failed with status ${response.status}`);
        setResult({ 
          success: false, 
          message: `Failed to send email. Status: ${response.status}` 
        });
      }
    } catch (error) {
      addLog(`❌ Error sending email: ${error}`);
      console.error("Error sending test email:", error);
      setResult({ 
        success: false, 
        message: `Error: ${error instanceof Error ? error.message : String(error)}` 
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-6 mb-6">
          <div className="flex items-center gap-3 mb-6">
            <Mail className="w-8 h-8 text-orange-600" />
            <h1 className="text-gray-900">Email System Tester</h1>
          </div>

          {/* Firebase Gmail Password Section */}
          <div className="mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg border border-blue-200">
            <h2 className="text-gray-900 mb-4">Firebase Gmail App Password</h2>
            
            {loading ? (
              <div className="flex items-center gap-2 text-gray-600">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
                <span>Loading password from Firebase...</span>
              </div>
            ) : gmailPass ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-white px-4 py-3 rounded border border-blue-300 font-mono text-sm">
                    {showPassword ? gmailPass : "•".repeat(gmailPass.length)}
                  </div>
                  <button
                    onClick={() => setShowPassword(!showPassword)}
                    className="p-3 bg-white border border-blue-300 rounded hover:bg-blue-50 transition-colors"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5 text-blue-600" /> : <Eye className="w-5 h-5 text-blue-600" />}
                  </button>
                </div>
                <div className="flex items-center gap-2 text-sm text-green-700">
                  <CheckCircle className="w-4 h-4" />
                  <span>Password loaded successfully ({gmailPass.length} characters)</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-red-600">
                <XCircle className="w-5 h-5" />
                <span>No password found in Firebase (API/gmailPass/Pass)</span>
              </div>
            )}
          </div>

          {/* Test Email Form */}
          <div className="mb-8">
            <h2 className="text-gray-900 mb-4">Send Test Email</h2>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2 text-sm">
                  To Email Address <span className="text-red-500">*</span>
                </label>
                <input
                  type="email"
                  value={testEmail.to}
                  onChange={(e) => setTestEmail({ ...testEmail, to: e.target.value })}
                  placeholder="recipient@example.com"
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 text-sm">
                  Subject
                </label>
                <input
                  type="text"
                  value={testEmail.subject}
                  onChange={(e) => setTestEmail({ ...testEmail, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2 text-sm">
                  Message Body
                </label>
                <textarea
                  value={testEmail.body}
                  onChange={(e) => setTestEmail({ ...testEmail, body: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>

              <button
                onClick={sendTestEmail}
                disabled={sending || !testEmail.to}
                className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {sending ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>Send Test Email</span>
                  </>
                )}
              </button>
            </div>

            {/* Result */}
            {result && (
              <div className={`mt-4 p-4 rounded-lg border ${
                result.success 
                  ? 'bg-green-50 border-green-200 text-green-800' 
                  : 'bg-red-50 border-red-200 text-red-800'
              }`}>
                <div className="flex items-center gap-2">
                  {result.success ? (
                    <CheckCircle className="w-5 h-5" />
                  ) : (
                    <XCircle className="w-5 h-5" />
                  )}
                  <span>{result.message}</span>
                </div>
              </div>
            )}
          </div>

          {/* Logs */}
          {logs.length > 0 && (
            <div className="mt-6">
              <h2 className="text-gray-900 mb-4">Debug Logs</h2>
              <div className="bg-gray-900 text-green-400 p-4 rounded-lg font-mono text-xs overflow-x-auto max-h-96 overflow-y-auto">
                {logs.map((log, index) => (
                  <div key={index} className="mb-1">
                    {log}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Instructions */}
        <div className="bg-orange-50 border-2 border-orange-400 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-3 mb-3">
            <div className="text-3xl">⚠️</div>
            <div>
              <h3 className="text-orange-900 text-lg mb-2">Backend Deployment Required!</h3>
              <p className="text-orange-800 text-sm mb-3">
                Figma Make is a <strong>frontend-only environment</strong>. To actually send emails, 
                you need to deploy the backend to Vercel, Netlify, or another Node.js host.
              </p>
              <div className="bg-orange-100 p-4 rounded-lg mb-3">
                <p className="text-sm text-orange-900 mb-2"><strong>Quick Steps:</strong></p>
                <ol className="list-decimal list-inside space-y-1 text-sm text-orange-800">
                  <li>Install Vercel CLI: <code className="bg-orange-200 px-2 py-1 rounded">npm install -g vercel</code></li>
                  <li>Go to backend: <code className="bg-orange-200 px-2 py-1 rounded">cd backend</code></li>
                  <li>Deploy: <code className="bg-orange-200 px-2 py-1 rounded">vercel deploy</code></li>
                  <li>Set env var <code className="bg-orange-200 px-2 py-1 rounded">GMAIL_APP_PASSWORD</code> in Vercel dashboard</li>
                  <li>Add to .env: <code className="bg-orange-200 px-2 py-1 rounded">VITE_EMAIL_API_URL=https://your-project.vercel.app/api/send-email</code></li>
                </ol>
              </div>
              <p className="text-xs text-orange-700">
                📖 See <strong>/DEPLOY_BACKEND_NOW.md</strong> for detailed instructions
              </p>
            </div>
          </div>
        </div>

        <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
          <h3 className="text-gray-900 mb-3">📋 How to Use This Tester</h3>
          <ol className="list-decimal list-inside space-y-2 text-sm text-gray-700">
            <li>Check that the Gmail App Password is loaded from Firebase</li>
            <li>Enter your email address in the "To" field</li>
            <li>Click "Send Test Email"</li>
            <li>Check the debug logs for detailed information</li>
            <li>If you see HTML in the response, you need to deploy the backend (see warning above)</li>
          </ol>
          
          <div className="mt-4 pt-4 border-t border-blue-200">
            <p className="text-sm text-gray-600">
              <strong>Current Status:</strong> Testing with /api/send-email endpoint
            </p>
            <p className="text-xs text-gray-600 mt-2">
              ✅ If backend is deployed: Emails will send<br />
              ❌ If backend is NOT deployed: Will get HTML response (200 OK but no email)
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}