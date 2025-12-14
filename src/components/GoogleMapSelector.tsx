import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useGoogleMaps } from "../hooks/useGoogleMaps";

interface GoogleMapSelectorProps {
  selectedLocation: { lat: number; lng: number; address: string } | null;
  onLocationSelect: (location: { lat: number; lng: number; address: string }) => void;
}

export function GoogleMapSelector({ selectedLocation, onLocationSelect }: GoogleMapSelectorProps) {
  const { t } = useLanguage();
  const { isLoaded, error: mapError } = useGoogleMaps();
  
  // Log whenever component receives new props
  // console.log('🎨 GoogleMapSelector rendered with selectedLocation:', selectedLocation);
  
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<google.maps.Map | null>(null);
  const markerRef = useRef<any>(null); // Use 'any' to support both old and new marker types
  const clickListenerRef = useRef<google.maps.MapsEventListener | null>(null);

  useEffect(() => {
    const initializeMap = () => {
      if (mapRef.current && !map && isLoaded) {
        try {
          // Jordan's geographical bounds
          const jordanBounds = {
            north: 33.3743,  // Northern border
            south: 29.1850,  // Southern border (Aqaba)
            east: 39.3012,   // Eastern border
            west: 34.9226,   // Western border
          };

          // Initialize map centered on Jordan
          const newMap = new google.maps.Map(mapRef.current, {
            center: { lat: 31.9539, lng: 35.9106 }, // Amman, Jordan
            zoom: 8,
            mapTypeControl: true,
            streetViewControl: false,
            fullscreenControl: true,
            zoomControl: true,
            mapId: 'jo-viaggio-map', // Required for AdvancedMarkerElement
            restriction: {
              latLngBounds: jordanBounds,
              strictBounds: true, // Prevent panning outside Jordan
            },
            minZoom: 7, // Prevent zooming out too far
          });

          setMap(newMap);
        } catch (error) {
          console.error("Error initializing map:", error);
        }
      }
    };

    if (isLoaded) {
      initializeMap();
    }
  }, [isLoaded, map]);

  // Add/update click listener when map or onLocationSelect changes
  useEffect(() => {
    if (!map) return;

    // Remove old listener if exists
    if (clickListenerRef.current) {
      google.maps.event.removeListener(clickListenerRef.current);
      clickListenerRef.current = null;
    }

    // Jordan's geographical bounds
    const jordanBounds = {
      north: 33.3743,
      south: 29.1850,
      east: 39.3012,
      west: 34.9226,
    };

    // Add new click listener with current onLocationSelect
    const listener = map.addListener("click", (e: google.maps.MapMouseEvent) => {
      if (e.latLng) {
        const lat = e.latLng.lat();
        const lng = e.latLng.lng();
        
        // console.log('🗺️ Map clicked at:', { lat, lng });
        
        // Verify the clicked location is within Jordan bounds
        if (lat >= jordanBounds.south && lat <= jordanBounds.north &&
            lng >= jordanBounds.west && lng <= jordanBounds.east) {
          
          // console.log('✅ Location is within Jordan bounds, geocoding...');
          
          // Reverse geocode to get address
          const geocoder = new google.maps.Geocoder();
          geocoder.geocode({ location: { lat, lng } }, (results, status) => {
            if (status === "OK" && results && results[0]) {
              // console.log('📍 Geocoding successful:', results[0].formatted_address);
              onLocationSelect({
                lat,
                lng,
                address: results[0].formatted_address,
              });
            } else {
              // console.log('⚠️ Geocoding failed, using coordinates');
              onLocationSelect({
                lat,
                lng,
                address: `Location (${lat.toFixed(4)}, ${lng.toFixed(4)})`,
              });
            }
          });
        } else {
          // console.log('❌ Location is outside Jordan bounds');
        }
      }
    });
    
    clickListenerRef.current = listener;
    // console.log('🎧 Map click listener attached');

    // Cleanup function
    return () => {
      if (clickListenerRef.current) {
        google.maps.event.removeListener(clickListenerRef.current);
        clickListenerRef.current = null;
        // console.log('🧹 Map click listener removed');
      }
    };
  }, [map, onLocationSelect]);

  // Update marker when location changes
  useEffect(() => {
    // console.log('🔄 GoogleMapSelector: selectedLocation prop changed:', selectedLocation);
    // console.log('🗺️ GoogleMapSelector: map state:', map ? 'ready' : 'not ready');
    
    if (map && selectedLocation) {
      // console.log('📍 Updating marker for location:', selectedLocation);
      
      // Remove existing marker
      if (markerRef.current) {
        // console.log('🗑️ Removing old marker');
        // Handle both old and new marker types
        if (markerRef.current.setMap) {
          markerRef.current.setMap(null); // Old Marker API
        } else if (markerRef.current.map) {
          markerRef.current.map = null; // New AdvancedMarkerElement API
        }
        markerRef.current = null;
      }

      try {
        // Check if AdvancedMarkerElement is available
        const hasAdvancedMarker = window.google?.maps?.marker?.AdvancedMarkerElement;
        
        if (hasAdvancedMarker) {
          // console.log('✅ Using AdvancedMarkerElement (new API)');
          
          // Create custom marker content using a pin icon
          const pinElement = document.createElement('div');
          // Use inline style object instead of HTML string for type safety if needed, 
          // but innerHTML is fine here. 
          // The issue reported "JSX element implicitly has type 'any'" is likely about something else
          // or a configuration issue, but let's check the SVG.
          pinElement.innerHTML = `
            <svg width="40" height="48" viewBox="0 0 24 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" 
                    fill="#FF6B35" 
                    stroke="#FFFFFF" 
                    stroke-width="1"/>
            </svg>
          `;
          pinElement.style.cursor = 'pointer';

          // Create new AdvancedMarkerElement
          const newMarker = new google.maps.marker.AdvancedMarkerElement({
            position: { lat: selectedLocation.lat, lng: selectedLocation.lng },
            map: map,
            title: selectedLocation.address,
            content: pinElement,
          });

          markerRef.current = newMarker;
          // console.log('✅ AdvancedMarkerElement created successfully');
        } else {
          // console.log('ℹ️ Using legacy Marker (old API - will be deprecated)');
          
          // Fallback to old Marker API
          const markerIcon = {
            path: "M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z",
            fillColor: "#FF6B35",
            fillOpacity: 1,
            strokeColor: "#FFFFFF",
            strokeWeight: 2,
            scale: 2,
            anchor: new google.maps.Point(12, 22),
          };

          const newMarker = new google.maps.Marker({
            position: { lat: selectedLocation.lat, lng: selectedLocation.lng },
            map: map,
            title: selectedLocation.address,
            icon: markerIcon,
            animation: google.maps.Animation.DROP,
          });

          markerRef.current = newMarker;
          // console.log('✅ Legacy Marker created successfully');
        }

        // Center map on marker and zoom in
        const targetLocation = { lat: selectedLocation.lat, lng: selectedLocation.lng };
        map.setZoom(14);
        map.setCenter(targetLocation);
        
        // console.log('🎯 Map centered and zoomed to location:', targetLocation, 'zoom: 14');
      } catch (error) {
        console.error("❌ Error creating marker:", error);
        console.error("Marker library available:", !!window.google?.maps?.marker);
      }
    } else {
      // if (!map) console.log('⏳ Map not ready yet');
      // if (!selectedLocation) console.log('⏳ No location selected yet');
    }
  }, [selectedLocation, map]);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-gray-900">{t.airportTransfer.routeMap}</h3>
        <p className="text-sm text-gray-600 mt-1">
          {t.airportTransfer.clickOnMap}
        </p>
      </div>
      {/* Loading State - Shown while hook is loading */}
      {!isLoaded && !mapError && (
        <div className="h-64 lg:h-80 w-full flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-orange-600 mx-auto mb-2"></div>
            <p className="text-sm text-gray-600">Loading map...</p>
          </div>
        </div>
      )}

      {/* Error State - Shown if hook returns error */}
      {mapError && (
        <div className="h-64 lg:h-80 w-full flex items-center justify-center bg-red-50 p-4">
          <div className="max-w-md text-center">
            <MapPin className="w-12 h-12 mx-auto mb-3 text-red-400" />
            <h4 className="text-red-900 mb-2">Google Maps Configuration Required</h4>
            <p className="text-sm text-red-700 mb-4">{mapError}</p>
            
            <div className="bg-white rounded-lg p-4 text-left border border-red-200">
              <p className="text-xs text-gray-700 mb-2">
                <strong>To fix this issue:</strong>
              </p>
              <ol className="text-xs text-gray-600 space-y-1 list-decimal list-inside">
                <li>Go to <a href="https://console.cloud.google.com/apis/credentials" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">Google Cloud Console</a></li>
                <li>Create or update your API key</li>
                <li>Enable these APIs:
                  <ul className="ml-6 mt-1 list-disc list-inside">
                    <li>Maps JavaScript API</li>
                    <li>Places API (New)</li>
                    <li>Geocoding API</li>
                  </ul>
                </li>
                <li>Update the key in Firebase (API collection)</li>
                <li>Refresh this page</li>
              </ol>
            </div>
          </div>
        </div>
      )}

      {/* Map Container - Shown when loaded and no error */}
      {isLoaded && !mapError && (
        <div ref={mapRef} className="h-64 lg:h-80 w-full" />
      )}
    </div>
  );
}