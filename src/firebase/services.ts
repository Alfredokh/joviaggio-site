import { db, app } from "./config";
import { collection, getDocs, query, where, addDoc, Timestamp, doc, getDoc } from "firebase/firestore";

export interface CarDetails {
  MaxPrice: number;
  MilePrice: number;
  MinPrice: number;
  VehicleType: string;
  multiplier: number;
  sort: number;
}

export interface APIConfig {
  key?: string;
  Pass?: string; // Gmail password for email sending
}

export interface FXRates {
  EUR: number;
  USD: number;
}

export interface Destination {
  'city-en': string;
  'city-ar': string;
}

// Cache for API key to avoid multiple fetches
let cachedApiKey: string | null = null;

// Cache for FX rates
let cachedFXRates: FXRates | null = null;

// Cache for destinations
let cachedDestinations: Destination[] | null = null;

export async function fetchVehicleTypes(): Promise<string[]> {
  try {
    // console.log("🔍 Attempting to fetch vehicle types from Firestore...");
    const carDetailsRef = collection(db, 'CarDetails');
    // console.log("📍 Collection reference created for: CarDetails");
    
    const snapshot = await getDocs(carDetailsRef);
    // console.log("📊 Snapshot received, doc count:", snapshot.size);
    
    if (!snapshot.empty) {
      // Create array of objects with VehicleType and sort field
      const vehicleData: Array<{ type: string; sort: number }> = [];
      
      snapshot.forEach((doc) => {
        const data = doc.data() as CarDetails;
        // console.log(`🚗 Document ${doc.id}:`, data);
        
        if (data.VehicleType) {
          // Check if this vehicle type already exists in the array
          const exists = vehicleData.find(v => v.type === data.VehicleType);
          if (!exists) {
            vehicleData.push({
              type: data.VehicleType,
              sort: data.sort || 999 // Default to 999 if sort field is missing
            });
          }
        }
      });
      
      // Sort by the sort field in ascending order
      vehicleData.sort((a, b) => a.sort - b.sort);
      
      // Extract just the vehicle type names
      const vehicleTypes = vehicleData.map(v => v.type);
      
      // console.log("✅ Vehicle types sorted by sort field:", vehicleTypes);
      // console.log("Sort values:", vehicleData.map(v => `${v.type}: ${v.sort}`));
      
      return vehicleTypes;
    } else {
      console.warn("⚠️ No documents found in CarDetails collection");
    }
    
    return [];
  } catch (error) {
    console.error("❌ Error fetching vehicle types:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
    }
    return [];
  }
}

export async function fetchCarDetails(): Promise<Record<string, CarDetails>> {
  try {
    const carDetailsRef = collection(db, 'CarDetails');
    const snapshot = await getDocs(carDetailsRef);
    
    const result: Record<string, CarDetails> = {};
    
    snapshot.forEach((doc) => {
      result[doc.id] = doc.data() as CarDetails;
    });
    
    return result;
  } catch (error) {
    console.error("Error fetching car details:", error);
    return {};
  }
}

export async function getCarDetailsByVehicleType(vehicleType: string): Promise<CarDetails | null> {
  try {
    const carDetailsRef = collection(db, 'CarDetails');
    const q = query(carDetailsRef, where('VehicleType', '==', vehicleType));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      // Return the first matching document
      return snapshot.docs[0].data() as CarDetails;
    }
    
    return null;
  } catch (error) {
    console.error("Error fetching car details by vehicle type:", error);
    return null;
  }
}

/**
 * Fetch Google Maps API key from Firebase
 * Uses caching to avoid multiple fetches
 */
