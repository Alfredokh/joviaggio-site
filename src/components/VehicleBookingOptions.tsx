import { ArrowLeft, Plane, Calendar } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface VehicleBookingOptionsProps {
  vehicleName: string;
  onBack: () => void;
  onSelectAirportTransfer: () => void;
  onSelectCustomPlan: () => void;
}

export function VehicleBookingOptions({
  vehicleName,
  onBack,
  onSelectAirportTransfer,
  onSelectCustomPlan,
}: VehicleBookingOptionsProps) {
  const { t } = useLanguage();
  
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      {/* Header with Back Button */}
      <div className="bg-white shadow-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-gray-600 hover:text-blue-600 transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>{t.vehicleBooking.back}</span>
          </button>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Title Section */}
        <div className="text-center mb-10">
          <div className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full mb-4">
            <span className="text-sm">{t.vehicleBooking.selected}: {vehicleName}</span>
          </div>
          <h1 className="text-gray-900 mb-3">{t.vehicleBooking.chooseService}</h1>
          <p className="text-gray-600">
            {t.vehicleBooking.serviceDesc} {vehicleName}
          </p>
        </div>

        {/* Service Options */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Airport/Border Transfer */}
          <button
            onClick={onSelectAirportTransfer}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-left group border-2 border-transparent hover:border-blue-600"
          >
            <div className="bg-gradient-to-br from-blue-600 to-blue-700 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Plane className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-gray-900 mb-3">{t.services.airportTitle}</h3>
            <p className="text-gray-600 mb-6">
              {t.services.airportDesc}
            </p>
            <div className="flex items-center gap-2 text-blue-600 group-hover:gap-3 transition-all">
              <span>{t.hero.bookNow}</span>
              <span>→</span>
            </div>
          </button>

          {/* Custom Plan */}
          <button
            onClick={onSelectCustomPlan}
            className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 p-8 text-left group border-2 border-transparent hover:border-blue-600"
          >
            <div className="bg-gradient-to-br from-purple-600 to-purple-700 w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Calendar className="w-7 h-7 text-white" />
            </div>
            <h3 className="text-gray-900 mb-3">{t.services.customTitle}</h3>
            <p className="text-gray-600 mb-6">
              {t.services.customDesc}
            </p>
            <div className="flex items-center gap-2 text-purple-600 group-hover:gap-3 transition-all">
              <span>{t.services.learnMore}</span>
              <span>→</span>
            </div>
          </button>
        </div>

        {/* Help Section */}
        <div className="mt-10 text-center bg-white rounded-2xl p-6 shadow-md">
          <p className="text-gray-600 text-sm">
            Need help deciding? Our team can assist you in choosing the right service.{" "}
            <a 
              href="#contact" 
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="text-blue-600 hover:text-blue-700 cursor-pointer"
            >
              Contact us
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}