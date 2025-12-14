import { CheckCircle, Home } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface BookingSuccessProps {
  email: string;
  onBackToHome: () => void;
}

export function BookingSuccess({ email, onBackToHome }: BookingSuccessProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 flex items-center justify-center px-4">
      <div className="max-w-2xl w-full">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12 text-center">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-green-400 rounded-full blur-2xl opacity-30 animate-pulse"></div>
              <div className="relative bg-green-500 rounded-full p-6">
                <CheckCircle className="w-20 h-20 text-white" strokeWidth={2.5} />
              </div>
            </div>
          </div>

          {/* Success Message */}
          <h1 className="text-gray-900 mb-4">
            {t.success.congratulations}
          </h1>
          <p className="text-gray-700 mb-6 text-lg">
            {t.success.successMessage}
          </p>

          {/* Email Confirmation */}
          <div className="bg-blue-50 border border-blue-200 rounded-xl p-6 mb-8">
            <p className="text-gray-700">
              {t.confirmation.confirmationEmailSentTo}
            </p>
            <p className="text-blue-600 mt-2">
              {email}
            </p>
          </div>

          {/* Additional Info */}
          <div className="bg-gray-50 rounded-xl p-6 mb-8">
            <p className="text-gray-600 text-sm">
              {t.confirmation.teamReviewMessage}
            </p>
          </div>

          {/* Back to Home Button */}
          <button
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
          >
            <Home className="w-5 h-5" />
            <span>{t.success.backToHome}</span>
          </button>
        </div>

        {/* Decorative Elements */}
        <div className="mt-8 text-center">
          <p className="text-gray-600 text-sm">
            {t.success.thanksMessage}
          </p>
        </div>
      </div>
    </div>
  );
}