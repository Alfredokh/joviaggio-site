import { useState, useEffect } from "react";
import { db } from "../firebase/config";
import { collection, getDocs } from "firebase/firestore";
import { fetchVehicleTypes, fetchCarDetails, fetchGoogleMapsApiKey } from "../firebase/services";

export function FirebaseTest() {
  const [status, setStatus] = useState<string>("Checking connection...");
  const [vehicleTypes, setVehicleTypes] = useState<string[]>([]);
  const [rawData, setRawData] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [apiKey, setApiKey] = useState<string | null>(null);

  useEffect(() => {
    testFirebaseConnection();
  }, []);

  const testFirebaseConnection = async () => {
    try {
      setStatus("🔍 Testing Firestore connection...");
      console.log("Starting Firestore test...");

      // Test 1: Check if db is initialized
      if (!db) {
        throw new Error("Firestore not initialized");
      }
      setStatus("✅ Firestore initialized");

      // Test 2: Try CarDetails collection
      setStatus("🔍 Testing CarDetails collection...");
      const carDetailsRef = collection(db, 'CarDetails');
      const carSnapshot = await getDocs(carDetailsRef);
      
      console.log("Snapshot size:", carSnapshot.size);
      console.log("Snapshot empty:", carSnapshot.empty);
      
      if (!carSnapshot.empty) {
        const data: any = {};
        carSnapshot.forEach((doc) => {
          data[doc.id] = doc.data();
          console.log(`Document ${doc.id}:`, doc.data());
        });
        setRawData(data);
        setStatus(`✅ CarDetails found! ${carSnapshot.size} document(s)`);
      } else {
        setStatus("⚠️ No documents in CarDetails collection");
        
        // Try alternative collection names
        const altCollections = ['carDetails', 'car_details', 'vehicles', 'Vehicles'];
        for (const collName of altCollections) {
          try {
            const altRef = collection(db, collName);
            const altSnapshot = await getDocs(altRef);
            if (!altSnapshot.empty) {
              setStatus(`✅ Found data at alternative collection: ${collName}`);
              const data: any = {};
              altSnapshot.forEach((doc) => {
                data[doc.id] = doc.data();
              });
              setRawData(data);
              console.log(`Data found at ${collName}:`, data);
              break;
            }
          } catch (e) {
            console.log(`No collection named ${collName}`);
          }
        }
      }

      // Test 3: Use the service function
      setStatus("🔍 Testing fetchVehicleTypes service...");
      const types = await fetchVehicleTypes();
      setVehicleTypes(types);
      
      if (types.length > 0) {
        setStatus(`✅ Success! Found ${types.length} vehicle type(s)`);
      } else {
        setStatus("⚠️ No vehicle types returned from service");
      }

      // Test 4: Test Google Maps API key
      setStatus("🔍 Testing Google Maps API key...");
      const apiKeyResult = await fetchGoogleMapsApiKey();
      setApiKey(apiKeyResult);
      
      if (apiKeyResult) {
        setStatus(`✅ Complete! API key loaded successfully`);
      } else {
        setStatus("⚠️ Warning: No Google Maps API key found in Firebase");
      }

    } catch (err: any) {
      console.error("Firestore test error:", err);
      setError(err.message);
      setStatus(`❌ Error: ${err.message}`);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-white rounded-lg shadow-2xl p-6 max-w-md border-2 border-gray-300 z-50">
      <div className="mb-4">
        <h3 className="font-bold text-gray-900 mb-2">🔥 Firebase Connection Test</h3>
        <p className="text-sm text-gray-600">{status}</p>
      </div>

      {error && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded">
          <p className="text-sm text-red-600 font-medium">Error:</p>
          <p className="text-xs text-red-500 mt-1">{error}</p>
        </div>
      )}

      {vehicleTypes.length > 0 && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Vehicle Types Found:</p>
          <ul className="list-disc list-inside text-sm text-gray-600">
            {vehicleTypes.map((type) => (
              <li key={type}>{type}</li>
            ))}
          </ul>
        </div>
      )}

      {rawData && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Raw Data Preview:</p>
          <pre className="text-xs bg-gray-50 p-2 rounded overflow-auto max-h-40">
            {JSON.stringify(rawData, null, 2)}
          </pre>
        </div>
      )}

      {apiKey && (
        <div className="mb-4">
          <p className="text-sm font-medium text-gray-700 mb-2">Google Maps API Key:</p>
          <p className="text-xs text-gray-600">{apiKey}</p>
        </div>
      )}

      <button
        onClick={testFirebaseConnection}
        className="w-full bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 text-sm"
      >
        Retry Test
      </button>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <p className="text-xs text-gray-500 mb-2">Open browser console (F12) for detailed logs</p>
        <p className="text-xs text-gray-400 mb-2">
          Project: {db?.app?.options?.projectId || 'Not found'}
        </p>
        <div className="mt-2 p-2 bg-blue-50 rounded">
          <p className="text-xs text-blue-700 mb-1">
            ⚠️ If you see permission errors, update Firestore Rules:
          </p>
          <pre className="text-xs text-blue-600 bg-white p-1 rounded">
{`rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read: true;
    }
  }
}`}
          </pre>
        </div>
      </div>
    </div>
  );
}