export async function fetchGoogleMapsApiKey(): Promise<string | null> {
  // Return cached key if available
  if (cachedApiKey) {
    // console.log("🔑 Using cached Google Maps API key");
    return cachedApiKey;
  }

  try {
    // console.log("🔍 Fetching Google Maps API key from Firestore...");
    const apiRef = collection(db, 'API');
    
    // Try to get specific document named "API" first
    try {
      // console.log("🔍 Attempting to fetch document with ID 'API'...");
      const apiDocRef = doc(db, 'API', 'API');
      const apiDocSnap = await getDoc(apiDocRef);
      
      if (apiDocSnap.exists()) {
        const apiData = apiDocSnap.data() as APIConfig;
        // console.log("📄 Found document 'API' in API collection");
        
        if (apiData.key) {
          cachedApiKey = apiData.key;
          // console.log("✅ Google Maps API key fetched successfully from document 'API'");
          return apiData.key;
        } else {
          console.warn("⚠️ Document 'API' exists but has no 'key' field");
        }
      } else {
        // console.log("ℹ️ No document with ID 'API' found, trying all documents...");
      }
    } catch (docError) {
      // console.log("ℹ️ Could not fetch specific document 'API', trying all documents...", docError);
    }
    
    // Fallback: Get all documents and look for one with a key field
    // console.log("🔍 Fetching all documents from API collection...");
    const snapshot = await getDocs(apiRef);
    // console.log(`📊 Found ${snapshot.size} document(s) in API collection`);
    
    if (!snapshot.empty) {
      // Log all documents for debugging
      snapshot.docs.forEach((document, index) => {
        // console.log(`📄 Document ${index + 1} - ID: ${document.id}, Fields:`, Object.keys(document.data()));
      });
      
      // Look for a document with a 'key' field
      for (const document of snapshot.docs) {
        const apiData = document.data() as APIConfig;
        
        if (apiData.key) {
          cachedApiKey = apiData.key;
          // console.log(`✅ Google Maps API key found in document '${document.id}'`);
          return apiData.key;
        }
      }
      
      console.warn("⚠️ Found documents in API collection but none have a 'key' field");
    } else {
      console.warn("⚠️ API collection is empty");
    }
    
    console.warn("⚠️ No API key found in Firebase - Google Maps features will be disabled");
    
    // Fallback to Firebase API Key if available
    if (app.options.apiKey) {
      // console.log("⚠️ Falling back to Firebase project API Key for Google Maps");
      return app.options.apiKey;
    }

    console.info("ℹ️ To enable Google Maps:");
    console.info("   1. Go to Firebase Console → Firestore Database");
    console.info("   2. Navigate to 'API' collection");
    console.info("   3. Create or update a document with a 'key' field containing your Google Maps API key");
    console.info("   4. Suggested document ID: 'API' or 'GoogleMapsKey'");
    console.info("ℹ️ See FIX_GOOGLE_MAPS_NOW.md for detailed instructions");
    return null;
  } catch (error) {
    console.error("❌ Error fetching Google Maps API key:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
    }
    
    // Fallback to Firebase API Key on error
    if (app.options.apiKey) {
      // console.log("⚠️ Error occurred, falling back to Firebase project API Key for Google Maps");
      return app.options.apiKey;
    }

    return null;
  }
}

/**
 * Clear the cached API key (useful for testing or when key is updated)
 */
export function clearApiKeyCache(): void {
  cachedApiKey = null;
  // console.log("🗑️ API key cache cleared");
}

/**
 * Fetch FX rates from Firebase
 * Uses caching to avoid multiple fetches
 */
export async function fetchFXRates(): Promise<FXRates | null> {
  // Return cached FX rates if available
  if (cachedFXRates) {
    // console.log("🔑 Using cached FX rates");
    return cachedFXRates;
  }

  try {
    // console.log("🔍 Fetching FX rates from Firestore...");
    const fxRef = collection(db, 'FX');
    const snapshot = await getDocs(fxRef);
    
    if (!snapshot.empty) {
      // Get the first document (assuming there's only one FX rates config)
      const fxData = snapshot.docs[0].data() as FXRates;
      
      if (fxData.EUR && fxData.USD) {
        cachedFXRates = fxData;
        // console.log("✅ FX rates fetched successfully:", fxData);
        return fxData;
      }
    }
    
    console.warn("⚠️ No FX rates found in Firebase");
    return null;
  } catch (error) {
    console.error("❌ Error fetching FX rates:", error);
    return null;
  }
}

/**
 * Clear the cached FX rates (useful for testing or when rates are updated)
 */
export function clearFXRatesCache(): void {
  cachedFXRates = null;
  // console.log("🗑️ FX rates cache cleared");
}

/**
 * Fetch destinations from Firebase
 * Uses caching to avoid multiple fetches
 */
export async function fetchDestinations(): Promise<Destination[] | null> {
  // Return cached destinations if available
  if (cachedDestinations) {
    // console.log("🔑 Using cached destinations");
    return cachedDestinations;
  }

  try {
    // console.log("🔍 Fetching destinations from Firestore...");
    const destinationsRef = collection(db, 'Destinations');
    const snapshot = await getDocs(destinationsRef);
    
    if (!snapshot.empty) {
      // Map each document to a Destination object
      const destinationsData: Destination[] = snapshot.docs.map(doc => doc.data() as Destination);
      
      if (destinationsData.length > 0) {
        cachedDestinations = destinationsData;
        // console.log("✅ Destinations fetched successfully:", destinationsData);
        return destinationsData;
      }
    }
    
    console.warn("⚠️ No destinations found in Firebase");
    return null;
  } catch (error) {
    console.error("❌ Error fetching destinations:", error);
    return null;
  }
}

