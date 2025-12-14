import { ArrowLeft, MapPin, Calendar, Users, Car, DollarSign, Mail, Phone, Clock } from "lucide-react";
import { useState } from "react";
import { GoogleMapSelector } from "./GoogleMapSelector";
import logo from "figma:asset/b5618ef93696678e9e05a1d7e14e2b22cd7705eb.png";
import { useLanguage } from "../contexts/LanguageContext";
import { useCurrency } from "../contexts/CurrencyContext";
import { saveCustomerDetails } from "../firebase/services";
import { PriceCalculation } from "../firebase/pricing";
import { sendBookingEmails, BookingEmailData } from "../services/emailService";

interface BookingData {
  entryPointType: string;
  serviceType: string;
  passengers: number;
  vehicleType: string;
  tripDate: string;
  pickUpLocation: string;
  dropOffLocation: string;
  selectedLocation: {
    lat: number;
    lng: number;
    address: string;
  } | null;
  priceCalculation?: PriceCalculation | null;
}

interface BookingConfirmationProps {
  bookingData: BookingData;
  onBack: () => void;
  onComplete: (email: string) => void;
  onNavigateHome?: () => void;
}

export function BookingConfirmation({ bookingData, onBack, onComplete, onNavigateHome }: BookingConfirmationProps) {
  const { t, language } = useLanguage();
  const { formatPrice } = useCurrency();
  
  const [clientInfo, setClientInfo] = useState({
    fullName: "",
    email: "",
    countryCode: "+962",
    mobileNumber: "",
    pickupTime: "",
    specialInstructions: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Determine actual pickup and dropoff based on service type
  const getPickupLocation = () => {
    if (bookingData.serviceType === "Pick Up") {
      // Pick Up service: we pick customer up from their location to take them to airport
      return bookingData.dropOffLocation;
    } else {
      // Drop Off service: we pick customer up from airport to drop them at their location
      return bookingData.entryPointType;
    }
  };

  const getDropoffLocation = () => {
    if (bookingData.serviceType === "Pick Up") {
      // Pick Up service: dropoff is the airport/entry point
      return bookingData.entryPointType;
    } else {
      // Drop Off service: dropoff is the customer's location
      return bookingData.dropOffLocation;
    }
  };

  const price = bookingData.priceCalculation?.finalPrice || 0; // Use calculated price or 0

  const [saving, setSaving] = useState(false);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!clientInfo.fullName.trim()) {
      newErrors.fullName = "Full name is required";
    }
    if (!clientInfo.email.trim()) {
      newErrors.email = "Email address is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clientInfo.email)) {
      newErrors.email = "Invalid email address";
    }
    if (!clientInfo.mobileNumber.trim()) {
      newErrors.mobileNumber = "Mobile number is required";
    }
    if (!clientInfo.pickupTime) {
      newErrors.pickupTime = `${bookingData.serviceType === "Pick Up" ? "Pick up" : "Drop off"} time is required`;
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      setSaving(true);
      console.log("Booking completed:", { bookingData, clientInfo });
      
      const fullPhone = `${clientInfo.countryCode}${clientInfo.mobileNumber}`;
      
      // Prepare service and location data
      const service = "Airport/Border";
      const serviceTypeText = bookingData.serviceType === "Pick Up" ? "Airport Pick Up" : "Airport Drop Off";
      const location = bookingData.selectedLocation 
        ? `${bookingData.selectedLocation.lat},${bookingData.selectedLocation.lng}`
        : undefined;
      const calculatedKM = bookingData.priceCalculation?.distance || undefined;
      
      // Save customer details to Firebase
      const success = await saveCustomerDetails(
        clientInfo.fullName,
        fullPhone,
        clientInfo.email,
        price,
        clientInfo.specialInstructions,
        service,
        serviceTypeText,
        location,
        bookingData.passengers,
        bookingData.vehicleType,
        bookingData.tripDate,
        calculatedKM
      );
      
      if (success) {
        console.log("✅ Customer details saved to Firebase");
      } else {
        console.warn("⚠️ Failed to save customer details to Firebase, but continuing with booking");
      }
      
      // Prepare email data
      const emailData: BookingEmailData = {
        customerName: clientInfo.fullName,
        customerEmail: clientInfo.email,
        customerPhone: fullPhone,
        serviceType: bookingData.serviceType === "Pick Up" ? "Airport Pick Up" : "Airport Drop Off",
        amount: price,
        bookingDetails: `Service: ${bookingData.serviceType}\nEntry Point: ${bookingData.entryPointType}\nDrop-off Location: ${bookingData.dropOffLocation}`,
        tripDate: bookingData.tripDate,
        pickupLocation: getPickupLocation(),
        dropoffLocation: getDropoffLocation(),
        vehicleType: bookingData.vehicleType,
        passengers: bookingData.passengers,
        pickupTime: clientInfo.pickupTime,
        specialInstructions: clientInfo.specialInstructions,
      };
      
      // Send confirmation emails
      const emailResult = await sendBookingEmails(emailData, language);
      
      if (emailResult.adminEmailSent && emailResult.customerEmailSent) {
        console.log("✅ Booking confirmation processed successfully");
      } else {
        console.log("ℹ️ Booking saved - email delivery simulated in demo environment");
      }
      
      setSaving(false);
      onComplete(clientInfo.email);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50 overflow-x-hidden">
      {/* Header */}
      <header className="bg-gradient-to-r from-slate-800 via-slate-900 to-gray-900 sticky top-0 z-50 backdrop-blur-sm shadow-md">
        <div className="w-full max-w-full mx-auto px-3 sm:px-4 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16 md:h-20" style={{ direction: 'ltr' }}>
            {/* Logo */}
            <button 
              onClick={onNavigateHome}
              className="flex items-center gap-2 group py-2 bg-transparent border-none cursor-pointer"
              type="button"
            >
              <img 
                src={logo} 
                alt="Jo Viaggio - Redefining Travel Across JO" 
                className="h-16 sm:h-20 md:h-24 lg:h-28 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </button>

            {/* Back Button */}
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 sm:gap-2 text-white/90 hover:text-white transition-colors bg-white/10 px-2.5 sm:px-4 py-2 rounded-lg hover:bg-white/20 text-sm"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
              <span className="hidden sm:inline">{t.common.back}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 text-white py-6 sm:py-8 md:py-12">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-4">
          <h1 className="text-white mb-2">{t.confirmation.title}</h1>
          <p className="text-orange-50 text-sm sm:text-base">{t.confirmation.subtitle}</p>
        </div>
      </div>

      <div className="w-full max-w-7xl mx-auto px-3 sm:px-4 py-6 sm:py-8 md:py-12">
        <div className="grid lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Trip Details Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 md:p-8">
              <h2 className="text-gray-900 mb-6">{t.confirmation.tripDetails}</h2>

              {/* Map */}
              <div className="mb-6 w-full overflow-hidden rounded-lg">
                <GoogleMapSelector
                  selectedLocation={bookingData.selectedLocation}
                  onLocationSelect={() => {}}
                />
              </div>

              <div className="space-y-4">
                {/* Service Type */}
                <div className="flex items-start gap-3 pb-4 border-b border-gray-200">
                  <Car className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">{t.confirmation.serviceType}</p>
                    <p className="text-gray-900 break-words">Airport {bookingData.serviceType}</p>
                  </div>
                </div>

                {/* Pick Up Location */}
                <div className="flex items-start gap-3 pb-4 border-b border-gray-200">
                  <MapPin className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-600">{t.confirmation.pickupLocation}</p>
                    <p className="text-gray-900 break-words">{getPickupLocation()}</p>
                  </div>
                </div>

                {/* Drop Off Location */}
                <div className="flex items-start gap-3 pb-4 border-b border-gray-200">
                  <MapPin className="w-5 h-5 text-pink-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-600">{t.common.dropOffLocation}</p>
                    <p className="text-gray-900 break-words">{getDropoffLocation()}</p>
                  </div>
                </div>

                {/* Trip Date */}
                <div className="flex items-start gap-3 pb-4 border-b border-gray-200">
                  <Calendar className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-600">{t.confirmation.tripDate}</p>
                    <p className="text-gray-900 break-words">{new Date(bookingData.tripDate).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}</p>
                  </div>
                </div>

                {/* Number of Passengers */}
                <div className="flex items-start gap-3 pb-4 border-b border-gray-200">
                  <Users className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">{t.confirmation.numberOfPassengers}</p>
                    <p className="text-gray-900">{bookingData.passengers} passenger{bookingData.passengers > 1 ? 's' : ''}</p>
                  </div>
                </div>

                {/* Vehicle Type */}
                <div className="flex items-start gap-3 pb-4 border-b border-gray-200">
                  <Car className="w-5 h-5 text-orange-600 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-600">{t.confirmation.vehicleType}</p>
                    <p className="text-gray-900 break-words">{bookingData.vehicleType}</p>
                  </div>
                </div>

                {/* Price */}
                <div className="flex items-start gap-3 pt-2">
                  <DollarSign className="w-5 h-5 text-green-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-sm text-gray-600">{t.confirmation.totalPrice}</p>
                    <p className="text-gray-900">{formatPrice(price)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Client Information Section */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4 sm:p-6 md:p-8">
              <h2 className="text-gray-900 mb-6">{t.common.clientInformation}</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Full Name */}
                <div>
                  <label htmlFor="fullName" className="block text-gray-700 mb-2 text-sm sm:text-base">
                    {t.confirmation.fullName} <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    value={clientInfo.fullName}
                    onChange={(e) => {
                      setClientInfo({ ...clientInfo, fullName: e.target.value });
                      setErrors({ ...errors, fullName: "" });
                    }}
                    placeholder={t.confirmation.namePlaceholder}
                    className={`w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-white border ${
                      errors.fullName ? "border-red-500" : "border-gray-300"
                    } text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm sm:text-base`}
                  />
                  {errors.fullName && (
                    <p className="text-red-500 text-sm mt-1">{errors.fullName}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label htmlFor="email" className="block text-gray-700 mb-2 text-sm sm:text-base">
                    {t.confirmation.emailAddress} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      value={clientInfo.email}
                      onChange={(e) => {
                        setClientInfo({ ...clientInfo, email: e.target.value });
                        setErrors({ ...errors, email: "" });
                      }}
                      placeholder={t.confirmation.emailPlaceholder}
                      className={`w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg bg-white border ${
                        errors.email ? "border-red-500" : "border-gray-300"
                      } text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm sm:text-base`}
                    />
                  </div>
                  {errors.email && (
                    <p className="text-red-500 text-sm mt-1">{errors.email}</p>
                  )}
                </div>

                {/* Mobile Number */}
                <div>
                  <label htmlFor="mobileNumber" className="block text-gray-700 mb-2 text-sm sm:text-base">
                    {t.confirmation.mobileNumber} <span className="text-red-500">*</span>
                  </label>
                  <div className="flex gap-2" dir="ltr">
                    <div className="relative w-24 sm:w-28 md:w-32 flex-shrink-0">
                      <Phone className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                      <select
                        value={clientInfo.countryCode}
                        onChange={(e) => setClientInfo({ ...clientInfo, countryCode: e.target.value })}
                        className="w-full pl-8 sm:pl-10 pr-1 py-2.5 sm:py-3 rounded-lg bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all appearance-none text-xs sm:text-sm"
                      >
                        <option value="+962">+962 (JO)</option>
                        <option value="+1">+1 (US)</option>
                        <option value="+44">+44 (UK)</option>
                        <option value="+971">+971 (AE)</option>
                        <option value="+966">+966 (SA)</option>
                        <option value="+20">+20 (EG)</option>
                        <option value="+961">+961 (LB)</option>
                        <option value="+970">+970 (PS)</option>
                        <option value="+972">+972 (IL)</option>
                      </select>
                    </div>
                    <input
                      type="tel"
                      id="mobileNumber"
                      value={clientInfo.mobileNumber}
                      onChange={(e) => {
                        setClientInfo({ ...clientInfo, mobileNumber: e.target.value });
                        setErrors({ ...errors, mobileNumber: "" });
                      }}
                      placeholder={t.confirmation.phonePlaceholder}
                      className={`flex-1 min-w-0 px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-white border ${
                        errors.mobileNumber ? "border-red-500" : "border-gray-300"
                      } text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm sm:text-base`}
                    />
                  </div>
                  {errors.mobileNumber && (
                    <p className="text-red-500 text-sm mt-1">{errors.mobileNumber}</p>
                  )}
                </div>

                {/* Pick Up/Drop Off Time */}
                <div>
                  <label htmlFor="pickupTime" className="block text-gray-700 mb-2 text-sm sm:text-base">
                    {t.confirmation.pickUpTime} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 sm:w-5 sm:h-5 text-gray-400" />
                    <input
                      type="time"
                      id="pickupTime"
                      value={clientInfo.pickupTime}
                      onChange={(e) => {
                        setClientInfo({ ...clientInfo, pickupTime: e.target.value });
                        setErrors({ ...errors, pickupTime: "" });
                      }}
                      className={`w-full pl-9 sm:pl-10 pr-3 sm:pr-4 py-2.5 sm:py-3 rounded-lg bg-white border ${
                        errors.pickupTime ? "border-red-500" : "border-gray-300"
                      } text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm sm:text-base`}
                    />
                  </div>
                  {errors.pickupTime && (
                    <p className="text-red-500 text-sm mt-1">{errors.pickupTime}</p>
                  )}
                </div>

                {/* Special Instructions */}
                <div>
                  <label htmlFor="specialInstructions" className="block text-gray-700 mb-2 text-sm sm:text-base">
                    {t.confirmation.specialInstructions}
                  </label>
                  <textarea
                    id="specialInstructions"
                    value={clientInfo.specialInstructions}
                    onChange={(e) => setClientInfo({ ...clientInfo, specialInstructions: e.target.value })}
                    placeholder={t.confirmation.specialInstructionsPlaceholder}
                    className="w-full px-3 sm:px-4 py-2.5 sm:py-3 rounded-lg bg-white border border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-all text-sm sm:text-base"
                  />
                </div>

                {/* Submit Button */}
                <div className="pt-6 border-t border-gray-200">
                  <button
                    type="submit"
                    disabled={saving}
                    className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white px-6 sm:px-8 py-3 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] text-sm sm:text-base disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
                  >
                    {saving ? "Saving..." : t.common.confirmBooking}
                  </button>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-xl p-6 border border-orange-100 sticky top-24">
              <h3 className="text-gray-900 mb-4">{t.airportTransfer.bookingSummary}</h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{t.airportTransfer.service}</span>
                  <span className="text-gray-900 break-words text-right">{bookingData.serviceType}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{t.airportTransfer.passengers}</span>
                  <span className="text-gray-900">{bookingData.passengers}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">{t.confirmation.vehicle}</span>
                  <span className="text-gray-900 break-words text-right flex-1 ml-2">{bookingData.vehicleType.split(' ')[0]}</span>
                </div>
                <div className="border-t border-orange-200 pt-3 mt-3">
                  <div className="flex justify-between">
                    <span className="text-gray-900">{t.common.total}</span>
                    <span className="text-gray-900">{formatPrice(price)}</span>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-orange-200">
                <p className="text-sm text-gray-600">
                  <strong className="text-gray-900">{t.common.note}:</strong> {t.airportTransfer.finalPriceNote}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}