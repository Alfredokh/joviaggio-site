import { ArrowLeft, Calendar, Plus, Trash2, X } from "lucide-react";
import { useState, useEffect } from "react";
import { useLanguage } from "../contexts/LanguageContext";
import logo from "figma:asset/b5618ef93696678e9e05a1d7e14e2b22cd7705eb.png";
import { fetchVehicleTypes, fetchDestinations, Destination } from "../firebase/services";

interface CustomPlanBookingProps {
  vehicleName?: string;
  onBack: () => void;
  onContinue: (data: CustomPlanData) => void;
  onNavigateHome?: () => void;
}

export interface CustomPlanData {
  numberOfPassengers: number;
  startDate: string;
  numberOfDays: number;
  vehicleType: string;
  dailyTrips: DailyTrip[];
}

interface DailyTrip {
  day: number;
  date: string;
  trips: Trip[];
}

interface Trip {
  id: string;
  location: string;
  time: string;
}

const TRIP_LOCATIONS = [
  "Airport Pick Up",
  "Airport Drop Off",
  "King Hussein Border Pick Up",
  "King Hussein Border Drop Off",
  "Sheikh Hussein Border Pick Up",
  "Sheikh Hussein Border Drop Off",
  "Amman Tour",
  "Petra",
  "Ajloun",
  "Jerash",
  "Madaba",
  "Dead Sea",
  "Wadi Rum",
];

const VEHICLE_OPTIONS = [
  { name: "Sedan", maxPassengers: 3 },
  { name: "Van", maxPassengers: 6 },
  { name: "Mini Bus", maxPassengers: 14 },
  { name: "Large Shuttle", maxPassengers: 30 },
  { name: "Coaster", maxPassengers: 25 },
];