/**
 * Clear the cached destinations (useful for testing or when destinations are updated)
 */
export function clearDestinationsCache(): void {
  cachedDestinations = null;
  // console.log("🗑️ Destinations cache cleared");
}

/**
 * Fetch Gmail password from Firebase for email sending
 */
export async function fetchGmailPassword(): Promise<string | null> {
  try {
    debugger;
    // console.log("🔍 Checking for Gmail credentials in Firestore...");
    // The collection is API and the document ID is gmailPass
    const gmailPassRef = doc(db, 'API', 'gmailPass');
    const gmailPassSnap = await getDoc(gmailPassRef);
    
    if (gmailPassSnap.exists()) {
      const gmailData = gmailPassSnap.data() as APIConfig;
      
      // The field name is 'Pass'
      if (gmailData.Pass) {
        // console.log("✅ Gmail credentials found");
        console.log("Gmail password:", gmailData.Pass);
        return gmailData.Pass;
      }
    }
    
    // Fallback: Query collection if direct doc fetch fails or structure is different
    const apiRef = collection(db, 'API');
    const q = query(apiRef, where('__name__', '==', 'gmailPass'));
    const snapshot = await getDocs(q);
    
    if (!snapshot.empty) {
      const gmailData = snapshot.docs[0].data() as APIConfig;
      
      if (gmailData.Pass) {
        // console.log("✅ Gmail credentials found via query");
        return gmailData.Pass;
      }
    }
    
    // console.log("ℹ️ Gmail credentials not configured - using demo mode");
    return null;
  } catch (error) {
    // console.log("ℹ️ Gmail credentials not available - using demo mode");
    return null;
  }
}

/**
 * Customer details interface for Firebase
 */
export interface CustomerDetails {
  Name: string;
  "Phone Number": string;
  amount: number;
  date: Timestamp;
  email: string;
  instruction?: string; // Optional special instructions from customer
  service?: string; // "Airport/Border" or "Custom Plan"
  serviceType?: string; // "Pickup" or "Drop off" for airport/border, or trip description for custom plan
  location?: string; // "lat,lng" for airport/border, or "custom" for custom plan
  passengerNo?: number;
  vehicleType?: string;
  TripDate?: string;
  calculatedKM?: number;
}

/**
 * Save customer application details to Firebase
 */
export async function saveCustomerDetails(
  name: string,
  phone: string,
  email: string,
  amount: number,
  instruction?: string,
  service?: string,
  serviceType?: string,
  location?: string,
  passengerNo?: number,
  vehicleType?: string,
  tripDate?: string,
  calculatedKM?: number
): Promise<boolean> {
  try {
    // console.log("💾 Saving customer details to Firestore...");
    const customerDetailsRef = collection(db, 'customerDetails');
    
    const customerData: CustomerDetails = {
      Name: name,
      "Phone Number": phone,
      amount: amount,
      date: Timestamp.now(), // Current timestamp
      email: email,
    };
    
    // Add instruction if provided
    if (instruction && instruction.trim() !== '') {
      customerData.instruction = instruction;
    }
    
    // Add service information if provided
    if (service) {
      customerData.service = service;
    }
    
    if (serviceType) {
      customerData.serviceType = serviceType;
    }
    
    if (location) {
      customerData.location = location;
    }
    
    if (passengerNo !== undefined && passengerNo !== null) {
      customerData.passengerNo = passengerNo;
    }
    
    if (vehicleType) {
      customerData.vehicleType = vehicleType;
    }
    
    if (tripDate) {
      customerData.TripDate = tripDate;
    }
    
    if (calculatedKM !== undefined && calculatedKM !== null) {
      customerData.calculatedKM = calculatedKM;
    }
    
    const docRef = await addDoc(customerDetailsRef, customerData);
    // console.log("✅ Customer details saved successfully with ID:", docRef.id);
    return true;
  } catch (error) {
    console.error("❌ Error saving customer details:", error);
    if (error instanceof Error) {
      console.error("Error message:", error.message);
      console.error("Error stack:", error.stack);
    }
    return false;
  }
}