import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Car, Users, Clock, MapPin, Shield, Award, Sparkles, Handshake } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { brandAssets, aboutImages } from "../assets/images";

interface AboutUsProps {
  onBookNow?: () => void;
  onContactUs?: () => void;
}

export function AboutUs({ onBookNow, onContactUs }: AboutUsProps) {
  const { t } = useLanguage();

  const values = [
    {
      icon: Clock,
      title: t.about.value1Title,
      description: t.about.value1Desc,
    },
    {
      icon: Shield,
      title: t.about.value2Title,
      description: t.about.value2Desc,
    },
    {
      icon: Handshake,
      title: t.about.value3Title,
      description: t.about.value3Desc,
    },
    {
      icon: Sparkles,
      title: t.about.value4Title,
      description: t.about.value4Desc,
    },
  ];

  const stats = [
    { number: t.about.yearsExperience.split(" ")[0], label: t.about.yearsExperience.split(" ").slice(1).join(" ") },
    { number: t.about.happyCustomers.split(" ")[0], label: t.about.happyCustomers.split(" ").slice(1).join(" ") },
    { number: t.about.professionalDrivers.split(" ")[0], label: t.about.professionalDrivers.split(" ").slice(1).join(" ") },
    { number: t.about.vehiclesFleet.split(" ")[0], label: t.about.vehiclesFleet.split(" ").slice(1).join(" ") },
  ];

  return (
    <div className="bg-gray-50">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-white py-[2%] md:py-[1.5%] lg:py-[1%] flex items-center justify-center">
        <div className="text-center w-full max-w-6xl mx-auto">
          {/* Logo with fancy animation */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-[75%] md:max-w-[80%]">
              {/* Logo */}
              <img 
                src={brandAssets.logo} 
                alt="Jo Viaggio" 
                className="w-full h-auto object-contain animate-in fade-in zoom-in duration-700"
              />
            </div>
          </div>
        </div>
      </div>

      {/* About Us Header - Separate Container */}
      <div className="bg-white border-t-4 border-b-4 border-blue-600 py-4 md:py-6">
        <div className="max-w-6xl mx-auto px-2 text-center">
          <h1 className="text-gray-900 mb-2 text-3xl md:text-4xl lg:text-5xl">
            {t.about.heroTitle}
          </h1>
          <p className="text-gray-700 text-lg md:text-xl max-w-2xl mx-auto">
            {t.about.heroSubtitle}
          </p>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4 py-12 md:py-16">
        
        {/* Introduction */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-gray-900 mb-4 text-2xl md:text-3xl">
                {t.about.introTitle}
              </h2>
              <p className="text-gray-600 mb-4">
                {t.about.introText}
              </p>
            </div>
            <div className="relative h-[300px] md:h-[400px] rounded-xl overflow-hidden shadow-lg">
              <ImageWithFallback
                src={aboutImages.fleetShowcase}
                alt="Our Fleet"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white rounded-xl shadow-md p-6 text-center">
              <div className="text-blue-600 mb-2 text-3xl md:text-4xl">
                {stat.number}
              </div>
              <div className="text-gray-600 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Our Values */}
        <div className="mb-12">
          <h2 className="text-gray-900 text-center mb-8 text-2xl md:text-3xl">
            {t.about.whyChooseTitle}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow"
                >
                  <div className="bg-blue-50 w-14 h-14 rounded-full flex items-center justify-center mb-4">
                    <Icon className="w-7 h-7 text-blue-600" />
                  </div>
                  <h3 className="text-gray-900 mb-2 text-xl">
                    {value.title}
                  </h3>
                  <p className="text-gray-600">
                    {value.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Our Fleet Section */}
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl shadow-xl p-8 md:p-12 text-white mb-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div className="relative h-[250px] rounded-xl overflow-hidden shadow-lg order-2 md:order-1">
              <ImageWithFallback
                src={aboutImages.professionalDriver}
                alt="Professional Driver"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <h2 className="text-white mb-4 text-2xl md:text-3xl">
                {t.about.fleetTitle}
              </h2>
              <p className="text-white/90 mb-4">
                {t.about.fleetDesc}
              </p>
              <p className="text-white/90">
                {t.about.driversDesc}
              </p>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="bg-white rounded-2xl shadow-lg p-8 md:p-12 text-center">
          <Users className="w-16 h-16 text-blue-600 mx-auto mb-4" />
          <h2 className="text-gray-900 mb-4 text-2xl md:text-3xl">
            {t.about.ctaTitle}
          </h2>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            {t.about.ctaDesc}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors shadow-lg hover:shadow-xl" onClick={onBookNow}>
              {t.hero.bookNow}
            </button>
            <button className="bg-gray-100 text-gray-900 px-8 py-3 rounded-lg hover:bg-gray-200 transition-colors" onClick={onContactUs}>
              {t.about.contactUs}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}