export function CustomPlanBooking({ vehicleName, onBack, onContinue, onNavigateHome }: CustomPlanBookingProps) {
  const [numberOfPassengers, setNumberOfPassengers] = useState<number>(1);
  const [startDate, setStartDate] = useState<string>("");
  const [numberOfDays, setNumberOfDays] = useState<number>(1);
  const [vehicleType, setVehicleType] = useState<string>(vehicleName || "");
  const [dailyTrips, setDailyTrips] = useState<DailyTrip[]>([]);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [firebaseVehicleTypes, setFirebaseVehicleTypes] = useState<string[]>([]);
  const [loadingVehicles, setLoadingVehicles] = useState(true);
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [loadingDestinations, setLoadingDestinations] = useState(true);
  const { t, language } = useLanguage();
  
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

  // Fetch destinations from Firebase
  useEffect(() => {
    const loadDestinations = async () => {
      try {
        const dests = await fetchDestinations();
        setDestinations(dests);
      } catch (error) {
        console.error("Error loading destinations:", error);
        // Fallback to local trip locations if Firebase fails
      } finally {
        setLoadingDestinations(false);
      }
    };
    
    loadDestinations();
  }, []);

  const getTripLocations = () => {
    // If Firebase destinations are loaded, use them
    if (destinations && destinations.length > 0) {
      // Use city-ar for Arabic, city-en for English, German, and Italian
      const fieldName = language === 'ar' ? 'city-ar' : 'city-en';
      return destinations.map(dest => dest[fieldName]).filter(Boolean);
    }
    
    // Fallback to hardcoded translated locations
    return [
      t.locations.airportPickup,
      t.locations.airportDropoff,
      t.locations.kingHusseinPickup,
      t.locations.kingHusseinDropoff,
      t.locations.sheikhHusseinPickup,
      t.locations.sheikhHusseinDropoff,
      t.locations.ammanTour,
      t.locations.petra,
      t.locations.ajloun,
      t.locations.jerash,
      t.locations.madaba,
      t.locations.deadSea,
      t.locations.wadiRum,
    ];
  };

  // Initialize daily trips when number of days changes
  useEffect(() => {
    if (numberOfDays > 0 && startDate) {
      const trips: DailyTrip[] = [];
      const start = new Date(startDate);
      
      for (let i = 0; i < numberOfDays; i++) {
        const currentDate = new Date(start);
        currentDate.setDate(start.getDate() + i);
        
        // Keep existing trips if they exist
        const existingDay = dailyTrips.find(dt => dt.day === i + 1);
        
        trips.push({
          day: i + 1,
          date: currentDate.toISOString().split('T')[0],
          trips: existingDay?.trips || [],
        });
      }
      
      setDailyTrips(trips);
    }
  }, [numberOfDays, startDate]);

  const availableVehicles = VEHICLE_OPTIONS.filter(
    (vehicle) => vehicle.maxPassengers >= numberOfPassengers
  );

  const addTrip = (dayIndex: number) => {
    const newTrips = [...dailyTrips];
    const newTrip: Trip = {
      id: `${Date.now()}-${Math.random()}`,
      location: "",
      time: "",
    };
    newTrips[dayIndex].trips.push(newTrip);
    setDailyTrips(newTrips);
  };

  const removeTrip = (dayIndex: number, tripId: string) => {
    const newTrips = [...dailyTrips];
    newTrips[dayIndex].trips = newTrips[dayIndex].trips.filter(t => t.id !== tripId);
    setDailyTrips(newTrips);
  };

  const updateTrip = (dayIndex: number, tripId: string, field: 'location' | 'time', value: string) => {
    const newTrips = [...dailyTrips];
    const trip = newTrips[dayIndex].trips.find(t => t.id === tripId);
    if (trip) {
      trip[field] = value;
      
      // Sort trips by time
      newTrips[dayIndex].trips.sort((a, b) => {
        if (!a.time) return 1;
        if (!b.time) return -1;
        return a.time.localeCompare(b.time);
      });
    }
    setDailyTrips(newTrips);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!numberOfPassengers || numberOfPassengers < 1) {
      newErrors.passengers = "Please enter number of passengers";
    }
    if (!startDate) {
      newErrors.startDate = "Please select a start date";
    }
    if (!numberOfDays || numberOfDays < 1) {
      newErrors.numberOfDays = "Please enter number of days";
    }
    if (!vehicleType) {
      newErrors.vehicleType = "Please select a vehicle type";
    }

    // Check if each day has at least one complete trip
    dailyTrips.forEach((day, index) => {
      if (day.trips.length === 0) {
        newErrors[`day${index}`] = `Day ${day.day} must have at least one trip`;
      } else {
        // Check if all trips have location and time
        day.trips.forEach((trip, tripIndex) => {
          if (!trip.location) {
            newErrors[`day${index}trip${tripIndex}location`] = "Location is required";
          }
          if (!trip.time) {
            newErrors[`day${index}trip${tripIndex}time`] = "Time is required";
          }
        });
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onContinue({
        numberOfPassengers,
        startDate,
        numberOfDays,
        vehicleType,
        dailyTrips,
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-pink-50 to-rose-50">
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

      <div className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        {/* Title Section */}
        <div className="text-center mb-10">
          {vehicleName && (
            <div className="inline-block bg-orange-100 text-orange-700 px-4 py-2 rounded-full mb-4">
              <span className="text-sm">{t.customPlan.preSelected}: {vehicleName}</span>
            </div>
          )}
          <h1 className="text-gray-900 mb-3 text-3xl md:text-4xl">{t.customPlan.title}</h1>
          <p className="text-gray-600">
            {t.customPlan.subtitle}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Information Card */}
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
            <h2 className="text-gray-900 mb-6 text-xl md:text-2xl">{t.customPlan.tripDetails}</h2>
            
            <div className="grid md:grid-cols-2 gap-6">
              {/* Number of Passengers */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.customPlan.numberOfPassengers} <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  value={numberOfPassengers || ""}
                  onChange={(e) => setNumberOfPassengers(parseInt(e.target.value) || 0)}
                  className={`w-full px-4 py-3 border ${errors.passengers ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                  placeholder={t.customPlan.enterNumber}
                />
                {errors.passengers && <p className="text-red-500 text-sm mt-1">{errors.passengers}</p>}
              </div>

              {/* Start Date */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.customPlan.startDate} <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  min={new Date().toISOString().split('T')[0]}
                  className={`w-full px-4 py-3 border ${errors.startDate ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                />
                {errors.startDate && <p className="text-red-500 text-sm mt-1">{errors.startDate}</p>}
              </div>

              {/* Number of Days */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.customPlan.numberOfDays} <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  min="1"
                  max="30"
                  value={numberOfDays || ""}
                  onChange={(e) => setNumberOfDays(parseInt(e.target.value) || 0)}
                  className={`w-full px-4 py-3 border ${errors.numberOfDays ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500`}
                  placeholder={t.customPlan.enterDays}
                />
                {errors.numberOfDays && <p className="text-red-500 text-sm mt-1">{errors.numberOfDays}</p>}
              </div>

              {/* Vehicle Type */}
              <div>
                <label className="block text-gray-700 mb-2">
                  {t.customPlan.vehicleType} <span className="text-red-500">*</span>
                </label>
                <select
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  disabled={loadingVehicles}
                  className={`w-full px-4 py-3 border ${errors.vehicleType ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                  <option value="">
                    {loadingVehicles ? "Loading vehicles..." : t.customPlan.selectVehicle}
                  </option>
                  {firebaseVehicleTypes.length > 0 ? (
                    // Use Firebase vehicle types
                    firebaseVehicleTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))
                  ) : (
                    // Fallback to local options if Firebase is empty
                    availableVehicles.map((vehicle) => (
                      <option key={vehicle.name} value={vehicle.name}>
                        {vehicle.name} ({t.customPlan.upTo} {vehicle.maxPassengers} {t.common.passengers})
                      </option>
                    ))
                  )}
                </select>
                {errors.vehicleType && <p className="text-red-500 text-sm mt-1">{errors.vehicleType}</p>}
                {!loadingVehicles && firebaseVehicleTypes.length === 0 && numberOfPassengers > 0 && availableVehicles.length === 0 && (
                  <p className="text-amber-600 text-sm mt-1">
                    {t.customPlan.noVehicles} {numberOfPassengers} {t.customPlan.maxCapacity}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Daily Trip Planning */}
          {dailyTrips.length > 0 && (
            <div className="space-y-6">
              <h2 className="text-gray-900 text-xl md:text-2xl">{t.customPlan.planActivities}</h2>
              
              {dailyTrips.map((day, dayIndex) => (
                <div key={day.day} className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-gray-900 text-lg md:text-xl">{t.customPlan.day} {day.day}</h3>
                      <p className="text-gray-600 text-sm">{formatDate(day.date)}</p>
                    </div>
                  </div>

                  {errors[`day${dayIndex}`] && (
                    <p className="text-red-500 text-sm mb-4">{errors[`day${dayIndex}`]}</p>
                  )}

                  {day.trips.length === 0 ? (
                    <div className="text-center py-8 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
                      <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                      <p className="text-gray-500 mb-4">{t.customPlan.noTrips}</p>
                      <p className="text-orange-600 mb-4">
                        {t.customPlan.clickToAdd}
                      </p>
                      <button
                        type="button"
                        onClick={() => addTrip(dayIndex)}
                        className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white p-3 rounded-full hover:from-orange-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg transform hover:scale-110 mx-auto"
                        title={t.customPlan.addTrip}
                      >
                        <Plus className="w-5 h-5" />
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {day.trips.map((trip, tripIndex) => (
                        <div key={trip.id}>
                          <div className="flex gap-3 items-start bg-gray-50 p-4 rounded-lg">
                            <div className="flex-1 grid md:grid-cols-2 gap-3">
                              <div>
                                <label className="block text-gray-700 text-sm mb-1">
                                  {t.customPlan.location} <span className="text-red-500">*</span>
                                </label>
                                <select
                                  value={trip.location}
                                  onChange={(e) => updateTrip(dayIndex, trip.id, 'location', e.target.value)}
                                  className={`w-full px-3 py-3 md:py-4 border ${errors[`day${dayIndex}trip${tripIndex}location`] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 bg-white text-base md:text-sm min-h-[48px]`}
                                >
                                  <option value="">{t.customPlan.selectLocation}</option>
                                  {getTripLocations().map((location) => (
                                    <option key={location} value={location}>
                                      {location}
                                    </option>
                                  ))}
                                </select>
                                {errors[`day${dayIndex}trip${tripIndex}location`] && (
                                  <p className="text-red-500 text-xs mt-1">{t.customPlan.locationRequired}</p>
                                )}
                              </div>

                              <div>
                                <label className="block text-gray-700 text-sm mb-1">
                                  {t.customPlan.time} <span className="text-red-500">*</span>
                                </label>
                                <input
                                  type="time"
                                  value={trip.time}
                                  onChange={(e) => updateTrip(dayIndex, trip.id, 'time', e.target.value)}
                                  className={`w-full px-3 py-3 md:py-4 border ${errors[`day${dayIndex}trip${tripIndex}time`] ? 'border-red-500' : 'border-gray-300'} rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 text-base md:text-sm min-h-[48px]`}
                                />
                                {errors[`day${dayIndex}trip${tripIndex}time`] && (
                                  <p className="text-red-500 text-xs mt-1">{t.customPlan.timeRequired}</p>
                                )}
                              </div>
                            </div>

                            <button
                              type="button"
                              onClick={() => removeTrip(dayIndex, trip.id)}
                              className="text-red-500 hover:text-red-700 p-2 hover:bg-red-50 rounded-lg transition-colors mt-6"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </div>
                      ))}
                      
                      {/* Add Trip button - appears once at the bottom after all destinations */}
                      <div className="flex justify-center py-2">
                        <button
                          type="button"
                          onClick={() => addTrip(dayIndex)}
                          className="flex items-center justify-center gap-2 bg-gradient-to-r from-orange-500 to-pink-600 text-white p-3 rounded-full hover:from-orange-600 hover:to-pink-700 transition-all shadow-md hover:shadow-lg transform hover:scale-110"
                          title={t.customPlan.addTrip}
                        >
                          <Plus className="w-5 h-5" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Submit Button */}
          {dailyTrips.length > 0 && (
            <div className="flex justify-center">
              <button
                type="submit"
                className="bg-gradient-to-r from-orange-500 to-pink-600 text-white px-8 py-4 rounded-lg hover:from-orange-600 hover:to-pink-700 transition-all shadow-lg hover:shadow-xl transform hover:scale-[1.02] text-lg"
              >
                {t.customPlan.continueConfirm}
              </button>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}