export type Language = 'en' | 'ar' | 'de' | 'it';

export interface Translations {
  // Header
  header: {
    aboutUs: string;
    ourFleet: string;
    prices: string;
  };
  
  // Hero Slider
  hero: {
    slide1Title: string;
    slide1Subtitle: string;
    slide2Title: string;
    slide2Subtitle: string;
    slide3Title: string;
    slide3Subtitle: string;
    slide4Title: string;
    slide4Subtitle: string;
    bookNow: string;
  };
  
  // Service Options
  services: {
    airportTitle: string;
    airportDesc: string;
    customTitle: string;
    customDesc: string;
    learnMore: string;
    chooseService: string;
    selectService: string;
  };
  
  // Contact
  contact: {
    title: string;
    subtitle: string;
    nameLabel: string;
    namePlaceholder: string;
    emailLabel: string;
    emailPlaceholder: string;
    phoneLabel: string;
    phonePlaceholder: string;
    messageLabel: string;
    messagePlaceholder: string;
    sendMessage: string;
    infoTitle: string;
    phoneTitle: string;
    emailTitle: string;
    addressTitle: string;
    address: string;
    successMessage: string;
  };
  
  // Fleet
  fleet: {
    title: string;
    subtitle: string;
    passengers: string;
    luggage: string;
    features: string;
    bookVehicle: string;
    helpTitle: string;
    helpDesc: string;
    contactTeam: string;
    sedan: {
      name: string;
      desc: string;
      capacity: string;
      features: string[];
    };
    van: {
      name: string;
      desc: string;
      capacity: string;
      features: string[];
    };
    miniBus: {
      name: string;
      desc: string;
      capacity: string;
      features: string[];
    };
    largeShuttle: {
      name: string;
      desc: string;
      capacity: string;
      features: string[];
    };
    coaster: {
      name: string;
      desc: string;
      capacity: string;
      features: string[];
    };
  };
  
  // Prices
  prices: {
    title: string;
    subtitle: string;
    pickupDropoffTitle: string;
    pickupDropoffDesc: string;
    customProgramsTitle: string;
    customProgramsDesc: string;
    cancellationTitle: string;
    cancellationDesc: string;
    rescheduleTitle: string;
    rescheduleDesc: string;
    rescheduleChargeTitle: string;
    rescheduleChargeDesc: string;
    noteTitle: string;
    noteDesc: string;
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
  };
  
  // About Us
  about: {
    heroTitle: string;
    heroSubtitle: string;
    introTitle: string;
    introText: string;
    yearsExperience: string;
    happyCustomers: string;
    professionalDrivers: string;
    vehiclesFleet: string;
    whyChooseTitle: string;
    value1Title: string;
    value1Desc: string;
    value2Title: string;
    value2Desc: string;
    value3Title: string;
    value3Desc: string;
    value4Title: string;
    value4Desc: string;
    fleetTitle: string;
    fleetDesc: string;
    driversTitle: string;
    driversDesc: string;
    ctaTitle: string;
    ctaDesc: string;
    contactUs: string;
  };
  
  // Vehicle Booking Options
  vehicleBooking: {
    back: string;
    selected: string;
    chooseService: string;
    serviceDesc: string;
  };
  
  // Airport Transfer
  airportTransfer: {
    title: string;
    subtitle: string;
    passengerInfo: string;
    fullName: string;
    fullNamePlaceholder: string;
    numberOfPassengers: string;
    selectPassengers: string;
    serviceDetails: string;
    serviceType: string;
    selectService: string;
    pickupFrom: string;
    dropoffTo: string;
    airport: string;
    kingHusseinBorder: string;
    sheikhHusseinBorder: string;
    anyLocation: string;
    pickupDate: string;
    pickupTime: string;
    flightNumber: string;
    flightNumberPlaceholder: string;
    vehicleSelection: string;
    vehicleDesc: string;
    selectVehicle: string;
    passengers: string;
    luggage: string;
    locationDetails: string;
    locationDesc: string;
    searchLocation: string;
    dropPin: string;
    continue: string;
    required: string;
    validationEmail: string;
    validationPassengers: string;
    validationService: string;
    validationPickup: string;
    validationDropoff: string;
    validationDate: string;
    validationTime: string;
    validationVehicle: string;
    validationLocation: string;
    // New Booking Form keys
    backToHome: string;
    heroTitle: string;
    heroSubtitle: string;
    tripDetails: string;
    tripDetailsDesc: string;
    entryPointType: string;
    queenAliaAirport: string;
    ammanCivilAirport: string;
    kingHusseinBridge: string;
    wadiArabaBorder: string;
    sheikhHusseinBridge: string;
    pickUp: string;
    dropOff: string;
    tripDate: string;
    vehicleType: string;
    dropOffLocation: string;
    selectVehicleType: string;
    maxPassengers: string;
    datePlaceholder: string;
    dateCannotBePast: string;
    entryPointRequired: string;
    serviceTypeRequired: string;
    passengersRequired: string;
    vehicleTypeRequired: string;
    tripDateRequired: string;
    dropOffRequired: string;
    vehicleCapacityError: string;
    priceEstimate: string;
    distance: string;
    basePrice: string;
    variablePrice: string;
    totalPrice: string;
    calculating: string;
    searchAddress: string;
    selectLocationOnMap: string;
    showingVehicles: string;
    pickUpLocationJordan: string;
    dropOffLocationJordan: string;
    routeMap: string;
    clickOnMap: string;
    continueBooking: string;
    estimatedTotal: string;
    minimumPriceApplied: string;
    maximumPriceApplied: string;
    effectiveRate: string;
    calculated: string;
    priceNote: string;
    needHelp: string;
    ourTeamAvailable: string;
    contactSupport: string;
    bookingSummary: string;
    service: string;
    vehicle: string;
    finalPriceNote: string;
    pickUpLocation: string;
    locationSelected: string;
    estimatedPrice: string;
    estimatedTotalPrice: string;
    priceNoteText: string;
  };
  
  // Custom Plan
  customPlan: {
    title: string;
    subtitle: string;
    tripDetails: string;
    numberOfPassengers: string;
    startDate: string;
    numberOfDays: string;
    vehicleType: string;
    selectVehicle: string;
    planActivities: string;
    addTrip: string;
    noTrips: string;
    clickToAdd: string;
    location: string;
    selectLocation: string;
    time: string;
    continueConfirm: string;
    day: string;
    enterNumber: string;
    enterDays: string;
    preSelected: string;
    upTo: string;
    noVehicles: string;
    maxCapacity: string;
    dayMustHaveTrip: string;
    locationRequired: string;
    timeRequired: string;
  };
  
