import { useState, useEffect } from 'react';
import { fetchGoogleMapsApiKey } from '../firebase/services';

// Global state to track loading status across components
let isLoading = false;
let isLoaded = false;
let loadError: string | null = null;
let listeners: (() => void)[] = [];

// Notify all listeners of state changes
const notifyListeners = () => {
  listeners.forEach(listener => listener());
};

const loadGoogleMapsScript = async () => {
  // If already loaded, do nothing
  if (isLoaded) return;
  
  // If already loading, wait for it
  if (isLoading) return;

  // Check if script is already in DOM (from another source or previous session)
  if (window.google && window.google.maps) {
    isLoaded = true;
    notifyListeners();
    return;
  }

  const existingScript = document.querySelector(`script[src*="maps.googleapis.com/maps/api/js"]`);
  if (existingScript) {
    // Script exists but maybe not fully loaded yet
    // We can't easily hook into its onload if we didn't create it, 
    // but we can poll for window.google
    isLoading = true;
    notifyListeners();
    
    const checkInterval = setInterval(() => {
      if (window.google && window.google.maps) {
        clearInterval(checkInterval);
        isLoading = false;
        isLoaded = true;
        notifyListeners();
      }
    }, 100);
    return;
  }

  try {
    isLoading = true;
    notifyListeners();

    const apiKey = await fetchGoogleMapsApiKey();
    
    if (!apiKey) {
      throw new Error("Could not retrieve Google Maps API key");
    }

    // Double check if loaded while we were waiting for API key
    if (window.google && window.google.maps) {
      isLoading = false;
      isLoaded = true;
      notifyListeners();
      return;
    }

    await new Promise<void>((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places,marker&loading=async&callback=initMap`;
      script.async = true;
      script.defer = true;
      script.id = 'google-maps-script';

      // Define global callback
      (window as any).initMap = () => {
        // console.log('Google Maps loaded via callback');
        resolve();
      };

      script.onerror = (e) => {
        reject(new Error('Failed to load Google Maps script'));
      };

      document.head.appendChild(script);
    });

    isLoaded = true;
    loadError = null;
  } catch (error) {
    console.error("Error loading Google Maps:", error);
    loadError = error instanceof Error ? error.message : "Unknown error loading Google Maps";
    isLoaded = false;
  } finally {
    isLoading = false;
    notifyListeners();
  }
};

export function useGoogleMaps() {
  const [loaded, setLoaded] = useState(isLoaded);
  const [error, setError] = useState(loadError);
  
  useEffect(() => {
    // Subscribe to changes
    const listener = () => {
      setLoaded(isLoaded);
      setError(loadError);
    };
    
    listeners.push(listener);
    
    // Trigger load if not started
    if (!isLoaded && !isLoading) {
      loadGoogleMapsScript();
    }
    
    // Initial sync in case it changed before subscription
    setLoaded(isLoaded);
    setError(loadError);

    return () => {
      listeners = listeners.filter(l => l !== listener);
    };
  }, []);

  return { isLoaded: loaded, error };
}
