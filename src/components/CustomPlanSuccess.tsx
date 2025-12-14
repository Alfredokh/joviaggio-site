import { CheckCircle, Home } from "lucide-react";
import logo from "figma:asset/b5618ef93696678e9e05a1d7e14e2b22cd7705eb.png";
import { useLanguage } from "../contexts/LanguageContext";

interface CustomPlanSuccessProps {
  email: string;
  onBackToHome: () => void;
}

export function CustomPlanSuccess({ email, onBackToHome }: CustomPlanSuccessProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 via-slate-900 to-gray-900 sticky top-0 z-50 backdrop-blur-sm shadow-md">
        <div className="w-full max-w-full mx-auto px-3 sm:px-4 lg:px-8 xl:px-12">
          <div className="flex items-center justify-center h-16 md:h-20" style={{ direction: 'ltr' }}>
            {/* Logo */}
            <div className="flex items-center gap-2 group py-2">
              <img 
                src={logo} 
                alt="Jo Viaggio - Redefining Travel Across JO" 
                className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </div>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center px-4 py-8 md:py-12">
        <div className="max-w-2xl w-full">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12 text-center">
            {/* Success Icon */}
            <div className="inline-flex items-center justify-center w-20 h-20 md:w-24 md:h-24 bg-green-100 rounded-full mb-6">
              <CheckCircle className="w-12 h-12 md:w-16 md:h-16 text-green-600" />
            </div>

            {/* Success Message */}
            <h1 className="text-gray-900 mb-4 text-2xl md:text-3xl lg:text-4xl">
              {t.success.congratulations}
            </h1>
            <p className="text-gray-700 mb-6 text-lg">
              {t.success.successMessage}
            </p>

            {/* Details Box */}
            <div className="bg-gradient-to-br from-orange-50 to-pink-50 border border-orange-200 rounded-xl p-6 mb-8">
              <p className="text-gray-700 mb-2">
                {t.success.quotationMessage}
              </p>
              <p className="text-orange-600 break-all">
                {email}
              </p>
            </div>

            {/* Thank You Message */}
            <p className="text-gray-600 mb-8">
              {t.success.thanksMessage}
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={onBackToHome}
                className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
              >
                <Home className="w-5 h-5" />
                {t.success.backToHome}
              </button>
            </div>
          </div>

          {/* Additional Info */}
          <div className="mt-8 text-center">
            <p className="text-gray-600 text-sm">
              {t.success.needHelp}{" "}
              <a href="tel:+962123456789" className="text-orange-600 hover:text-pink-600 transition-colors">
                +962 123 456 789
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}