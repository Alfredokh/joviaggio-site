import { CheckCircle, XCircle, Clock, Calendar, DollarSign, Mail, AlertCircle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";

interface PricesProps {
  onContactUs?: () => void;
}

export function Prices({ onContactUs }: PricesProps) {
  const { t } = useLanguage();

  const policies = [
    {
      icon: DollarSign,
      title: t.prices.pickupDropoffTitle,
      description: t.prices.pickupDropoffDesc,
      color: "from-orange-500 to-pink-500",
      iconBg: "bg-gradient-to-br from-orange-100 to-pink-100",
      iconColor: "text-orange-600",
    },
    {
      icon: Mail,
      title: t.prices.customProgramsTitle,
      description: t.prices.customProgramsDesc,
      color: "from-orange-500 to-pink-500",
      iconBg: "bg-gradient-to-br from-orange-100 to-pink-100",
      iconColor: "text-pink-600",
    },
    {
      icon: CheckCircle,
      title: t.prices.cancellationTitle,
      description: t.prices.cancellationDesc,
      color: "from-green-500 to-emerald-500",
      iconBg: "bg-gradient-to-br from-green-100 to-emerald-100",
      iconColor: "text-green-600",
    },
    {
      icon: Calendar,
      title: t.prices.rescheduleTitle,
      description: t.prices.rescheduleDesc,
      color: "from-blue-500 to-cyan-500",
      iconBg: "bg-gradient-to-br from-blue-100 to-cyan-100",
      iconColor: "text-blue-600",
    },
    {
      icon: Clock,
      title: t.prices.rescheduleChargeTitle,
      description: t.prices.rescheduleChargeDesc,
      color: "from-amber-500 to-yellow-500",
      iconBg: "bg-gradient-to-br from-amber-100 to-yellow-100",
      iconColor: "text-amber-600",
    },
  ];

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16 md:py-20 lg:py-24">
        <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 via-pink-500/10 to-purple-500/10"></div>
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 20% 50%, rgba(251, 146, 60, 0.1) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(236, 72, 153, 0.1) 0%, transparent 50%)',
        }}></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-block mb-4 px-4 py-2 bg-gradient-to-r from-orange-500/20 to-pink-500/20 rounded-full border border-orange-500/30">
            <span className="text-orange-300 text-sm font-medium">Transparent Pricing</span>
          </div>
          
          <h1 className="text-4xl md:text-5xl lg:text-6xl text-white mb-6 animate-fade-in">
            {t.prices.title}
          </h1>
          
          <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
            {t.prices.subtitle}
          </p>
        </div>
      </div>

      {/* Policies Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
          {policies.map((policy, index) => {
            const Icon = policy.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden group"
              >
                <div className={`h-2 bg-gradient-to-r ${policy.color}`}></div>
                <div className="p-6 md:p-8">
                  <div className="flex items-start gap-4">
                    <div className={`flex-shrink-0 w-14 h-14 rounded-xl ${policy.iconBg} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className={`w-7 h-7 ${policy.iconColor}`} />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl text-gray-900 mb-3">
                        {policy.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {policy.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Important Note Section */}
        <div className="mt-12 bg-gradient-to-br from-orange-50 via-pink-50 to-purple-50 rounded-2xl p-6 md:p-8 border-2 border-orange-200/50">
          <div className="flex items-start gap-4">
            <div className="flex-shrink-0">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-pink-500 flex items-center justify-center">
                <AlertCircle className="w-6 h-6 text-white" />
              </div>
            </div>
            <div className="flex-1">
              <h3 className="text-xl md:text-2xl text-gray-900 mb-3">
                {t.prices.noteTitle}
              </h3>
              <p className="text-gray-700 leading-relaxed">
                {t.prices.noteDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl text-white mb-6">
            {t.prices.ctaTitle}
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            {t.prices.ctaSubtitle}
          </p>
          <button
            onClick={onContactUs}
            className="px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 text-white rounded-xl hover:from-orange-600 hover:to-pink-600 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
          >
            {t.prices.ctaButton}
          </button>
        </div>
      </div>
    </div>
  );
}
