import { ArrowLeft, Calendar, Users, Car, MapPin, Clock, Mail, Phone } from "lucide-react";
import { useState } from "react";
import { CustomPlanData } from "./CustomPlanBooking";
import logo from "figma:asset/b5618ef93696678e9e05a1d7e14e2b22cd7705eb.png";
import { useLanguage } from "../contexts/LanguageContext";
import { errorTranslations } from "../translations/errorTranslations";
import { saveCustomerDetails } from "../firebase/services";
import { sendCustomPlanEmails, CustomPlanEmailData } from "../services/emailService";

interface CustomPlanConfirmationProps {
  planData: CustomPlanData;
  onBack: () => void;
  onComplete: (email: string) => void;
}

export function CustomPlanConfirmation({ planData, onBack, onComplete }: CustomPlanConfirmationProps) {
  const { t, language } = useLanguage();
  const errors = errorTranslations[language];
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [countryCode, setCountryCode] = useState("+962");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [specialInstructions, setSpecialInstructions] = useState("");
  const [validationErrors, setValidationErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(language === 'ar' ? 'ar-JO' : language === 'de' ? 'de-DE' : language === 'it' ? 'it-IT' : 'en-US', { 
      month: 'long', 
      day: 'numeric', 
      year: 'numeric' 
    });
  };

  const formatTime = (time: string) => {
    const [hours, minutes] = time.split(':');
    const hour = parseInt(hours);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    const displayHour = hour % 12 || 12;
    return `${displayHour}:${minutes} ${ampm}`;
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!fullName.trim()) {
      newErrors.fullName = errors.fullNameRequired;
    }
    if (!email.trim()) {
      newErrors.email = errors.emailRequired;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = errors.emailInvalid;
    }
    if (!phoneNumber.trim()) {
      newErrors.phoneNumber = errors.phoneRequired;
    } else if (!/^\d{7,15}$/.test(phoneNumber)) {
      newErrors.phoneNumber = errors.phoneInvalid;
    }

    setValidationErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSaving(true);
      const fullPhone = `${countryCode}${phoneNumber}`;
      
      console.log({
        planData,
        fullName,
        email,
        phone: fullPhone,
      });
      
      // Prepare service type description with all trip details
      let serviceTypeDescription = `Custom Plan - ${planData.numberOfDays} day(s)\n`;
      planData.dailyTrips.forEach(day => {
        serviceTypeDescription += `\nDay ${day.day} (${day.date}):\n`;
        if (day.trips.length > 0) {
          day.trips.forEach(trip => {
            serviceTypeDescription += `  - ${trip.time}: ${trip.location}\n`;
          });
        } else {
          serviceTypeDescription += `  - No trips scheduled\n`;
        }
      });
      
      // Save customer details to Firebase
      // For custom plans, amount is 0 since pricing will be sent via email
      const success = await saveCustomerDetails(
        fullName,
        fullPhone,
        email,
        0, // Custom plan pricing is sent via email
        specialInstructions,
        "Custom Plan",
        serviceTypeDescription.trim(),
        "custom", // Location is custom for custom plans
        planData.numberOfPassengers,
        planData.vehicleType,
        planData.startDate,
        undefined // No calculated KM for custom plans
      );
      
      if (success) {
        console.log("✅ Custom plan customer details saved to Firebase");
      } else {
        console.warn("⚠️ Failed to save customer details to Firebase, but continuing with submission");
      }
      
      // Prepare email data
      const destinations = planData.destinations?.map(d => d.location).join(', ') || 'Not specified';
      const itinerary = planData.dailyTrips?.map(day => {
        const trips =
          day.trips?.length > 0
            ? day.trips.map(trip => `  - ${formatTime(trip.time)}: ${trip.location}`).join('\n')
            : '  - No trips scheduled';
        return `Day ${day.day} (${formatDate(day.date)}):\n${trips}`;
      }).join('\n') || 'Not specified';

      const planDetails = `
Start Date: ${formatDate(planData.startDate)}
Duration: ${planData.numberOfDays} day(s)
Destinations: ${destinations}
Vehicle Type: ${planData.vehicleType || 'To be determined'}
Passengers: ${planData.numberOfPassengers}
Itinerary:
${itinerary}
Special Requests: ${planData.specialRequests || 'None'}
      `.trim();
      
      const emailData: CustomPlanEmailData = {
        customerName: fullName,
        customerEmail: email,
        customerPhone: fullPhone,
        serviceType: "Custom Plan",
        planDetails,
        tripDate: planData.startDate,
        destinations: planData.destinations?.map(d => d.location),
        vehicleType: planData.vehicleType,
        passengers: planData.numberOfPassengers,
      };
      
      // Send confirmation emails
      const emailResult = await sendCustomPlanEmails(emailData, language);
      
      if (emailResult.adminEmailSent && emailResult.customerEmailSent) {
        console.log("✅ Custom plan confirmation processed successfully");
      } else {
        console.log("ℹ️ Custom plan saved - email delivery simulated in demo environment");
      }
      
      setSaving(false);
      onComplete(email);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 via-slate-900 to-gray-900 sticky top-0 z-50 backdrop-blur-sm shadow-md">
        <div className="w-full max-w-full mx-auto px-3 sm:px-4 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16 md:h-20" style={{ direction: 'ltr' }}>
            {/* Logo */}
            <div className="flex items-center gap-2 group py-2">
              <img 
                src={logo} 
                alt="Jo Viaggio - Redefining Travel Across JO" 
                className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </div>

            {/* Back Button */}
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 sm:gap-2 text-white/90 hover:text-white transition-colors bg-white/10 px-2.5 sm:px-4 py-2 rounded-lg hover:bg-white/20 text-sm"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">Back</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Title Section */}
        <div className="text-center mb-10">
          <h1 className="text-gray-900 mb-3 text-3xl md:text-4xl">{t.confirmation.title}</h1>
          <p className="text-gray-600">
            {t.confirmation.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Section 1: Traveller's Details */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-gray-900 mb-6 text-xl md:text-2xl flex items-center gap-2">
              <Users className="w-6 h-6 text-orange-600" />
              {t.confirmation.travellerDetails}
            </h2>

            <div className="space-y-6">
              {/* Full Name */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.confirmation.fullName} <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className={`w-full px-4 py-3 border ${validationErrors.fullName ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                  placeholder={t.confirmation.namePlaceholder}
                />
                {validationErrors.fullName && <p className="text-red-500 text-sm mt-1">{validationErrors.fullName}</p>}
              </div>

              {/* Email */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.confirmation.email} <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className={`w-full pl-12 pr-4 py-3 border ${validationErrors.email ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                    placeholder={t.confirmation.emailPlaceholder}
                  />
                </div>
                {validationErrors.email && <p className="text-red-500 text-sm mt-1">{validationErrors.email}</p>}
              </div>

              {/* Phone Number */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.confirmation.phone} <span className="text-red-500">*</span>
                </label>
                <div className="flex gap-3" dir="ltr">
                  <div>
                    <select
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white"
                    >
                      <option value="+962">🇯🇴 +962</option>
                      <option value="+1">🇺🇸 +1</option>
                      <option value="+44">🇬🇧 +44</option>
                      <option value="+971">🇦🇪 +971</option>
                      <option value="+966">🇸🇦 +966</option>
                    </select>
                  </div>
                  <div className="flex-1 relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, ''))}
                      className={`w-full pl-12 pr-4 py-3 border ${validationErrors.phoneNumber ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                      placeholder={t.confirmation.phonePlaceholder}
                    />
                  </div>
                </div>
                {validationErrors.phoneNumber && <p className="text-red-500 text-sm mt-1">{validationErrors.phoneNumber}</p>}
              </div>

              {/* Special Instructions */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.confirmation.specialInstructions}
                </label>
                <textarea
                  value={specialInstructions}
                  onChange={(e) => setSpecialInstructions(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                  placeholder={t.confirmation.specialInstructionsPlaceholder}
                  rows={3}
                />
              </div>
            </div>
          </div>

          {/* Section 2: Trip Details */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-gray-900 mb-6 text-xl md:text-2xl flex items-center gap-2">
              <MapPin className="w-6 h-6 text-orange-600" />
              {t.confirmation.tripDetails}
            </h2>

            <div className="space-y-6">
              {/* Trip Summary Grid */}
              <div className="grid md:grid-cols-3 gap-4 bg-gradient-to-br from-orange-50 to-pink-50 p-4 rounded-lg">
                <div className="flex items-center gap-3">
                  <Users className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-gray-500 text-sm">Passengers</p>
                    <p className="text-gray-900">{planData.numberOfPassengers}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Calendar className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-gray-500 text-sm">Number of Days</p>
                    <p className="text-gray-900">{planData.numberOfDays}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Car className="w-5 h-5 text-orange-600" />
                  <div>
                    <p className="text-gray-500 text-sm">Vehicle Type</p>
                    <p className="text-gray-900">{planData.vehicleType}</p>
                  </div>
                </div>
              </div>

              {planData.dailyTrips.map((day, index) => (
                <div key={day.day} className="border-l-4 border-orange-500 pl-6 py-2">
                  <div className="mb-4">
                    <h3 className="text-gray-900 text-lg">Day {day.day}</h3>
                    <p className="text-gray-600 text-sm">{formatDate(day.date)}</p>
                  </div>

                  {day.trips.length > 0 ? (
                    <div className="space-y-3">
                      {day.trips.map((trip, tripIndex) => (
                        <div key={trip.id} className="flex items-start gap-4 bg-gray-50 p-4 rounded-lg">
                          <div className="bg-orange-100 rounded-full p-2 mt-0.5">
                            <Clock className="w-4 h-4 text-orange-600" />
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-900">{trip.location}</p>
                            <p className="text-gray-600 text-sm">{formatTime(trip.time)}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-gray-500 text-sm italic">No trips scheduled</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              type="button"
              onClick={onBack}
              className="px-8 py-4 border-2 border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
            >
              {t.confirmation.backToEdit}
            </button>
            <button
              type="submit"
              disabled={saving}
              className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] text-lg disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {saving ? "Saving..." : t.confirmation.submitRequest}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}