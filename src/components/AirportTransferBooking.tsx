import { ArrowLeft, MapPin, Calendar, Users, Car, Plane } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { GoogleMapSelector } from "./GoogleMapSelector";
import { LocationSearchInput } from "./LocationSearchInput";
import logo from "figma:asset/b5618ef93696678e9e05a1d7e14e2b22cd7705eb.png";
import { fetchVehicleTypes, getCarDetailsByVehicleType, CarDetails } from "../firebase/services";
import { calculateDistance, calculatePriceWithDetails, PriceCalculation } from "../firebase/pricing";
import { useCurrency } from "../contexts/CurrencyContext";
import { useLanguage } from "../contexts/LanguageContext";

interface AirportTransferBookingProps {
  onBack: () => void;
  onContinue: (data: any) => void;
  preSelectedVehicle?: string;
  onNavigateHome?: () => void;
}

export function AirportTransferBooking({ onBack, onContinue, onNavigateHome }: AirportTransferBookingProps) {
  const { t, language } = useLanguage();
  const { formatPrice } = useCurrency();
  
  const [formData, setFormData] = useState({
    entryPointType: "queenAlia",
    serviceType: "Pick Up",
    passengers: 1,
    vehicleType: "",
    tripDate: "",
    dropOffLocation: "",
  });

  const [selectedLocation, setSelectedLocation] = useState<{
    lat: number;
    lng: number;
    address: string;
  } | null>(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [errors, setErrors] = useState<Record<string, string>>({});

  // Price calculation state
  const [priceCalculation, setPriceCalculation] = useState<PriceCalculation | null>(null);
  const [calculatingPrice, setCalculatingPrice] = useState(false);
  
  // Firebase vehicle types state
  const [firebaseVehicleTypes, setFirebaseVehicleTypes] = useState<string[]>([]);
  const [loadingVehicles, setLoadingVehicles] = useState(true);
  
  // Entry point keys (used for internal values and coordinates)
  const ENTRY_POINT_KEYS = {
    QUEEN_ALIA: "queenAlia",
    AMMAN_CIVIL: "ammanCivil",
    KING_HUSSEIN: "kingHussein",
    WADI_ARABA: "wadiAraba",
    SHEIKH_HUSSEIN: "sheikhHussein",
  } as const;
  
  // Airport/Border coordinates (you can adjust these based on actual locations)
  const ENTRY_POINT_COORDINATES: Record<string, { lat: number; lng: number }> = {
    [ENTRY_POINT_KEYS.QUEEN_ALIA]: { lat: 31.7226, lng: 35.9932 },
    [ENTRY_POINT_KEYS.AMMAN_CIVIL]: { lat: 31.9726, lng: 35.9916 },
    [ENTRY_POINT_KEYS.KING_HUSSEIN]: { lat: 31.8686, lng: 35.5650 },
    [ENTRY_POINT_KEYS.WADI_ARABA]: { lat: 29.5647, lng: 35.0564 },
    [ENTRY_POINT_KEYS.SHEIKH_HUSSEIN]: { lat: 32.4425, lng: 35.5675 },
  };

  // Get translated name for entry point
  const getEntryPointName = (key: string) => {
    const mapping: Record<string, string> = {
      'queenAlia': t.airportTransfer.queenAliaAirport,
      'ammanCivil': t.airportTransfer.ammanCivilAirport,
      'kingHussein': t.airportTransfer.kingHusseinBridge,
      'wadiAraba': t.airportTransfer.wadiArabaBorder,
      'sheikhHussein': t.airportTransfer.sheikhHusseinBridge,
    };
    return mapping[key] || key;
  };

  // Refs for form fields
  const entryPointRef = useRef<HTMLSelectElement>(null);
  const serviceTypeRef = useRef<HTMLSelectElement>(null);
  const passengersRef = useRef<HTMLInputElement>(null);
  const vehicleTypeRef = useRef<HTMLSelectElement>(null);
  const tripDateRef = useRef<HTMLInputElement>(null);
  const locationRef = useRef<HTMLDivElement>(null);

  // Fetch vehicle types from Firebase
  useEffect(() => {
    const loadVehicleTypes = async () => {
      try {
        const types = await fetchVehicleTypes();
        setFirebaseVehicleTypes(types);
      } catch (error) {
        console.error("Error loading vehicle types:", error);
        // Fallback to local vehicle options if Firebase fails
      } finally {
        setLoadingVehicles(false);
      }
    };
    
    loadVehicleTypes();
  }, []);

  // Calculate price when vehicle type and location change
  useEffect(() => {
    const calculateTripPrice = async () => {
      // Only calculate if we have both vehicle type and selected location
      if (!formData.vehicleType || !selectedLocation) {
        setPriceCalculation(null);
        return;
      }

      setCalculatingPrice(true);

      try {
        // Get car details for the selected vehicle type
        const carDetails = await getCarDetailsByVehicleType(formData.vehicleType);
        
        if (!carDetails) {
          console.warn("No car details found for vehicle type:", formData.vehicleType);
          setPriceCalculation(null);
          setCalculatingPrice(false);
          return;
        }

        // Get entry point coordinates
        const entryPointCoords = ENTRY_POINT_COORDINATES[formData.entryPointType];
        
        if (!entryPointCoords) {
          console.warn("No coordinates found for entry point:", formData.entryPointType);
          setPriceCalculation(null);
          setCalculatingPrice(false);
          return;
        }

        // Calculate distance between entry point and selected location
        const distance = calculateDistance(
          entryPointCoords.lat,
          entryPointCoords.lng,
          selectedLocation.lat,
          selectedLocation.lng
        );

        // Calculate price with details
        const priceDetails = calculatePriceWithDetails(distance, carDetails);
        
        setPriceCalculation(priceDetails);
      } catch (error) {
        console.error("Error calculating price:", error);
        setPriceCalculation(null);
      } finally {
        setCalculatingPrice(false);
      }
    };

    calculateTripPrice();
  }, [formData.vehicleType, formData.entryPointType, selectedLocation]);

  // Get filtered vehicle types based on passenger count
  const getFilteredVehicleTypes = () => {
    const passengers = formData.passengers;
    const allVehicles = [
      { value: "Sedan (1-3 passengers)", maxPassengers: 3 },
      { value: "Van (1-7 passengers)", maxPassengers: 7 },
      { value: "Van (1-9 passengers)", maxPassengers: 9 },
      { value: "Mini Bus (1-20 passengers)", maxPassengers: 20 },
      { value: "Bus (1-50 passengers)", maxPassengers: 50 },
    ];

    return allVehicles.filter(vehicle => vehicle.maxPassengers >= passengers);
  };

  // Get filtered Firebase vehicle types based on passenger count
  const getFilteredFirebaseVehicleTypes = () => {
    const passengers = formData.passengers;
    
    return firebaseVehicleTypes.filter(type => {
      // Extract max passengers from the type string (e.g., "Sedan (1-3 passengers)")
      const match = type.match(/\(1-(\d+) passengers\)/);
      if (match) {
        const maxPassengers = parseInt(match[1]);
        return maxPassengers >= passengers;
      }
      return true; // Include types that don't follow the standard format
    });
  };

  // Handle location selection from search or map
  const handleLocationSelect = (location: { lat: number; lng: number; address: string }) => {
    // console.log('🎯 AirportTransferBooking: handleLocationSelect called with:', location);
    // console.log('📋 Current formData before update:', formData);
    // console.log('📋 Current errors before update:', errors);
    // console.log('📍 Current selectedLocation before update:', selectedLocation);
    
    const newLocation = { lat: location.lat, lng: location.lng, address: location.address };
    
    // console.log('🔄 Setting selectedLocation to:', newLocation);
    setSelectedLocation(newLocation);
    
    // console.log('🔄 Setting searchQuery to:', location.address);
    setSearchQuery(location.address);
    
    // console.log('🔄 Updating formData.dropOffLocation to:', location.address);
    setFormData(prevData => {
      const updated = { ...prevData, dropOffLocation: location.address };
      // console.log('📝 FormData updated:', updated);
      return updated;
    });
    
    // console.log('🔄 Clearing errors.dropOffLocation');
    setErrors(prevErrors => {
      const updated = { ...prevErrors, dropOffLocation: "" };
      // console.log('🧹 Errors updated:', updated);
      return updated;
    });
    
    // console.log('✅ State update calls completed');
  };

  // Debug effect to track selectedLocation changes
  useEffect(() => {
    // console.log('🔄 selectedLocation changed:', selectedLocation);
  }, [selectedLocation]);

  // Debug effect to track formData.dropOffLocation changes
  useEffect(() => {
    // console.log('🔄 formData.dropOffLocation changed:', formData.dropOffLocation);
  }, [formData.dropOffLocation]);

  // Debug effect to track errors.dropOffLocation changes
  useEffect(() => {
    // console.log('🔄 errors.dropOffLocation changed:', errors.dropOffLocation);
  }, [errors.dropOffLocation]);

  const validateForm = () => {
    // console.log('🔍 validateForm called');
    // console.log('📋 Current formData:', formData);
    // console.log('📍 Current selectedLocation:', selectedLocation);
    
    const newErrors: Record<string, string> = {};
    let firstErrorField: HTMLElement | null = null;

    if (!formData.entryPointType) {
      newErrors.entryPointType = "Entry point type is required";
      if (!firstErrorField) firstErrorField = entryPointRef.current;
    }
    if (!formData.serviceType) {
      newErrors.serviceType = "Service type is required";
      if (!firstErrorField) firstErrorField = serviceTypeRef.current;
    }
    if (!formData.passengers || formData.passengers < 1) {
      newErrors.passengers = "Number of passengers is required";
      if (!firstErrorField) firstErrorField = passengersRef.current;
    }
    if (!formData.vehicleType) {
      newErrors.vehicleType = "Vehicle type is required";
      if (!firstErrorField) firstErrorField = vehicleTypeRef.current;
    } else {
      // Validate that vehicle type can accommodate the number of passengers
      const vehicleTypeMatch = formData.vehicleType.match(/\(1-(\d+) passengers\)/);
      if (vehicleTypeMatch) {
        const maxPassengers = parseInt(vehicleTypeMatch[1]);
        if (formData.passengers > maxPassengers) {
          newErrors.vehicleType = `Selected vehicle can only accommodate up to ${maxPassengers} passengers. You have ${formData.passengers} passengers.`;
          if (!firstErrorField) firstErrorField = vehicleTypeRef.current;
        }
      }
    }
    if (!formData.tripDate) {
      newErrors.tripDate = "Trip date is required";
      if (!firstErrorField) firstErrorField = tripDateRef.current;
    } else {
      // Validate that trip date is not in the past
      const selectedDate = new Date(formData.tripDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      if (selectedDate < today) {
        newErrors.tripDate = "Trip date cannot be in the past";
        if (!firstErrorField) firstErrorField = tripDateRef.current;
      }
    }
    if (!formData.dropOffLocation) {
      newErrors.dropOffLocation = "Drop off location is required";
      if (!firstErrorField) firstErrorField = locationRef.current;
    }

    setErrors(newErrors);
    
    // Scroll to first error field
    if (firstErrorField) {
      firstErrorField.scrollIntoView({ behavior: 'smooth', block: 'center' });
      // Focus the field after a short delay to ensure scroll completes
      setTimeout(() => {
        firstErrorField?.focus();
      }, 500);
    }
    
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      // console.log("Form submitted:", formData, selectedLocation);
      // Handle form submission - proceed to next step
      onContinue({
        ...formData,
        selectedLocation,
        priceCalculation,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50">
      {/* Header - Same theme as landing page */}
      <header className="bg-gradient-to-r from-slate-800 via-slate-900 to-gray-900 sticky top-0 z-50 backdrop-blur-sm shadow-md">
        <div className="mx-auto px-4 lg:px-8 xl:px-12">
          <div className="flex items-center justify-between h-16 md:h-20" style={{ direction: 'ltr' }}>
            {/* Logo */}
            <button 
              onClick={onNavigateHome}
              className="flex items-center gap-3 group py-2 bg-transparent border-none cursor-pointer"
              type="button"
            >
              <img 
                src={logo} 
                alt="Jo Viaggio - Redefining Travel Across JO" 
                className="h-24 md:h-28 w-auto object-contain transition-transform group-hover:scale-105"
              />
            </button>

            {/* Back Button */}
            <button
              onClick={onBack}
              className="flex items-center gap-2 text-white/90 hover:text-white transition-colors bg-white/10 px-4 py-2 rounded-lg hover:bg-white/20"
            >
              <ArrowLeft className="w-5 h-5" />
              <span className="hidden sm:inline">{t.airportTransfer.backToHome}</span>
              <span className="sm:hidden">{t.common.back}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="bg-gradient-to-r from-orange-500 via-pink-500 to-rose-500 text-white py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-3 mb-4">
            <div className="bg-white/20 p-3 rounded-lg backdrop-blur-sm">
              <Plane className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-white mb-2">{t.services.airportTransfer}</h1>
              <p className="text-orange-50">
                {t.services.airportTransferDesc}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Form Section */}
      <div className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 md:p-8">
              <div className="mb-8">
                <h2 className="text-gray-900 mb-2">{t.airportTransfer.tripDetails}</h2>
                <p className="text-gray-600">
                  {t.airportTransfer.tripDetailsDesc}
                </p>
              </div>

              <form id="airport-transfer-form" onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Entry Point Type */}
                  <div>
                    <label htmlFor="entryPointType" className="block text-gray-700 mb-2">
                      {t.airportTransfer.entryPointType}
                    </label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <select
                        id="entryPointType"
                        value={formData.entryPointType}
                        onChange={(e) =>
                          setFormData({ ...formData, entryPointType: e.target.value })
                        }
                        className="w-full pl-10 pr-4 py-3 rounded-lg bg-white border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      >
                        <option value="queenAlia">{t.airportTransfer.queenAliaAirport}</option>
                        <option value="ammanCivil">{t.airportTransfer.ammanCivilAirport}</option>
                        <option value="kingHussein">{t.airportTransfer.kingHusseinBridge}</option>
                        <option value="wadiAraba">{t.airportTransfer.wadiArabaBorder}</option>
                        <option value="sheikhHussein">{t.airportTransfer.sheikhHusseinBridge}</option>
                      </select>
                    </div>
                  </div>

                  {/* Service Type */}
                  <div>
                    <label htmlFor="serviceType" className="block text-gray-700 mb-2">
                      {t.airportTransfer.serviceType} <span className="text-red-500">*</span>
                    </label>
                    <select
                      id="serviceType"
                      value={formData.serviceType}
                      onChange={(e) => {
                        setFormData({ ...formData, serviceType: e.target.value });
                        setErrors({ ...errors, serviceType: "" });
                      }}
                      className={`w-full px-4 py-3 rounded-lg bg-white border ${
                        errors.serviceType ? "border-red-500" : "border-gray-300"
                      } text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                    >
                      <option>{t.airportTransfer.pickUp}</option>
                      <option>{t.airportTransfer.dropOff}</option>
                    </select>
                    {errors.serviceType && (
                      <p className="text-red-500 text-sm mt-1">{errors.serviceType}</p>
                    )}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {/* Number of Passengers */}
                  <div>
                    <label htmlFor="passengers" className="block text-gray-700 mb-2">
                      {t.airportTransfer.numberOfPassengers} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        ref={passengersRef}
                        type="number"
                        id="passengers"
                        min="1"
                        max="50"
                        value={formData.passengers}
                        onChange={(e) => {
                          const newPassengers = parseInt(e.target.value);
                          setFormData({ ...formData, passengers: newPassengers, vehicleType: "" });
                          setErrors({ ...errors, passengers: "" });
                        }}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg bg-white border ${
                          errors.passengers ? "border-red-500" : "border-gray-300"
                        } text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                      />
                    </div>
                    <p className="text-sm text-gray-500 mt-1">Maximum 50 {t.airportTransfer.passengers}</p>
                    {errors.passengers && (
                      <p className="text-red-500 text-sm mt-1">{errors.passengers}</p>
                    )}
                  </div>

                  {/* Trip Date */}
                  <div>
                    <label htmlFor="tripDate" className="block text-gray-700 mb-2">
                      {t.airportTransfer.tripDate} <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        ref={tripDateRef}
                        type="date"
                        id="tripDate"
                        value={formData.tripDate}
                        onChange={(e) => {
                          setFormData({ ...formData, tripDate: e.target.value });
                          setErrors({ ...errors, tripDate: "" });
                        }}
                        className={`w-full pl-10 pr-4 py-3 rounded-lg bg-white border ${
                          errors.tripDate ? "border-red-500" : "border-gray-300"
                        } text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all`}
                      />
                    </div>
                    {errors.tripDate && (
                      <p className="text-red-500 text-sm mt-1">{errors.tripDate}</p>
                    )}
                  </div>
                </div>

                {/* Vehicle Type */}
                <div>
                  <label htmlFor="vehicleType" className="block text-gray-700 mb-2">
                    {t.airportTransfer.vehicleType} <span className="text-red-500">*</span>
                  </label>
                  
                  <div className="relative">
                    <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <select
                      ref={vehicleTypeRef}
                      id="vehicleType"
                      value={formData.vehicleType}
                      disabled={loadingVehicles}
                      onChange={(e) => {
                        setFormData({ ...formData, vehicleType: e.target.value });
                        setErrors({ ...errors, vehicleType: "" });
                      }}
                      className={`w-full pl-10 pr-4 py-3 rounded-lg bg-white border ${
                        errors.vehicleType ? "border-red-500" : "border-gray-300"
                      } text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                      <option value="">
                        {loadingVehicles ? t.airportTransfer.calculating : t.airportTransfer.selectVehicleType}
                      </option>
                      {firebaseVehicleTypes.length > 0 ? (
                        // Use Firebase vehicle types
                        getFilteredFirebaseVehicleTypes().map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))
                      ) : (
                        // Fallback to local options if Firebase is empty
                        getFilteredVehicleTypes().map((vehicle) => (
                          <option key={vehicle.value} value={vehicle.value}>
                            {vehicle.value}
                          </option>
                        ))
                      )}
                    </select>
                  </div>
                  {errors.vehicleType && (
                    <p className="text-red-500 text-sm mt-1">{errors.vehicleType}</p>
                  )}
                </div>

                <div className="border-t border-gray-200 pt-6 mt-8">
                  <h3 className="text-gray-900 mb-4">{t.common.locationDetails}</h3>
                  
                  {/* Conditional Location Fields based on Service Type */}
                  {formData.serviceType === "Pick Up" ? (
                    <>
                      {/* Pick Up Location - User Selection */}
                      <div ref={locationRef} className="mb-6">
                        <label htmlFor="pickUpLocation" className="block text-gray-700 mb-2">
                          {t.airportTransfer.pickUpLocationJordan} <span className="text-red-500">*</span>
                        </label>
                        <LocationSearchInput
                          value={searchQuery}
                          onChange={setSearchQuery}
                          onLocationSelect={handleLocationSelect}
                          placeholder="Search location in Jordan or click on map..."
                        />
                        {errors.dropOffLocation && (
                          <p className="text-red-500 text-sm mt-1">{errors.dropOffLocation}</p>
                        )}
                        
                        {selectedLocation && (
                          <div className="mt-2 flex items-start gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium">{t.airportTransfer.locationSelected}</p>
                              <p className="text-green-700">{selectedLocation.address}</p>
                            </div>
                          </div>
                        )}
                      </div>

                      {/* Drop Off Location - Airport (Read Only) */}
                      <div className="mb-6">
                        <label htmlFor="dropOffLocation" className="block text-gray-700 mb-2">
                          {t.common.dropOffLocation}
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
                          <input
                            type="text"
                            id="dropOffLocation"
                            value={getEntryPointName(formData.entryPointType)}
                            className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            readOnly
                          />
                        </div>
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Pick Up Location - Airport (Read Only) */}
                      <div className="mb-6">
                        <label htmlFor="pickUpLocation" className="block text-gray-700 mb-2">
                          {t.airportTransfer.pickUpLocation}
                        </label>
                        <div className="relative">
                          <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-blue-600" />
                          <input
                            type="text"
                            id="pickUpLocation"
                            value={getEntryPointName(formData.entryPointType)}
                            className="w-full pl-10 pr-4 py-3 rounded-lg bg-gray-50 border border-gray-300 text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            readOnly
                          />
                        </div>
                      </div>

                      {/* Drop Off Location - User Selection */}
                      <div className="mb-6">
                        <label htmlFor="dropOffLocation" className="block text-gray-700 mb-2">
                          {t.airportTransfer.dropOffLocationJordan} <span className="text-red-500">*</span>
                        </label>
                        <LocationSearchInput
                          value={searchQuery}
                          onChange={setSearchQuery}
                          onLocationSelect={handleLocationSelect}
                          placeholder="Search location in Jordan or click on map..."
                        />
                        {errors.dropOffLocation && (
                          <p className="text-red-500 text-sm mt-1">{errors.dropOffLocation}</p>
                        )}
                        
                        {selectedLocation && (
                          <div className="mt-2 flex items-start gap-2 text-sm text-green-600 bg-green-50 p-3 rounded-lg">
                            <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="font-medium">{t.airportTransfer.locationSelected}</p>
                              <p className="text-green-700">{selectedLocation.address}</p>
                            </div>
                          </div>
                        )}
                      </div>
                    </>
                  )}

                  {/* Map - Always below both location fields */}
                  <div>
                    <GoogleMapSelector
                      selectedLocation={selectedLocation}
                      onLocationSelect={handleLocationSelect}
                    />
                  </div>
                </div>
              </form>
            </div>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Price Calculation Card */}
            {(priceCalculation || calculatingPrice || (selectedLocation && !formData.vehicleType)) && (
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <h3 className="text-gray-900 mb-4">{t.airportTransfer.estimatedPrice}</h3>
                
                {calculatingPrice ? (
                  <div className="flex items-center justify-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600"></div>
                  </div>
                ) : selectedLocation && !formData.vehicleType ? (
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-sm text-blue-800">
                      <strong>{t.airportTransfer.selectVehicleType}</strong> to see the estimated price for your trip.
                    </p>
                  </div>
                ) : priceCalculation ? (
                  <div className="space-y-4">
                    {/* Final Price */}
                    <div className="bg-gradient-to-br from-orange-500 to-pink-600 text-white rounded-lg p-4">
                      <p className="text-sm opacity-90 mb-1">{t.airportTransfer.estimatedTotalPrice}</p>
                      <p className="text-3xl">{formatPrice(priceCalculation.finalPrice)}</p>
                    </div>
                    
                    <div className="bg-blue-50 border border-blue-100 rounded-lg p-3">
                      <p className="text-xs text-blue-800">
                        <strong>{t.common.note}:</strong> {t.airportTransfer.priceNoteText}
                      </p>
                    </div>

                    {/* Continue Booking Button */}
                    <button
                      type="submit"
                      form="airport-transfer-form"
                      className="w-full bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-3 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02]"
                    >
                      {t.airportTransfer.continueBooking}
                    </button>
                  </div>
                ) : null}
              </div>
            )}
            
            {/* Info Card */}
            <div className="bg-gradient-to-br from-orange-50 to-pink-50 rounded-xl p-6 border border-orange-100">
              <h3 className="text-gray-900 mb-3">{t.airportTransfer.needHelp}</h3>
              <p className="text-gray-600 mb-4 text-sm">
                {t.airportTransfer.ourTeamAvailable}
              </p>
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-orange-600 hover:text-pink-600 text-sm inline-flex items-center gap-1 transition-colors cursor-pointer"
              >
                {t.airportTransfer.contactSupport}
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}