  // Confirmation Pages
  confirmation: {
    title: string;
    subtitle: string;
    travellerDetails: string;
    fullName: string;
    email: string;
    phone: string;
    bookingDetails: string;
    tripDetails: string;
    serviceType: string;
    pickupLocation: string;
    dropoffLocation: string;
    pickupDateTime: string;
    flightNumber: string;
    vehicle: string;
    backToEdit: string;
    submitRequest: string;
    emailPlaceholder: string;
    phonePlaceholder: string;
    namePlaceholder: string;
    tripDate: string;
    numberOfPassengers: string;
    vehicleType: string;
    totalPrice: string;
    emailAddress: string;
    mobileNumber: string;
    pickUpTime: string;
    specialInstructions: string;
    specialInstructionsPlaceholder: string;
    confirmationEmailSentTo: string;
    teamReviewMessage: string;
    errors: {
      fullNameRequired: string;
      emailRequired: string;
      emailInvalid: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
  };
  
  // Success Pages
  success: {
    congratulations: string;
    successMessage: string;
    quotationMessage: string;
    thanksMessage: string;
    backToHome: string;
    needHelp: string;
  };
  
  // Trip Locations
  locations: {
    airportPickup: string;
    airportDropoff: string;
    kingHusseinPickup: string;
    kingHusseinDropoff: string;
    sheikhHusseinPickup: string;
    sheikhHusseinDropoff: string;
    ammanTour: string;
    petra: string;
    ajloun: string;
    jerash: string;
    madaba: string;
    deadSea: string;
    wadiRum: string;
  };
  
  // Common
  common: {
    back: string;
    continue: string;
    submit: string;
    cancel: string;
    confirm: string;
    save: string;
    edit: string;
    delete: string;
    search: string;
    loading: string;
    error: string;
    success: string;
    required: string;
    optional: string;
    select: string;
    passengers: string;
    days: string;
    clientInformation: string;
    confirmBooking: string;
    locationDetails: string;
    dropOffLocation: string;
  };
  
  // Footer
  footer: {
    home: string;
    rights: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    header: {
      aboutUs: "About Us",
      ourFleet: "Our Fleet",
      prices: "Prices",
    },
    hero: {
      slide1Title: "Discover Petra",
      slide1Subtitle: "Experience the ancient wonder of the world",
      slide2Title: "Explore Jerash",
      slide2Subtitle: "Journey through Roman history",
      slide3Title: "Airport Transfers",
      slide3Subtitle: "Reliable and comfortable transportation",
      slide4Title: "Professional Drivers",
      slide4Subtitle: "Experienced and courteous service",
      bookNow: "Book Now",
    },
    services: {
      airportTitle: "Airport/Border Transfer",
      airportDesc: "Safe and timely transfers to airports and border crossings.",
      customTitle: "Custom Plan",
      customDesc: "Tailored transportation solutions for your specific needs.",
      learnMore: "Learn More",
      chooseService: "Choose Your Service",
      selectService: "Select the service that best fits your needs",
    },
    contact: {
      title: "Contact Us",
      subtitle: "Get in touch with us for any inquiries",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your name",
      emailLabel: "Email Address",
      emailPlaceholder: "your.email@example.com",
      phoneLabel: "Phone Number",
      phonePlaceholder: "123456789",
      messageLabel: "Message",
      messagePlaceholder: "Tell us how we can help you...",
      sendMessage: "Send Message",
      infoTitle: "Contact Information",
      phoneTitle: "Phone",
      emailTitle: "Email",
      addressTitle: "Address",
      address: "Amman, Jordan",
      successMessage: "Thank you! Your message has been sent successfully.",
    },
    fleet: {
      title: "Our Fleet",
      subtitle: "Choose from our range of modern, comfortable vehicles",
      passengers: "Passengers",
      luggage: "Luggage",
      features: "Features",
      bookVehicle: "Book This Vehicle",
      helpTitle: "Need Help?",
      helpDesc: "Our team is here to assist you with any questions or concerns.",
      contactTeam: "Contact Our Team",
      sedan: {
        name: "Sedan",
        desc: "Perfect for small groups and business travelers",
        capacity: "Up to 4 passengers",
        features: ["Air Conditioning", "Comfortable Seats", "Professional Driver"],
      },
      van: {
        name: "Van",
        desc: "Ideal for families and small groups",
        capacity: "Up to 7 passengers",
        features: ["Spacious Interior", "Air Conditioning", "WiFi", "Ample Luggage Space"],
      },
      miniBus: {
        name: "Large Van",
        desc: "Great for medium-sized groups",
        capacity: "Up to 9 passengers",
        features: ["Comfortable Seating", "Air Conditioning", "WiFi", "Ample Luggage Space"],
      },
      largeShuttle: {
        name: "Mini Bus",
        desc: "Perfect for large groups and tours",
        capacity: "Up to 19 passengers",
        features: ["Comfortable Seating", "Air Conditioning", "WiFi", "Large Luggage Capacity"],
      },
      coaster: {
        name: "Large Shuttle",
        desc: "Ideal for group tours and events",
        capacity: "Up to 50 passengers",
        features: ["Premium Comfort", "Air Conditioning", "WiFi", "Professional Service"],
      },
    },
    about: {
      heroTitle: "About Our Company",
      heroSubtitle: "Your trusted partner for premium transportation services in Jordan",
      introTitle: "Excellence in Transportation",
      introText: "We are a specialized firm in arranging transportation for tourists with a fleet of new vehicles ranging from sedans, vans, mini buses and large shuttles. All our drivers are professional with extensive experience in touristic places. We offer customizable plans and are known for punctuality and managing customer experience with meet and greet services at borders and airports.",
      yearsExperience: "Years Experience",
      happyCustomers: "Happy Customers",
      professionalDrivers: "Professional Drivers",
      vehiclesFleet: "Vehicles Fleet",
      whyChooseTitle: "Why Choose Us",
      value1Title: "Punctuality",
      value1Desc: "We pride ourselves on being on time, every time. Your schedule is our priority.",
      value2Title: "Professional Drivers",
      value2Desc: "Experienced drivers with extensive knowledge of touristic destinations.",
      value3Title: "Meet & Greet",
      value3Desc: "Personalized service with assistance at airports and border crossings.",
      value4Title: "Custom Solutions",
      value4Desc: "Flexible itineraries tailored to your specific travel needs.",
      fleetTitle: "Our Fleet & Drivers",
      fleetDesc: "Our fleet consists of modern, well-maintained vehicles equipped with air conditioning and comfortable seating. From sedans perfect for business travelers to large shuttles for group tours, we have the right vehicle for every journey. Each vehicle is regularly serviced to ensure your safety and comfort throughout your trip.",
      driversTitle: "Professional Excellence",
      driversDesc: "All our drivers are carefully selected professionals with extensive experience in the tourism industry. They possess in-depth knowledge of Jordan's historic sites and touristic destinations. Beyond driving, they serve as cultural ambassadors, ensuring you have an enriching and memorable experience.",
      ctaTitle: "Ready to Start Your Journey?",
      ctaDesc: "Book your transportation today and experience the difference of professional service.",
      contactUs: "Contact Us",
    },
    vehicleBooking: {
      back: "Back",
      selected: "Selected",
      chooseService: "Choose Your Service",
      serviceDesc: "Select the type of service you need for your",
    },
    airportTransfer: {
      title: "Airport/Border Transfer Booking",
      subtitle: "Fill in your details for a seamless transfer experience",
      passengerInfo: "Passenger Information",
      fullName: "Full Name",
      fullNamePlaceholder: "Enter your full name",
      numberOfPassengers: "Number of Passengers",
      selectPassengers: "Select number",
      serviceDetails: "Service Details",
      serviceType: "Service Type",
      selectService: "Select service",
      pickupFrom: "Pickup From",
      dropoffTo: "Drop-off To",
      airport: "Airport",
      kingHusseinBorder: "King Hussein Border",
      sheikhHusseinBorder: "Sheikh Hussein Border",
      anyLocation: "Any Location in Jordan",
      pickupDate: "Pickup Date",
      pickupTime: "Pickup Time",
      flightNumber: "Flight Number",
      flightNumberPlaceholder: "e.g., RJ123 (optional)",
      vehicleSelection: "Vehicle Selection",
      vehicleDesc: "Choose your preferred vehicle based on your group size",
      selectVehicle: "Select a vehicle",
      passengers: "passengers",
      luggage: "luggage",
      locationDetails: "Location Details",
      locationDesc: "Mark your exact pickup/drop-off location on the map or search for an address",
      searchLocation: "Search for a location...",
      dropPin: "Or drop a pin on the map",
      continue: "Continue to Confirmation",
      required: "required",
      validationEmail: "Please enter your email",
      validationPassengers: "Please select number of passengers",
      validationService: "Please select service type",
      validationPickup: "Please select pickup location",
      validationDropoff: "Please select drop-off location",
      validationDate: "Please select pickup date",
      validationTime: "Please select pickup time",
      validationVehicle: "Please select a vehicle",
      validationLocation: "Please mark your location on the map or search for an address",
      // New Booking Form keys
      backToHome: "Back to Home",
      heroTitle: "Airport/Border Transfer Booking",
      heroSubtitle: "Fill in your details for a seamless transfer experience",
      tripDetails: "Trip Details",
      tripDetailsDesc: "Enter the details of your trip",
      entryPointType: "Entry Point Type",
      queenAliaAirport: "Queen Alia Airport",
      ammanCivilAirport: "Amman Civil Airport",
      kingHusseinBridge: "King Hussein Bridge/Allenby",
      wadiArabaBorder: "Wadi Araba Border",
      sheikhHusseinBridge: "Sheikh Hussein Bridge",
      pickUp: "Pick Up",
      dropOff: "Drop Off",
      tripDate: "Trip Date",
      vehicleType: "Vehicle Type",
      dropOffLocation: "Drop Off Location",
      selectVehicleType: "Select Vehicle Type",
      maxPassengers: "Max Passengers",
      datePlaceholder: "Select a date",
      dateCannotBePast: "Date cannot be in the past",
      entryPointRequired: "Entry point is required",
      serviceTypeRequired: "Service type is required",
      passengersRequired: "Number of passengers is required",
      vehicleTypeRequired: "Vehicle type is required",
      tripDateRequired: "Trip date is required",
      dropOffRequired: "Drop off location is required",
      vehicleCapacityError: "Selected vehicle cannot accommodate the number of passengers",
      priceEstimate: "Price Estimate",
      distance: "Distance",
      basePrice: "Base Price",
      variablePrice: "Variable Price",
      totalPrice: "Total Price",
      calculating: "Calculating...",
      searchAddress: "Search for an address...",
      selectLocationOnMap: "Select location on map",
      showingVehicles: "Showing {count} of {total} vehicle types for {passengers} passenger",
      pickUpLocationJordan: "Pick Up Location (Jordan)",
      dropOffLocationJordan: "Drop Off Location (Jordan)",
      routeMap: "Route Map",
      clickOnMap: "Click on the map to drop a pin or use search above (Jordan only)",
      continueBooking: "Continue Booking",
      estimatedTotal: "Estimated Total",
      minimumPriceApplied: "Minimum price applied",
      maximumPriceApplied: "Maximum price applied",
      effectiveRate: "Effective Rate",
      calculated: "Calculated",
      priceNote: "Final price will be confirmed by our team",
      needHelp: "Need Help?",
      ourTeamAvailable: "Our team is available 24/7 to assist you with your booking",
      contactSupport: "Contact Support →",
      bookingSummary: "Booking Summary",
      service: "Service",
      vehicle: "Vehicle",
      finalPriceNote: "Final price will be confirmed by our sales team",
      pickUpLocation: "Pick Up Location",
      locationSelected: "Location Selected",
      estimatedPrice: "Estimated Price",
      estimatedTotalPrice: "Estimated Total",
      priceNoteText: "This is an estimated price. Final price may vary based on traffic conditions, wait time, and other factors.",
    },
    customPlan: {
      title: "Customize Your Trip",
      subtitle: "Plan your perfect multi-day journey with flexible stops and schedules",
      tripDetails: "Trip Details",
      numberOfPassengers: "Number of Passengers",
      startDate: "Start Date",
      numberOfDays: "Number of Days",
      vehicleType: "Vehicle Type",
      selectVehicle: "Select vehicle",
      planActivities: "Plan Your Daily Activities",
      addTrip: "Add Trip",
      noTrips: "No trips added yet",
      clickToAdd: "Click + to add your first trip",
      location: "Location",
      selectLocation: "Select location",
      time: "Time",
      continueConfirm: "Continue to Confirmation",
      day: "Day",
      enterNumber: "Enter number",
      enterDays: "Enter number of days",
      preSelected: "Pre-selected",
      upTo: "Up to",
      noVehicles: "No vehicles available for",
      maxCapacity: "passengers. Maximum capacity is 30.",
      dayMustHaveTrip: "must have at least one trip",
      locationRequired: "Location is required",
      timeRequired: "Time is required",
    },
    confirmation: {
      title: "Confirm Your Booking",
      subtitle: "Review your trip details and complete your information",
      travellerDetails: "Traveller's Details",
      fullName: "Full Name",
      email: "Email Address",
      phone: "Phone Number",
      bookingDetails: "Booking Details",
      tripDetails: "Trip Details",
      serviceType: "Service Type",
      pickupLocation: "Pickup Location",
      dropoffLocation: "Drop-off Location",
      pickupDateTime: "Pickup Date & Time",
      flightNumber: "Flight Number",
      vehicle: "Vehicle",
      backToEdit: "Back to Edit",
      submitRequest: "Submit Request",
      emailPlaceholder: "your.email@example.com",
      phonePlaceholder: "123456789",
      namePlaceholder: "Enter your full name",
      tripDate: "Trip Date",
      numberOfPassengers: "Number of Passengers",
      vehicleType: "Vehicle Type",
      totalPrice: "Total Price",
      emailAddress: "Email Address",
      mobileNumber: "Mobile Number",
      pickUpTime: "Pick Up Time",
      specialInstructions: "Special Instructions (Optional)",
      specialInstructionsPlaceholder: "Any special requests or notes for your trip...",
      confirmationEmailSentTo: "A confirmation email will be sent to:",
      teamReviewMessage: "Our team will review your request and contact you shortly to confirm the final details and pricing.",
      errors: {
        fullNameRequired: "Full name is required",
        emailRequired: "Email address is required",
        emailInvalid: "Please enter a valid email address",
        phoneRequired: "Phone number is required",
        phoneInvalid: "Please enter a valid phone number",
      },
    },
    success: {
      congratulations: "Congratulations!",
      successMessage: "Your transportation request has been successfully submitted.",
      quotationMessage: "Our Sales Agent will contact you shortly with travel quotation to",
      thanksMessage: "Thanks for choosing us. We look forward to serving you!",
      backToHome: "Back to Home",
      needHelp: "Need immediate assistance? Contact us at",
    },
    locations: {
      airportPickup: "Airport Pick Up",
      airportDropoff: "Airport Drop Off",
      kingHusseinPickup: "King Hussein Border Pick Up",
      kingHusseinDropoff: "King Hussein Border Drop Off",
      sheikhHusseinPickup: "Sheikh Hussein Border Pick Up",
      sheikhHusseinDropoff: "Sheikh Hussein Border Drop Off",
      ammanTour: "Amman Tour",
      petra: "Petra",
      ajloun: "Ajloun",
      jerash: "Jerash",
      madaba: "Madaba",
      deadSea: "Dead Sea",
      wadiRum: "Wadi Rum",
    },
    common: {
      back: "Back",
      continue: "Continue",
      submit: "Submit",
      cancel: "Cancel",
      confirm: "Confirm",
      save: "Save",
      edit: "Edit",
      delete: "Delete",
      search: "Search",
      loading: "Loading...",
      error: "Error",
      success: "Success",
      required: "required",
      optional: "optional",
      select: "Select",
      passengers: "passengers",
      days: "days",
      clientInformation: "Client Information",
      confirmBooking: "Confirm Booking",
      locationDetails: "Location Details",
      dropOffLocation: "Drop Off Location",
    },
    prices: {
      title: "Pricing & Policies",
      subtitle: "Transparent pricing and flexible policies for your convenience",
      pickupDropoffTitle: "Airport/Border Transfer Pricing",
      pickupDropoffDesc: "Pickup and drop-off prices will be confirmed by our sales representative through an offer email.",
      customProgramsTitle: "Customized Programs",
      customProgramsDesc: "Customized program prices will be emailed to your email address for confirmation.",
      cancellationTitle: "Free Cancellation",
      cancellationDesc: "Free cancellation at least 24 hours before service start time.",
      rescheduleTitle: "Rescheduling Policy",
      rescheduleDesc: "Rescheduling is allowed at least 24 hours before service start time.",
      rescheduleChargeTitle: "Late Reschedule Fee",
      rescheduleChargeDesc: "Reschedule requests made less than 24 hours before service start time will incur an additional 10% of the service amount.",
      noteTitle: "Important Note",
      noteDesc: "All prices are subject to confirmation and may vary based on your specific requirements.",
      ctaTitle: "Have Questions About Our Pricing?",
      ctaSubtitle: "Our team is here to help you understand our pricing structure and find the best solution for your needs.",
      ctaButton: "Contact Us",
    },
    footer: {
      home: "Home",
      rights: "All rights reserved © 2023",
    },
  },
  
  ar: {
    header: {
      aboutUs: "من نحن",
      ourFleet: "أسطولنا",
      prices: "الأسعار",
    },
    hero: {
      slide1Title: "اكتشف البتراء",
      slide1Subtitle: "اختبر عجائب الدنيا القديمة",
      slide2Title: "استكشف جرش",
      slide2Subtitle: "رحلة عبر التاريخ الروماني",
      slide3Title: "نقل من والى المطار",
      slide3Subtitle: "دقة في المواعيد",
      slide4Title: "سائقون محترفون",
      slide4Subtitle: "خدمة مميزة وسائقين ذو خبرة ومهارة",
      bookNow: "احجز الآن",
    },
    services: {
      airportTitle: "نقل من والى المطار/الحدود",
      airportDesc: "نقل آمن وفي الوقت المحدد إلى المطارات والمعابر الحدودية.",
      customTitle: "صمم جدول الرحلة بنفسك",
      customDesc: "حلول نقل مصممة خصيصاً لاحتياجاتك.",
      learnMore: "اعرف المزيد",
      chooseService: "اختر خدمتك",
      selectService: "اختر الخدمة التي تناسب احتياجاتك",
    },
    contact: {
      title: "اتصل بنا",
      subtitle: "تواصل معنا لأي استفسارات",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "أدخل اسمك",
      emailLabel: "البريد الإلكتروني",
      emailPlaceholder: "your.email@example.com",
      phoneLabel: "رقم الهاتف",
      phonePlaceholder: "123456789",
      messageLabel: "الرسالة",
      messagePlaceholder: "أخبرنا كيف يمكننا مساعدتك...",
      sendMessage: "إرسال الرسالة",
      infoTitle: "معلومات الاتصال",
      phoneTitle: "الهاتف",
      emailTitle: "البريد الإلكتروني",
      addressTitle: "العنوان",
      address: "عمان، الأردن",
      successMessage: "شكراً! تم إرسال رسالتك بنجاح.",
    },
    fleet: {
      title: "أسطولنا",
      subtitle: "اختر من مجموعتنا من المركبات الحديثة والمريحة",
      passengers: "الركاب",
      luggage: "الأمتعة",
      features: "المميزات",
      bookVehicle: "احجز هذه المركبة",
      helpTitle: "تحتاج إلى مساعدة؟",
      helpDesc: "فريقنا هنا لمساعدتك في أي أسئلة أو مخاوف لديك.",
      contactTeam: "اتصل بفريقنا",
      sedan: {
        name: "سيدان",
        desc: "مثالية للمجموعات الصغيرة ومسافري الأعمال",
        capacity: "حتى 4 ركاب",
        features: ["تكييف هواء", "مقاعد مريحة", "سائق محترف"],
      },
      van: {
        name: "فان",
        desc: "مثالية للعائلات والمجموعات الصغيرة",
        capacity: "حتى 7 ركاب",
        features: ["داخلية واسعة", "تكييف هواء", "واي فاي", "مساحة كبيرة للأمتعة"],
      },
      miniBus: {
        name: "حافلة كبيرة",
        desc: "رائعة للمجموعات المتوسطة",
        capacity: "حتى 9 ركاب",
        features: ["مقاعد مريحة", "تكييف هواء", "واي فاي", "مساحة كبيرة للأمتعة"],
      },
      largeShuttle: {
        name: "ميني باس",
        desc: "مثالية للمجموعات الكبيرة والجولات",
        capacity: "حتى 19 ركاب",
        features: ["مقاعد مريحة", "تكييف هواء", "واي فاي", "سعة كبيرة للأمتعة"],
      },
      coaster: {
        name: "حافلة كبيرة جداً",
        desc: "مثالية للجولات الجماعية والفعاليات",
        capacity: "حتى 50 ركاب",
        features: ["راحة فاخرة", "تكييف هواء", "واي فاي", "خدمة احترافية"],
      },
    },
    about: {
      heroTitle: "عن شركتنا",
      heroSubtitle: "شريكك الموثوق لخدمات النقل المميزة في الأردن",
      introTitle: "التميز في النقل",
      introText: "نحن شركة متخصصة في ترتيب النقل للسياح مع أسطول من المركبات الجديدة تتراوح من السيدان والفانات والحافلات الصغيرة والحافلات الكبيرة. جميع سائقينا محترفون ولديهم خبرة واسعة في الأماكن السياحية. نقدم خططاً قابلة للتخصيص ونشتهر بالالتزام بالمواعيد وإدارة تجربة العملاء مع خدمات الاستقبال والترحيب في الحدود والمطارات.",
      yearsExperience: "سنوات من الخبرة",
      happyCustomers: "عملاء سعداء",
      professionalDrivers: "سائقون محترفون",
      vehiclesFleet: "أسطول المركبات",
      whyChooseTitle: "لماذا تختارنا",
      value1Title: "الالتزام بالمواعيد",
      value1Desc: "نفخر بالالتزام بالوقت في كل مرة. جدولك الزمني هو أولويتنا.",
      value2Title: "سائقون محترفون",
      value2Desc: "سائقون ذوو خبرة ومعرفة واسعة بالوجهات السياحية.",
      value3Title: "الاستقبال والترحيب",
      value3Desc: "خدمة شخصية مع المساعدة في المطارات والمعابر الحدودية.",
      value4Title: "حلول مخصصة",
      value4Desc: "برامج سفر مرنة مصممة خصيصاً لاحتياجاتك.",
      fleetTitle: "أسطولنا وسائقونا",
      fleetDesc: "يتكون أسطولنا من مركبات حديثة ومُصانة جيداً مجهزة بتكييف الهواء ومقاعد مريحة. من السيدان المثالي لمسافري الأعمال إلى الحافلات الكبيرة للجولات الجماعية، لدينا المركبة المناسبة لكل رحلة. يتم صيانة كل مركبة بانتظام لضمان سلامتك وراحتك طوال رحلتك.",
      driversTitle: "التميز المهني",
      driversDesc: "جميع سائقينا محترفون مختارون بعناية ولديهم خبرة واسعة في صناعة السياحة. يمتلكون معرفة عميقة بالمواقع التاريخية والوجهات السياحية في الأردن. بالإضافة إلى القيادة، يعملون كسفراء ثقافيين، مما يضمن لك تجربة غنية لا تُنسى.",
      ctaTitle: "هل أنت مستعد لبدء رحلتك؟",
      ctaDesc: "احجز النقل الخاص بك اليوم واختبر الفرق في الخدمة المهنية.",
      contactUs: "اتصل بنا",
    },
    vehicleBooking: {
      back: "رجوع",
      selected: "المحددة",
      chooseService: "اختر خدمتك",
      serviceDesc: "اختر نوع الخدمة التي تحتاجها لـ",
    },
    airportTransfer: {
      title: "حجز نقل المطار/الحدود",
      subtitle: "املأ تفاصيلك للحصول على تجربة نقل سلسة",
      passengerInfo: "معلومات الراكب",
      fullName: "الاسم الكامل",
      fullNamePlaceholder: "أدخل اسمك الكامل",
      numberOfPassengers: "عدد الركاب",
      selectPassengers: "اختر العدد",
      serviceDetails: "تفاصيل الخدمة",
      serviceType: "نوع الخدمة",
      selectService: "اختر الخدمة",
      pickupFrom: "الانطلاق من",
      dropoffTo: "الوصول إلى",
      airport: "المطار",
      kingHusseinBorder: "جسر الملك حسين",
      sheikhHusseinBorder: "معبر الشيخ حسين",
      anyLocation: "أي موقع في الأردن",
      pickupDate: "تاريخ الانطلاق",
      pickupTime: "وقت الانطلاق",
      flightNumber: "رقم الرحلة",
      flightNumberPlaceholder: "مثال: RJ123 (اختياري)",
      vehicleSelection: "اختيار المركبة",
      vehicleDesc: "اختر المركبة المفضلة لديك بناءً على حجم مجموعتك",
      selectVehicle: "اختر مركبة",
      passengers: "ركاب",
      luggage: "أمتعة",
      locationDetails: "تفاصيل الموقع",
      locationDesc: "حدد موقع الانطلاق/الوصول الدقيق على الخريطة أو ابحث عن عنوان",
      searchLocation: "ابحث عن موقع...",
      dropPin: "أو ضع دبوساً على الخريطة",
      continue: "متابعة إلى التأكيد",
      required: "مطلوب",
      validationEmail: "الرجاء إدخال بريدك الإلكتروني",
      validationPassengers: "الرجاء اختيار عدد الركاب",
      validationService: "الرجاء اختيار نوع الخدمة",
      validationPickup: "الرجاء اختيار موقع الانطلاق",
      validationDropoff: "الرجاء اختيار موقع الوصول",
      validationDate: "الرجاء اختيار تاريخ الانطلاق",
      validationTime: "الرجاء اختيار وقت الانطلاق",
      validationVehicle: "الرجاء اختيار مركبة",
      validationLocation: "الرجاء تحديد موقعك على الخريطة أو البحث عن عنوان",
      // New Booking Form keys
      backToHome: "العودة للصفحة الرئيسية",
      heroTitle: "حجز نقل المطار/الحدود",
      heroSubtitle: "املأ تفاصيلك للحصول على تجربة نقل سلسة",
      tripDetails: "تفاصيل الرحلة",
      tripDetailsDesc: "أدخل تفاصيل رحلتك",
      entryPointType: "نوع نقطة الدخول",
      queenAliaAirport: "مطار الملكة علياء الدولي",
      ammanCivilAirport: "مطار عمان المدني",
      kingHusseinBridge: "جسر الملك حسين/اللنبي",
      wadiArabaBorder: "حدود وادي عربة",
      sheikhHusseinBridge: "جسر الشيخ حسين",
      pickUp: "استقبال",
      dropOff: "توصيل",
      tripDate: "تاريخ الرحلة",
      vehicleType: "نوع المركبة",
      dropOffLocation: "موقع التسليم",
      selectVehicleType: "اختر نوع المركبة",
      maxPassengers: "الركاب الأقصى",
      datePlaceholder: "اختر تاريخاً",
      dateCannotBePast: "لا يمكن أن يكون التاريخ في الماضي",
      entryPointRequired: "نقطة الدخول مطلوبة",
      serviceTypeRequired: "نوع الخدمة مطلوب",
      passengersRequired: "عدد الركاب مطلوب",
      vehicleTypeRequired: "نوع المركبة مطلوب",
      tripDateRequired: "تاريخ الرحلة مطلوب",
      dropOffRequired: "موقع التسليم مطلوب",
      vehicleCapacityError: "المركبة المختارة لا تستطيع تحمل عدد الركاب المحدد",
      priceEstimate: "تقدير السعر",
      distance: "المسافة",
      basePrice: "السعر الأساسي",
      variablePrice: "السعر المتغير",
      totalPrice: "السعر الإجمالي",
      calculating: "يتم الحساب...",
      searchAddress: "ابحث عن عنوان...",
      selectLocationOnMap: "اختر الموقع على الخريطة",
      showingVehicles: "عرض {count} من {total} أنواع المركبات لـ {passengers} راكب",
      pickUpLocationJordan: "موقع الانطلاق (الأردن)",
      dropOffLocationJordan: "موقع التسليم (الأردن)",
      routeMap: "خريطة المسار",
      clickOnMap: "انقر على الخريطة لوضع دبوس أو استخدم البحث أعلاه (الأردن فقط)",
      continueBooking: "متابعة الحجز",
      estimatedTotal: "الإجمالي المقدر",
      minimumPriceApplied: "تم تطبيق السعر الأدنى",
      maximumPriceApplied: "تم تطبيق السعر الأقصى",
      effectiveRate: "السعر الفعلي",
      calculated: "محسوب",
      priceNote: "سيتم تأكيد السعر النهائي من قبل فريقنا",
      needHelp: "تحتاج إلى مساعدة؟",
      ourTeamAvailable: "فريقنا متاح على مدار الساعة طوال أيام الأسبوع لمساعدتك في حجزك",
      contactSupport: "اتصل بالدعم ←",
      bookingSummary: "ملخص الحجز",
      service: "الخدمة",
      vehicle: "المركبة",
      finalPriceNote: "سيتم تأكيد السعر النهائي من قبل فريق المبيعات لدينا",
      pickUpLocation: "موقع الانطلاق",
      locationSelected: "تم اختيار الموقع",
      estimatedPrice: "السعر المقدر",
      estimatedTotalPrice: "الإجمالي المقدر",
      priceNoteText: "هذا سعر تقديري. قد يختلف السعر النهائي بناءً على ظروف المرور ووقت الانتظار وعوامل أخرى.",
    },
    customPlan: {
      title: "صمم رحلتك بنفسك",
      subtitle: "خطط لرحلتك المثالية متعددة الأيام مع محطات ومواعيد مرنة",
      tripDetails: "تفاصيل الرحلة",
      numberOfPassengers: "عدد الركاب",
      startDate: "تاريخ البدء",
      numberOfDays: "عدد الأيام",
      vehicleType: "نوع المركبة",
      selectVehicle: "اختر مركبة",
      planActivities: "خطط لأنشطتك اليومية",
      addTrip: "إضافة رحلة",
      noTrips: "لم تتم إضافة رحلات بعد",
      clickToAdd: "انقر على + لإضافة رحلتك الأولى",
      location: "الموقع",
      selectLocation: "اختر موقع",
      time: "الوقت",
      continueConfirm: "متابعة إلى التأكيد",
      day: "اليوم",
      enterNumber: "أدخل العدد",
      enterDays: "أدخل عدد الأيام",
      preSelected: "محدد مسبقاً",
      upTo: "حتى",
      noVehicles: "لا توجد مركبات متاحة لـ",
      maxCapacity: "ركاب. السعة القصوى 30.",
      dayMustHaveTrip: "يجب أن يحتوي على رحلة واحدة على الأقل",
      locationRequired: "الموقع مطلوب",
      timeRequired: "الوقت مطلوب",
    },
    confirmation: {
      title: "أكد حجزك",
      subtitle: "راجع تفاصيل رحلتك وأكمل معلوماتك",
      travellerDetails: "تفاصيل المسافر",
      fullName: "الاسم الكامل",
      email: "البريد الإلكتروني",
      phone: "رقم الهاتف",
      bookingDetails: "تفاصيل الحجز",
      tripDetails: "تفاصيل الرحلة",
      serviceType: "نوع الخدمة",
      pickupLocation: "موقع الانطلاق",
      dropoffLocation: "موقع الوصول",
      pickupDateTime: "تاريخ ووقت الانطلاق",
      flightNumber: "رقم الرحلة",
      vehicle: "المركبة",
      backToEdit: "العودة للتعديل",
      submitRequest: "إرسال الطلب",
      emailPlaceholder: "your.email@example.com",
      phonePlaceholder: "123456789",
      namePlaceholder: "أدخل اسمك الكامل",
      tripDate: "تاريخ الرحلة",
      numberOfPassengers: "عدد الركاب",
      vehicleType: "نوع المركبة",
      totalPrice: "السعر الإجمالي",
      emailAddress: "البريد الإلكتروني",
      mobileNumber: "رقم الجوال",
      pickUpTime: "وقت الانطلاق",
      specialInstructions: "تعليمات خاصة (اختياري)",
      specialInstructionsPlaceholder: "أي طلبات خاصة أو ملاحظات لرحلتك...",
      confirmationEmailSentTo: "سيتم إرسال بريد التأكيد إلى:",
      teamReviewMessage: "سيقوم فريقنا بمراجعة طلبك والاتصال بك قريباً لتأكيد التفاصيل النهائية والأسعار.",
      errors: {
        fullNameRequired: "الاسم الكامل مطلوب",
        emailRequired: "البريد الإلكتروني مطلوب",
        emailInvalid: "الرجاء إدخال بريد إلكتروني صحيح",
        phoneRequired: "رقم الهاتف مطلوب",
        phoneInvalid: "الرجاء إدخال رقم هاتف صحيح",
      },
    },
    success: {
      congratulations: "تهانينا!",
      successMessage: "تم إرسال طلب النقل الخاص بك بنجاح.",
      quotationMessage: "سيتواصل معك وكيل المبيعات قريباً مع عرض أسعار السفر إلى",
      thanksMessage: "شكراً لاختيارك لنا. نتطلع لخدمتك!",
      backToHome: "العودة للصفحة الرئيسية",
      needHelp: "هل تحتاج إلى مساعدة فورية؟ اتصل بنا على",
    },
    locations: {
      airportPickup: "استقبال من المطار",
      airportDropoff: "توصيل إلى المطار",
      kingHusseinPickup: "استقبال من جسر الملك حسين",
      kingHusseinDropoff: "توصيل إلى جسر الملك حسين",
      sheikhHusseinPickup: "استقبال من معبر الشيخ حسين",
      sheikhHusseinDropoff: "توصيل إلى معبر الشيخ حسين",
      ammanTour: "جولة عمان",
      petra: "البتراء",
      ajloun: "عجلون",
      jerash: "جرش",
      madaba: "مادبا",
      deadSea: "البحر الميت",
      wadiRum: "وادي رم",
    },
    common: {
      back: "رجوع",
      continue: "متابعة",
      submit: "إرسال",
      cancel: "إلغاء",
      confirm: "تأكيد",
      save: "حفظ",
      edit: "تعديل",
      delete: "حذف",
      search: "بحث",
      loading: "جاري التحميل...",
      error: "خطأ",
      success: "نجح",
      required: "مطلوب",
      optional: "اختياري",
      select: "اختر",
      passengers: "ركاب",
      days: "أيام",
      clientInformation: "معلومات العميل",
      confirmBooking: "تأكيد الحجز",
      locationDetails: "تفاصيل الموقع",
      dropOffLocation: "موقع التسليم",
    },
    prices: {
      title: "الأسعار والسياسات",
      subtitle: "أسعار شفافة وسياسات مرنة لراحتك",
      pickupDropoffTitle: "أسعار نقل المطار/الحدود",
      pickupDropoffDesc: "سيتم تأكيد أسعار الاستقبال والتوصيل من قبل ممثل المبيعات لدينا عبر البريد الإلكتروني.",
      customProgramsTitle: "البرامج المخصصة",
      customProgramsDesc: "سيتم إرسال أسعار البرامج المخصصة إلى بريدك الإلكتروني للتأكيد.",
      cancellationTitle: "إلغاء مجاني",
      cancellationDesc: "إلغاء مجاني قبل 24 ساعة على الأقل من وقت بدء الخدمة.",
      rescheduleTitle: "سياسة إعادة الجدولة",
      rescheduleDesc: "يُسمح بإعادة الجدولة قبل 24 ساعة على الأقل من وقت بدء الخدمة.",
      rescheduleChargeTitle: "رسوم إعادة الجدولة المتأخرة",
      rescheduleChargeDesc: "طلبات إعادة الجدولة قبل أقل من 24 ساعة من وقت بدء الخدمة سيترتب عليها رسوم إضافية بنسبة 10٪ من قيمة الخدمة.",
      noteTitle: "ملاحظة مهمة",
      noteDesc: "جميع الأسعار تخضع للتأكيد وقد تختلف بناءً على متطلباتك المحددة.",
      ctaTitle: "هل لديك أسئلة حول أسعارنا؟",
      ctaSubtitle: "فريقنا هنا لمساعدتك في فهم هيكل الأسعار لدينا وإيجاد أفضل حل يناسب احتياجاتك.",
      ctaButton: "اتصل بنا",
    },
    footer: {
      home: "الرئيسية",
      rights: "جميع الحقوق محفوظة © 2023",
    },
  },
  
  de: {
    header: {
      aboutUs: "Über uns",
      ourFleet: "Unsere Flotte",
      prices: "Preise",
    },
    hero: {
      slide1Title: "Entdecken Sie Petra",
      slide1Subtitle: "Erleben Sie das antike Weltwunder",
      slide2Title: "Erkunden Sie Jerash",
      slide2Subtitle: "Reise durch die römische Geschichte",
      slide3Title: "Flughafentransfers",
      slide3Subtitle: "Zuverlässiger und komfortabler Transport",
      slide4Title: "Professionelle Fahrer",
      slide4Subtitle: "Erfahrener und höflicher Service",
      bookNow: "Jetzt buchen",
    },
    services: {
      airportTitle: "Flughafen-/Grenztransfer",
      airportDesc: "Sichere und pünktliche Transfers zu Flughäfen und Grenzübergängen.",
      customTitle: "Individueller Plan",
      customDesc: "Maßgeschneiderte Transportlösungen für Ihre speziellen Bedürfnisse.",
      learnMore: "Mehr erfahren",
      chooseService: "Wählen Sie Ihren Service",
      selectService: "Wählen Sie den Service, der am besten zu Ihnen passt",
    },
    contact: {
      title: "Kontaktieren Sie uns",
      subtitle: "Kontaktieren Sie uns für alle Anfragen",
      nameLabel: "Vollständiger Name",
      namePlaceholder: "Geben Sie Ihren Namen ein",
      emailLabel: "E-Mail-Adresse",
      emailPlaceholder: "ihre.email@beispiel.de",
      phoneLabel: "Telefonnummer",
      phonePlaceholder: "123456789",
      messageLabel: "Nachricht",
      messagePlaceholder: "Sagen Sie uns, wie wir Ihnen helfen können...",
      sendMessage: "Nachricht senden",
      infoTitle: "Kontaktinformationen",
      phoneTitle: "Telefon",
      emailTitle: "E-Mail",
      addressTitle: "Adresse",
      address: "Amman, Jordanien",
      successMessage: "Vielen Dank! Ihre Nachricht wurde erfolgreich gesendet.",
    },
    fleet: {
      title: "Unsere Flotte",
      subtitle: "Wählen Sie aus unserer Auswahl an modernen, komfortablen Fahrzeugen",
      passengers: "Passagiere",
      luggage: "Gepäck",
      features: "Eigenschaften",
      bookVehicle: "Dieses Fahrzeug buchen",
      helpTitle: "Brauchen Sie Hilfe?",
      helpDesc: "Unser Team ist hier, um Ihnen bei Fragen und Bedenken zu helfen.",
      contactTeam: "Kontaktieren Sie unser Team",
      sedan: {
        name: "Limousine",
        desc: "Perfekt für kleine Gruppen und Geschäftsreisende",
        capacity: "Bis zu 4 Passagieren",
        features: ["Klimaanlage", "Bequeme Sitze", "Professioneller Fahrer"],
      },
      van: {
        name: "Van",
        desc: "Ideal für Familien und kleine Gruppen",
        capacity: "Bis zu 7 Passagieren",
        features: ["Geräumiger Innenraum", "Klimaanlage", "WiFi", "Viel Gepäckraum"],
      },
      miniBus: {
        name: "Großer Van",
        desc: "Großartig für mittelgroße Gruppen",
        capacity: "Bis zu 9 Passagieren",
        features: ["Bequeme Bestuhlung", "Klimaanlage", "WiFi", "Viel Gepäckraum"],
      },
      largeShuttle: {
        name: "Kleinbus",
        desc: "Perfekt für große Gruppen und Touren",
        capacity: "Bis zu 19 Passagieren",
        features: ["Bequeme Bestuhlung", "Klimaanlage", "WiFi", "Großer Gepäckraum"],
      },
      coaster: {
        name: "Großer Shuttle",
        desc: "Ideal für Gruppentouren und Veranstaltungen",
        capacity: "Bis zu 50 Passagieren",
        features: ["Premium-Komfort", "Klimaanlage", "WiFi", "Professioneller Service"],
      },
    },
    about: {
      heroTitle: "Über unser Unternehmen",
      heroSubtitle: "Ihr vertrauenswürdiger Partner für Premium-Transportdienstleistungen in Jordanien",
      introTitle: "Exzellenz im Transport",
      introText: "Wir sind ein spezialisiertes Unternehmen für die Organisation von Transporten für Touristen mit einer Flotte neuer Fahrzeuge, von Limousinen über Vans bis hin zu Kleinbussen und großen Shuttles. Alle unsere Fahrer sind Profis mit umfangreicher Erfahrung in touristischen Orten. Wir bieten anpassbare Pläne und sind bekannt für Pünktlichkeit und Kundenservice-Management mit Meet-and-Greet-Services an Grenzen und Flughäfen.",
      yearsExperience: "Jahre Erfahrung",
      happyCustomers: "Zufriedene Kunden",
      professionalDrivers: "Professionelle Fahrer",
      vehiclesFleet: "Fahrzeugflotte",
      whyChooseTitle: "Warum uns wählen",
      value1Title: "Pünktlichkeit",
      value1Desc: "Wir sind stolz darauf, jedes Mal pünktlich zu sein. Ihr Zeitplan ist unsere Priorität.",
      value2Title: "Professionelle Fahrer",
      value2Desc: "Erfahrene Fahrer mit umfassenden Kenntnissen touristischer Ziele.",
      value3Title: "Meet & Greet",
      value3Desc: "Persönlicher Service mit Unterstützung an Flughäfen und Grenzübergängen.",
      value4Title: "Individuelle Lösungen",
      value4Desc: "Flexible Reisepläne, die auf Ihre spezifischen Reisebedürfnisse zugeschnitten sind.",
      fleetTitle: "Unsere Flotte & Fahrer",
      fleetDesc: "Unsere Flotte besteht aus modernen, gut gewarteten Fahrzeugen, die mit Klimaanlage und bequemen Sitzen ausgestattet sind. Von Limousinen, die perfekt für Geschäftsreisende sind, bis hin zu großen Shuttles für Gruppentouren haben wir das richtige Fahrzeug für jede Reise. Jedes Fahrzeug wird regelmäßig gewartet, um Ihre Sicherheit und Ihren Komfort während Ihrer gesamten Reise zu gewährleisten.",
      driversTitle: "Professionelle Exzellenz",
      driversDesc: "Alle unsere Fahrer sind sorgfältig ausgewählte Profis mit umfangreicher Erfahrung in der Tourismusbranche. Sie verfügen über fundierte Kenntnisse der historischen Stätten und touristischen Ziele Jordaniens. Über das Fahren hinaus fungieren sie als Kulturbotschafter und sorgen dafür, dass Sie ein bereicherndes und unvergessliches Erlebnis haben.",
      ctaTitle: "Bereit, Ihre Reise zu beginnen?",
      ctaDesc: "Buchen Sie heute Ihren Transport und erleben Sie den Unterschied professionellen Services.",
      contactUs: "Kontaktieren Sie uns",
    },
    vehicleBooking: {
      back: "Zurück",
      selected: "Ausgewählt",
      chooseService: "Wählen Sie Ihren Service",
      serviceDesc: "Wählen Sie die Art des Services, den Sie für Ihr",
    },
    airportTransfer: {
      title: "Flughafen-/Grenztransfer-Buchung",
      subtitle: "Füllen Sie Ihre Daten für ein nahtloses Transfererlebnis aus",
      passengerInfo: "Passagierinformationen",
      fullName: "Vollständiger Name",
      fullNamePlaceholder: "Geben Sie Ihren vollständigen Namen ein",
      numberOfPassengers: "Anzahl der Passagiere",
      selectPassengers: "Anzahl auswählen",
      serviceDetails: "Service-Details",
      serviceType: "Service-Typ",
      selectService: "Service auswählen",
      pickupFrom: "Abholung von",
      dropoffTo: "Abgabe nach",
      airport: "Flughafen",
      kingHusseinBorder: "King-Hussein-Grenze",
      sheikhHusseinBorder: "Sheikh-Hussein-Grenze",
      anyLocation: "Beliebiger Ort in Jordanien",
      pickupDate: "Abholdatum",
      pickupTime: "Abholzeit",
      flightNumber: "Flugnummer",
      flightNumberPlaceholder: "z.B. RJ123 (optional)",
      vehicleSelection: "Fahrzeugauswahl",
      vehicleDesc: "Wählen Sie Ihr bevorzugtes Fahrzeug basierend auf Ihrer Gruppengröße",
      selectVehicle: "Fahrzeug auswählen",
      passengers: "Passagiere",
      luggage: "Gepäck",
      locationDetails: "Standortdetails",
      locationDesc: "Markieren Sie Ihren genauen Abhol-/Abgabeort auf der Karte oder suchen Sie nach einer Adresse",
      searchLocation: "Nach einem Standort suchen...",
      dropPin: "Oder setzen Sie einen Pin auf der Karte",
      continue: "Weiter zur Bestätigung",
      required: "erforderlich",
      validationEmail: "Bitte geben Sie Ihre E-Mail ein",
      validationPassengers: "Bitte wählen Sie die Anzahl der Passagiere",
      validationService: "Bitte wählen Sie den Service-Typ",
      validationPickup: "Bitte wählen Sie den Abholort",
      validationDropoff: "Bitte wählen Sie den Abgabeort",
      validationDate: "Bitte wählen Sie das Abholdatum",
      validationTime: "Bitte wählen Sie die Abholzeit",
      validationVehicle: "Bitte wählen Sie ein Fahrzeug",
      validationLocation: "Bitte markieren Sie Ihren Standort auf der Karte oder suchen Sie nach einer Adresse",
      // New Booking Form keys
      backToHome: "Zurück zur Startseite",
      heroTitle: "Flughafen-/Grenztransfer-Buchung",
      heroSubtitle: "Füllen Sie Ihre Daten für ein nahtloses Transfererlebnis aus",
      tripDetails: "Reisedetails",
      tripDetailsDesc: "Geben Sie die Details Ihrer Reise ein",
      entryPointType: "Art des Einstiegs",
      queenAliaAirport: "Queen Alia Flughafen",
      ammanCivilAirport: "Amman Civil Flughafen",
      kingHusseinBridge: "King Hussein Brücke",
      wadiArabaBorder: "Wadi Araba Grenze",
      sheikhHusseinBridge: "Sheikh Hussein Brücke",
      pickUp: "Abholung",
      dropOff: "Abgabe",
      tripDate: "Reisedatum",
      vehicleType: "Fahrzeugtyp",
      dropOffLocation: "Abgabeort",
      selectVehicleType: "Fahrzeugtyp auswählen",
      maxPassengers: "Maximale Passagiere",
      datePlaceholder: "Datum auswählen",
      dateCannotBePast: "Das Datum kann nicht in der Vergangenheit liegen",
      entryPointRequired: "Einstiegspunkt ist erforderlich",
      serviceTypeRequired: "Service-Typ ist erforderlich",
      passengersRequired: "Anzahl der Passagiere ist erforderlich",
      vehicleTypeRequired: "Fahrzeugtyp ist erforderlich",
      tripDateRequired: "Reisedatum ist erforderlich",
      dropOffRequired: "Abgabeort ist erforderlich",
      vehicleCapacityError: "Das ausgewählte Fahrzeug kann die Anzahl der Passagiere nicht aufnehmen",
      priceEstimate: "Preisschätzung",
      distance: "Entfernung",
      basePrice: "Grundpreis",
      variablePrice: "Variable Kosten",
      totalPrice: "Gesamtpreis",
      calculating: "Berechne...",
      searchAddress: "Nach einer Adresse suchen...",
      selectLocationOnMap: "Standort auf der Karte auswählen",
      showingVehicles: "Zeige {count} von {total} Fahrzeugtypen für {passengers} Passagier",
      pickUpLocationJordan: "Abholort (Jordanien)",
      dropOffLocationJordan: "Abgabeort (Jordanien)",
      routeMap: "Routenkarte",
      clickOnMap: "Klicken Sie auf die Karte, um eine Markierung zu setzen, oder verwenden Sie die Suche oben (nur Jordanien)",
      continueBooking: "Buchung fortsetzen",
      estimatedTotal: "Geschätzte Gesamtsumme",
      minimumPriceApplied: "Mindestpreis angewendet",
      maximumPriceApplied: "Höchstpreis angewendet",
      effectiveRate: "Effektiver Tarif",
      calculated: "Berechnet",
      priceNote: "Der endgültige Preis wird von unserem Team bestätigt",
      needHelp: "Brauchen Sie Hilfe?",
      ourTeamAvailable: "Unser Team steht Ihnen rund um die Uhr zur Verfügung, um Sie bei Ihrer Buchung zu unterstützen",
      contactSupport: "Support kontaktieren →",
      bookingSummary: "Buchungsübersicht",
      service: "Service",
      vehicle: "Fahrzeug",
      finalPriceNote: "Der endgültige Preis wird von unserem Vertriebsteam bestätigt",
      pickUpLocation: "Abholort",
      locationSelected: "Standort ausgewählt",
      estimatedPrice: "Geschätzter Preis",
      estimatedTotalPrice: "Geschätzte Gesamtsumme",
      priceNoteText: "Dies ist ein geschätzter Preis. Der endgültige Preis kann je nach Verkehrsbedingungen, Wartezeit und anderen Faktoren variieren.",
    },
    customPlan: {
      title: "Passen Sie Ihre Reise an",
      subtitle: "Planen Sie Ihre perfekte mehrtägige Reise mit flexiblen Stopps und Zeitplänen",
      tripDetails: "Reisedetails",
      numberOfPassengers: "Anzahl der Passagiere",
      startDate: "Startdatum",
      numberOfDays: "Anzahl der Tage",
      vehicleType: "Fahrzeugtyp",
      selectVehicle: "Fahrzeug auswählen",
      planActivities: "Planen Sie Ihre täglichen Aktivitäten",
      addTrip: "Ausflug hinzufügen",
      noTrips: "Noch keine Ausflüge hinzugefügt",
      clickToAdd: "Klicken Sie auf +, um Ihren ersten Ausflug hinzuzufügen",
      location: "Standort",
      selectLocation: "Standort auswählen",
      time: "Zeit",
      continueConfirm: "Weiter zur Bestätigung",
      day: "Tag",
      enterNumber: "Anzahl eingeben",
      enterDays: "Anzahl der Tage eingeben",
      preSelected: "Vorausgewählt",
      upTo: "Bis zu",
      noVehicles: "Keine Fahrzeuge verfügbar für",
      maxCapacity: "Passagiere. Maximale Kapazität ist 30.",
      dayMustHaveTrip: "muss mindestens einen Ausflug haben",
      locationRequired: "Standort ist erforderlich",
      timeRequired: "Zeit ist erforderlich",
    },
    confirmation: {
      title: "Bestätigen Sie Ihre Buchung",
      subtitle: "Überprüfen Sie Ihre Reisedetails und vervollständigen Sie Ihre Informationen",
      travellerDetails: "Reisedaten",
      fullName: "Vollständiger Name",
      email: "E-Mail-Adresse",
      phone: "Telefonnummer",
      bookingDetails: "Buchungsdetails",
      tripDetails: "Reisedetails",
      serviceType: "Service-Typ",
      pickupLocation: "Abholort",
      dropoffLocation: "Abgabeort",
      pickupDateTime: "Abholdatum & -zeit",
      flightNumber: "Flugnummer",
      vehicle: "Fahrzeug",
      backToEdit: "Zurück zum Bearbeiten",
      submitRequest: "Anfrage senden",
      emailPlaceholder: "ihre.email@beispiel.de",
      phonePlaceholder: "123456789",
      namePlaceholder: "Geben Sie Ihren vollständigen Namen ein",
      tripDate: "Reisedatum",
      numberOfPassengers: "Anzahl der Passagiere",
      vehicleType: "Fahrzeugtyp",
      totalPrice: "Gesamtpreis",
      emailAddress: "E-Mail-Adresse",
      mobileNumber: "Handynummer",
      pickUpTime: "Abholzeit",
      specialInstructions: "Sonderwünsche (Optional)",
      specialInstructionsPlaceholder: "Besondere Wünsche oder Anmerkungen zu Ihrer Reise...",
      confirmationEmailSentTo: "Eine Bestätigungs-E-Mail wird gesendet an:",
      teamReviewMessage: "Unser Team wird Ihre Anfrage prüfen und Sie in Kürze kontaktieren, um die endgültigen Details und Preise zu bestätigen.",
      errors: {
        fullNameRequired: "Vollständiger Name ist erforderlich",
        emailRequired: "E-Mail-Adresse ist erforderlich",
        emailInvalid: "Bitte geben Sie eine gültige E-Mail-Adresse ein",
        phoneRequired: "Telefonnummer ist erforderlich",
        phoneInvalid: "Bitte geben Sie eine gültige Telefonnummer ein",
      },
    },
    success: {
      congratulations: "Herzlichen Glückwunsch!",
      successMessage: "Ihre Transportanfrage wurde erfolgreich übermittelt.",
      quotationMessage: "Unser Vertriebsmitarbeiter wird Sie in Kürze mit einem Reiseangebot kontaktieren an",
      thanksMessage: "Vielen Dank, dass Sie sich für uns entschieden haben. Wir freuen uns darauf, Sie zu bedienen!",
      backToHome: "Zurück zur Startseite",
      needHelp: "Benötigen Sie sofortige Hilfe? Kontaktieren Sie uns unter",
    },
    locations: {
      airportPickup: "Flughafen-Abholung",
      airportDropoff: "Flughafen-Abgabe",
      kingHusseinPickup: "King-Hussein-Grenze Abholung",
      kingHusseinDropoff: "King-Hussein-Grenze Abgabe",
      sheikhHusseinPickup: "Sheikh-Hussein-Grenze Abholung",
      sheikhHusseinDropoff: "Sheikh-Hussein-Grenze Abgabe",
      ammanTour: "Amman-Tour",
      petra: "Petra",
      ajloun: "Ajloun",
      jerash: "Jerash",
      madaba: "Madaba",
      deadSea: "Totes Meer",
      wadiRum: "Wadi Rum",
    },
    common: {
      back: "Zurück",
      continue: "Weiter",
      submit: "Absenden",
      cancel: "Abbrechen",
      confirm: "Bestätigen",
      save: "Speichern",
      edit: "Bearbeiten",
      delete: "Löschen",
      search: "Suchen",
      loading: "Lädt...",
      error: "Fehler",
      success: "Erfolg",
      required: "erforderlich",
      optional: "optional",
      select: "Auswählen",
      passengers: "Passagiere",
      days: "Tage",
      clientInformation: "Kundeninformationen",
      confirmBooking: "Buchung bestätigen",
      locationDetails: "Standortdetails",
      dropOffLocation: "Abgabeort",
    },
    prices: {
      title: "Preise & Richtlinien",
      subtitle: "Transparente Preise und flexible Richtlinien für Ihre Bequemlichkeit",
      pickupDropoffTitle: "Flughafen-/Grenztransfer-Preise",
      pickupDropoffDesc: "Die Abhol- und Abgabepreise werden von unserem Vertriebsmitarbeiter per E-Mail bestätigt.",
      customProgramsTitle: "Maßgeschneiderte Programme",
      customProgramsDesc: "Die Preise für maßgeschneiderte Programme werden Ihnen zur Bestätigung per E-Mail zugesandt.",
      cancellationTitle: "Kostenlose Stornierung",
      cancellationDesc: "Kostenlose Stornierung mindestens 24 Stunden vor Servicebeginn.",
      rescheduleTitle: "Umbuchungsrichtlinie",
      rescheduleDesc: "Umbuchungen sind mindestens 24 Stunden vor Servicebeginn möglich.",
      rescheduleChargeTitle: "Gebühr für späte Umbuchung",
      rescheduleChargeDesc: "Umbuchungsanfragen weniger als 24 Stunden vor Servicebeginn werden mit zusätzlichen 10% des Servicebetrags berechnet.",
      noteTitle: "Wichtiger Hinweis",
      noteDesc: "Alle Preise unterliegen der Bestätigung und können je nach Ihren spezifischen Anforderungen variieren.",
      ctaTitle: "Haben Sie Fragen zu unseren Preisen?",
      ctaSubtitle: "Unser Team hilft Ihnen gerne, unsere Preisstruktur zu verstehen und die beste Lösung für Ihre Bedürfnisse zu finden.",
      ctaButton: "Kontaktieren Sie uns",
    },
    footer: {
      home: "Startseite",
      rights: "Alle Rechte vorbehalten © 2023",
    },
  },
  
  it: {
    header: {
      aboutUs: "Chi siamo",
      ourFleet: "La nostra flotta",
      prices: "Prezzi",
    },
    hero: {
      slide1Title: "Scopri Petra",
      slide1Subtitle: "Vivi l'antica meraviglia del mondo",
      slide2Title: "Esplora Jerash",
      slide2Subtitle: "Viaggio attraverso la storia romana",
      slide3Title: "Transfer aeroportuali",
      slide3Subtitle: "Trasporto affidabile e confortevole",
      slide4Title: "Autisti professionali",
      slide4Subtitle: "Servizio esperto e cortese",
      bookNow: "Prenota ora",
    },
    services: {
      airportTitle: "Transfer aeroportuale/di confine",
      airportDesc: "Transfer sicuri e puntuali verso aeroporti e valichi di frontiera.",
      customTitle: "Piano personalizzato",
      customDesc: "Soluzioni di trasporto su misura per le tue esigenze specifiche.",
      learnMore: "Scopri di più",
      chooseService: "Scegli il tuo servizio",
      selectService: "Seleziona il servizio più adatto alle tue esigenze",
    },
    contact: {
      title: "Contattaci",
      subtitle: "Mettiti in contatto con noi per qualsiasi richiesta",
      nameLabel: "Nome completo",
      namePlaceholder: "Inserisci il tuo nome",
      emailLabel: "Indirizzo email",
      emailPlaceholder: "tua.email@esempio.it",
      phoneLabel: "Numero di telefono",
      phonePlaceholder: "123456789",
      messageLabel: "Messaggio",
      messagePlaceholder: "Dicci come possiamo aiutarti...",
      sendMessage: "Invia messaggio",
      infoTitle: "Informazioni di contatto",
      phoneTitle: "Telefono",
      emailTitle: "Email",
      addressTitle: "Indirizzo",
      address: "Amman, Giordania",
      successMessage: "Grazie! Il tuo messaggio è stato inviato con successo.",
    },
    fleet: {
      title: "La nostra flotta",
      subtitle: "Scegli tra la nostra gamma di veicoli moderni e confortevoli",
      passengers: "Passeggeri",
      luggage: "Bagagli",
      features: "Caratteristiche",
      bookVehicle: "Prenota questo veicolo",
      helpTitle: "Hai bisogno di aiuto?",
      helpDesc: "Il nostro team è qui per aiutarti con qualsiasi domanda o preoccupazione.",
      contactTeam: "Contatta il nostro team",
      sedan: {
        name: "Berlina",
        desc: "Perfetta per piccoli gruppi e viaggiatori d'affari",
        capacity: "Fino a 4 passeggeri",
        features: ["Aria condizionata", "Sedili confortevoli", "Autista professionista"],
      },
      van: {
        name: "Van",
        desc: "Ideale per famiglie e piccoli gruppi",
        capacity: "Fino a 7 passeggeri",
        features: ["Interno spazioso", "Aria condizionata", "WiFi", "Ampio spazio bagagli"],
      },
      miniBus: {
        name: "Furgone Grande",
        desc: "Ottimo per gruppi di medie dimensioni",
        capacity: "Fino a 9 passeggeri",
        features: ["Sedili comodi", "Aria condizionata", "WiFi", "Ampio spazio bagagli"],
      },
      largeShuttle: {
        name: "Minibus",
        desc: "Perfetto per grandi gruppi e tour",
        capacity: "Fino a 19 passeggeri",
        features: ["Sedili comodi", "Aria condizionata", "WiFi", "Grande capacità bagagli"],
      },
      coaster: {
        name: "Shuttle Grande",
        desc: "Ideale per tour di gruppo ed eventi",
        capacity: "Fino a 50 passeggeri",
        features: ["Comfort premium", "Aria condizionata", "WiFi", "Servizio professionale"],
      },
    },
    about: {
      heroTitle: "La nostra azienda",
      heroSubtitle: "Il tuo partner di fiducia per servizi di trasporto premium in Giordania",
      introTitle: "Eccellenza nel trasporto",
      introText: "Siamo un'azienda specializzata nell'organizzazione di trasporti per turisti con una flotta di veicoli nuovi che vanno dalle berline ai van, minibus e shuttle grandi. Tutti i nostri autisti sono professionisti con vasta esperienza nei luoghi turistici. Offriamo piani personalizzabili e siamo conosciuti per la puntualità e la gestione dell'esperienza del cliente con servizi di accoglienza presso confini e aeroporti.",
      yearsExperience: "Anni di esperienza",
      happyCustomers: "Clienti soddisfatti",
      professionalDrivers: "Autisti professionisti",
      vehiclesFleet: "Flotta di veicoli",
      whyChooseTitle: "Perché sceglierci",
      value1Title: "Puntualità",
      value1Desc: "Siamo orgogliosi di essere puntuali, sempre. Il tuo programma è la nostra priorità.",
      value2Title: "Autisti professionisti",
      value2Desc: "Autisti esperti con vasta conoscenza delle destinazioni turistiche.",
      value3Title: "Accoglienza",
      value3Desc: "Servizio personalizzato con assistenza negli aeroporti e ai valichi di frontiera.",
      value4Title: "Soluzioni personalizzate",
      value4Desc: "Itinerari flessibili su misura per le tue esigenze di viaggio specifiche.",
      fleetTitle: "La nostra flotta e i nostri autisti",
      fleetDesc: "La nostra flotta è composta da veicoli moderni e ben tenuti, dotati di aria condizionata e sedili confortevoli. Dalle berline perfette per i viaggiatori d'affari agli shuttle grandi per tour di gruppo, abbiamo il veicolo giusto per ogni viaggio. Ogni veicolo viene regolarmente manutenuto per garantire la tua sicurezza e comfort durante tutto il viaggio.",
      driversTitle: "Eccellenza professionale",
      driversDesc: "Tutti i nostri autisti sono professionisti selezionati con cura con vasta esperienza nel settore turistico. Possiedono una conoscenza approfondita dei siti storici e delle destinazioni turistiche della Giordania. Oltre alla guida, fungono da ambasciatori culturali, assicurando che tu abbia un'esperienza arricchente e memorabile.",
      ctaTitle: "Pronto per iniziare il tuo viaggio?",
      ctaDesc: "Prenota oggi il tuo trasporto e sperimenta la differenza del servizio professionale.",
      contactUs: "Contattaci",
    },
    vehicleBooking: {
      back: "Indietro",
      selected: "Selezionato",
      chooseService: "Scegli il tuo servizio",
      serviceDesc: "Seleziona il tipo di servizio di cui hai bisogno per il tuo",
    },
    airportTransfer: {
      title: "Prenotazione transfer aeroportuale/di confine",
      subtitle: "Compila i tuoi dati per un'esperienza di trasferimento senza problemi",
      passengerInfo: "Informazioni passeggero",
      fullName: "Nome completo",
      fullNamePlaceholder: "Inserisci il tuo nome completo",
      numberOfPassengers: "Numero di passeggeri",
      selectPassengers: "Seleziona numero",
      serviceDetails: "Dettagli del servizio",
      serviceType: "Tipo di servizio",
      selectService: "Seleziona servizio",
      pickupFrom: "Ritiro da",
      dropoffTo: "Consegna a",
      airport: "Aeroporto",
      kingHusseinBorder: "Confine King Hussein",
      sheikhHusseinBorder: "Confine Sheikh Hussein",
      anyLocation: "Qualsiasi località in Giordania",
      pickupDate: "Data di ritiro",
      pickupTime: "Orario di ritiro",
      flightNumber: "Numero volo",
      flightNumberPlaceholder: "es. RJ123 (opzionale)",
      vehicleSelection: "Selezione veicolo",
      vehicleDesc: "Scegli il tuo veicolo preferito in base alle dimensioni del gruppo",
      selectVehicle: "Seleziona un veicolo",
      passengers: "passeggeri",
      luggage: "bagagli",
      locationDetails: "Dettagli posizione",
      locationDesc: "Segna la tua esatta posizione di ritiro/consegna sulla mappa o cerca un indirizzo",
      searchLocation: "Cerca una posizione...",
      dropPin: "Oppure lascia un segnaposto sulla mappa",
      continue: "Continua alla conferma",
      required: "obbligatorio",
      validationEmail: "Inserisci la tua email",
      validationPassengers: "Seleziona il numero di passeggeri",
      validationService: "Seleziona il tipo di servizio",
      validationPickup: "Seleziona la posizione di ritiro",
      validationDropoff: "Seleziona la posizione di consegna",
      validationDate: "Seleziona la data di ritiro",
      validationTime: "Seleziona l'orario di ritiro",
      validationVehicle: "Seleziona un veicolo",
      validationLocation: "Segna la tua posizione sulla mappa o cerca un indirizzo",
      // New Booking Form keys
      backToHome: "Torna alla home",
      heroTitle: "Prenotazione transfer aeroportuale/di confine",
      heroSubtitle: "Compila i tuoi dati per un'esperienza di trasferimento senza problemi",
      tripDetails: "Dettagli del viaggio",
      tripDetailsDesc: "Inserisci i dettagli del tuo viaggio",
      entryPointType: "Tipo di punto di ingresso",
      queenAliaAirport: "Aeroporto Queen Alia",
      ammanCivilAirport: "Aeroporto Civile di Amman",
      kingHusseinBridge: "Ponte King Hussein",
      wadiArabaBorder: "Confine di Wadi Araba",
      sheikhHusseinBridge: "Ponte Sheikh Hussein",
      pickUp: "Ritiro",
      dropOff: "Consegna",
      tripDate: "Data del viaggio",
      vehicleType: "Tipo di veicolo",
      dropOffLocation: "Posizione di consegna",
      selectVehicleType: "Seleziona tipo di veicolo",
      maxPassengers: "Passeggeri massimi",
      datePlaceholder: "Seleziona una data",
      dateCannotBePast: "La data non può essere nel passato",
      entryPointRequired: "Punto di ingresso obbligatorio",
      serviceTypeRequired: "Tipo di servizio obbligatorio",
      passengersRequired: "Numero di passeggeri obbligatorio",
      vehicleTypeRequired: "Tipo di veicolo obbligatorio",
      tripDateRequired: "Data del viaggio obbligatoria",
      dropOffRequired: "Posizione di consegna obbligatoria",
      vehicleCapacityError: "Il veicolo selezionato non può ospitare il numero di passeggeri",
      priceEstimate: "Stima del prezzo",
      distance: "Distanza",
      basePrice: "Prezzo base",
      variablePrice: "Prezzo variabile",
      totalPrice: "Prezzo totale",
      calculating: "Calcolo in corso...",
      searchAddress: "Cerca un indirizzo...",
      selectLocationOnMap: "Seleziona la posizione sulla mappa",
      showingVehicles: "Mostrando {count} di {total} tipi di veicoli per {passengers} passeggero",
      pickUpLocationJordan: "Luogo di ritiro (Giordania)",
      dropOffLocationJordan: "Luogo di consegna (Giordania)",
      routeMap: "Mappa del percorso",
      clickOnMap: "Clicca sulla mappa per posizionare un segnaposto o usa la ricerca sopra (solo Giordania)",
      continueBooking: "Continua prenotazione",
      estimatedTotal: "Totale stimato",
      minimumPriceApplied: "Prezzo minimo applicato",
      maximumPriceApplied: "Prezzo massimo applicato",
      effectiveRate: "Tariffa effettiva",
      calculated: "Calcolato",
      priceNote: "Il prezzo finale sarà confermato dal nostro team",
      needHelp: "Hai bisogno di aiuto?",
      ourTeamAvailable: "Il nostro team è disponibile 24/7 per assisterti con la tua prenotazione",
      contactSupport: "Contatta il supporto →",
      bookingSummary: "Riepilogo prenotazione",
      service: "Servizio",
      vehicle: "Veicolo",
      finalPriceNote: "Il prezzo finale sarà confermato dal nostro team di vendita",
      pickUpLocation: "Luogo di ritiro",
      locationSelected: "Posizione selezionata",
      estimatedPrice: "Prezzo stimato",
      estimatedTotalPrice: "Totale stimato",
      priceNoteText: "Questo è un prezzo stimato. Il prezzo finale può variare in base alle condizioni del traffico, al tempo di attesa e ad altri fattori.",
    },
    customPlan: {
      title: "Personalizza il tuo viaggio",
      subtitle: "Pianifica il tuo viaggio perfetto di più giorni con soste e orari flessibili",
      tripDetails: "Dettagli del viaggio",
      numberOfPassengers: "Numero di passeggeri",
      startDate: "Data di inizio",
      numberOfDays: "Numero di giorni",
      vehicleType: "Tipo di veicolo",
      selectVehicle: "Seleziona veicolo",
      planActivities: "Pianifica le tue attività quotidiane",
      addTrip: "Aggiungi escursione",
      noTrips: "Nessuna escursione aggiunta ancora",
      clickToAdd: "Clicca su + per aggiungere la tua prima escursione",
      location: "Posizione",
      selectLocation: "Seleziona posizione",
      time: "Orario",
      continueConfirm: "Continua alla conferma",
      day: "Giorno",
      enterNumber: "Inserisci numero",
      enterDays: "Inserisci numero di giorni",
      preSelected: "Preselezionato",
      upTo: "Fino a",
      noVehicles: "Nessun veicolo disponibile per",
      maxCapacity: "passeggeri. Capacità massima è 30.",
      dayMustHaveTrip: "deve avere almeno un'escursione",
      locationRequired: "La posizione è obbligatoria",
      timeRequired: "L'orario è obbligatorio",
    },
    confirmation: {
      title: "Conferma la tua prenotazione",
      subtitle: "Rivedi i dettagli del tuo viaggio e completa le tue informazioni",
      travellerDetails: "Dettagli del viaggiatore",
      fullName: "Nome completo",
      email: "Indirizzo email",
      phone: "Numero di telefono",
      bookingDetails: "Dettagli prenotazione",
      tripDetails: "Dettagli del viaggio",
      serviceType: "Tipo di servizio",
      pickupLocation: "Posizione di ritiro",
      dropoffLocation: "Posizione di consegna",
      pickupDateTime: "Data e ora di ritiro",
      flightNumber: "Numero volo",
      vehicle: "Veicolo",
      backToEdit: "Torna per modificare",
      submitRequest: "Invia richiesta",
      emailPlaceholder: "tua.email@esempio.it",
      phonePlaceholder: "123456789",
      namePlaceholder: "Inserisci il tuo nome completo",
      tripDate: "Data del viaggio",
      numberOfPassengers: "Numero di passeggeri",
      vehicleType: "Tipo di veicolo",
      totalPrice: "Prezzo totale",
      emailAddress: "Indirizzo email",
      mobileNumber: "Numero di cellulare",
      pickUpTime: "Orario di ritiro",
      specialInstructions: "Istruzioni speciali (Opzionale)",
      specialInstructionsPlaceholder: "Eventuali richieste speciali o note per il tuo viaggio...",
      confirmationEmailSentTo: "Un'email di conferma sarà inviata a:",
      teamReviewMessage: "Il nostro team esaminerà la tua richiesta e ti contatterà a breve per confermare i dettagli finali e il prezzo.",
      errors: {
        fullNameRequired: "Il nome completo è obbligatorio",
        emailRequired: "L'indirizzo email è obbligatorio",
        emailInvalid: "Inserisci un indirizzo email valido",
        phoneRequired: "Il numero di telefono è obbligatorio",
        phoneInvalid: "Inserisci un numero di telefono valido",
      },
    },
    success: {
      congratulations: "Congratulazioni!",
      successMessage: "La tua richiesta di trasporto è stata inviata con successo.",
      quotationMessage: "Il nostro agente di vendita ti contatterà a breve con un preventivo di viaggio a",
      thanksMessage: "Grazie per averci scelto. Non vediamo l'ora di servirti!",
      backToHome: "Torna alla home",
      needHelp: "Hai bisogno di assistenza immediata? Contattaci al",
    },
    locations: {
      airportPickup: "Ritiro aeroporto",
      airportDropoff: "Consegna aeroporto",
      kingHusseinPickup: "Ritiro confine King Hussein",
      kingHusseinDropoff: "Consegna confine King Hussein",
      sheikhHusseinPickup: "Ritiro confine Sheikh Hussein",
      sheikhHusseinDropoff: "Consegna confine Sheikh Hussein",
      ammanTour: "Tour di Amman",
      petra: "Petra",
      ajloun: "Ajloun",
      jerash: "Jerash",
      madaba: "Madaba",
      deadSea: "Mar Morto",
      wadiRum: "Wadi Rum",
    },
    common: {
      back: "Indietro",
      continue: "Continua",
      submit: "Invia",
      cancel: "Annulla",
      confirm: "Conferma",
      save: "Salva",
      edit: "Modifica",
      delete: "Elimina",
      search: "Cerca",
      loading: "Caricamento...",
      error: "Errore",
      success: "Successo",
      required: "obbligatorio",
      optional: "opzionale",
      select: "Seleziona",
      passengers: "passeggeri",
      days: "giorni",
    },
    prices: {
      title: "Prezzi e Politiche",
      subtitle: "Prezzi trasparenti e politiche flessibili per la vostra comodità",
      pickupDropoffTitle: "Prezzi Trasferimento Aeroporto/Confine",
      pickupDropoffDesc: "I prezzi di ritiro e consegna saranno confermati dal nostro rappresentante di vendita tramite e-mail di offerta.",
      customProgramsTitle: "Programmi Personalizzati",
      customProgramsDesc: "I prezzi dei programmi personalizzati saranno inviati al vostro indirizzo e-mail per conferma.",
      cancellationTitle: "Cancellazione Gratuita",
      cancellationDesc: "Cancellazione gratuita almeno 24 ore prima dell'inizio del servizio.",
      rescheduleTitle: "Politica di Riprogrammazione",
      rescheduleDesc: "La riprogrammazione è consentita almeno 24 ore prima dell'inizio del servizio.",
      rescheduleChargeTitle: "Tariffa per Riprogrammazione Tardiva",
      rescheduleChargeDesc: "Le richieste di riprogrammazione effettuate meno di 24 ore prima dell'inizio del servizio comporteranno un costo aggiuntivo del 10% dell'importo del servizio.",
      noteTitle: "Nota Importante",
      noteDesc: "Tutti i prezzi sono soggetti a conferma e possono variare in base alle vostre esigenze specifiche.",
      ctaTitle: "Avete domande sui nostri prezzi?",
      ctaSubtitle: "Il nostro team è qui per aiutarvi a comprendere la nostra struttura dei prezzi e trovare la soluzione migliore per le vostre esigenze.",
      ctaButton: "Contattaci",
    },
    footer: {
      home: "Home",
      rights: "Tutti i diritti riservati © 2023",
    },
  },
};