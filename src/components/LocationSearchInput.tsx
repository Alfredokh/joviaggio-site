import { useEffect, useRef, useState } from "react";
import { AlertCircle } from "lucide-react";
import { useLanguage } from "../contexts/LanguageContext";
import { useGoogleMaps } from "../hooks/useGoogleMaps";

interface LocationSearchInputProps {
  value: string;
  onChange: (value: string) => void;
  onLocationSelect: (location: { lat: number; lng: number; address: string }) => void;
  placeholder?: string;
}

export function LocationSearchInput({ value, onChange, onLocationSelect, placeholder }: LocationSearchInputProps) {
  const { t } = useLanguage();
  const { isLoaded, error: mapError } = useGoogleMaps();
  const inputRef = useRef<HTMLInputElement>(null);
  const autocompleteRef = useRef<google.maps.places.Autocomplete | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [inputValue, setInputValue] = useState(value);
  
  // Use refs to store the latest callbacks
  const onChangeRef = useRef(onChange);
  const onLocationSelectRef = useRef(onLocationSelect);
  
  // Always keep refs updated with latest callbacks
  onChangeRef.current = onChange;
  onLocationSelectRef.current = onLocationSelect;

  // Sync internal state with prop value
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    // If map script is not loaded yet or has error, don't try to initialize
    if (!isLoaded || mapError) return;

    const initAutocomplete = async () => {
      if (!inputRef.current) return;
      
      if (window.google && window.google.maps && window.google.maps.places) {
        try {
          // Jordan bounds for location biasing
          const jordanBounds = new google.maps.LatLngBounds(
            new google.maps.LatLng(29.1850, 34.9226), // Southwest
            new google.maps.LatLng(33.3743, 39.3012)  // Northeast
          );

          // Suppress the deprecation warning temporarily
          // We're aware of PlaceAutocompleteElement but keeping backward compatibility
          const originalWarn = console.warn;
          console.warn = (...args: any[]) => {
            if (args[0]?.includes?.('google.maps.places.Autocomplete')) {
              // Suppress the Autocomplete deprecation warning
              return;
            }
            originalWarn.apply(console, args);
          };

          // Create autocomplete with Jordan restriction
          const autocomplete = new google.maps.places.Autocomplete(inputRef.current, {
            bounds: jordanBounds,
            componentRestrictions: { country: 'jo' },
            fields: ['geometry', 'formatted_address', 'name'],
            strictBounds: true, // Strictly limit to Jordan
          });

          // Restore original console.warn
          console.warn = originalWarn;

          autocompleteRef.current = autocomplete;
          
          // console.log('✅ Autocomplete initialized with Jordan restriction');

          // Force LTR direction on the autocomplete dropdown
          // This ensures location results are always left-justified
          setTimeout(() => {
            const pacContainers = document.querySelectorAll('.pac-container');
            pacContainers.forEach(container => {
              (container as HTMLElement).style.direction = 'ltr';
              (container as HTMLElement).style.textAlign = 'left';
            });
          }, 100);

          // Add listener for place selection
          autocomplete.addListener('place_changed', () => {
            const place = autocomplete.getPlace();
            // console.log('🔍 Place selected:', place);

            if (!place.geometry || !place.geometry.location) {
              console.warn('⚠️ No geometry in place');
              setError("No location details found. Please select from dropdown.");
              return;
            }

            const lat = place.geometry.location.lat();
            const lng = place.geometry.location.lng();
            const address = place.formatted_address || place.name || "";

            // console.log('📍 Location extracted:', { lat, lng, address });

            // Verify location is within Jordan bounds
            const jordanBoundsCheck = {
              north: 33.3743,
              south: 29.1850,
              east: 39.3012,
              west: 34.9226,
            };

            if (lat >= jordanBoundsCheck.south && lat <= jordanBoundsCheck.north &&
                lng >= jordanBoundsCheck.west && lng <= jordanBoundsCheck.east) {
              // console.log('✅ Location valid, calling callbacks');
              
              try {
                setInputValue(address);
                onChangeRef.current(address);
                // console.log('✅ onChange called successfully');
              } catch (err) {
                console.error('❌ Error calling onChange:', err);
              }
              
              try {
                onLocationSelectRef.current({ lat, lng, address });
                // console.log('✅ onLocationSelect called successfully');
              } catch (err) {
                console.error('❌ Error calling onLocationSelect:', err);
              }
              
              setError(null);
              // console.log('✅ All callbacks completed');
            } else {
              console.warn('❌ Location outside Jordan bounds');
              setError("Please select a location within Jordan");
            }
          });
          
          // console.log('✅ Autocomplete setup complete');
        } catch (err: any) {
          console.error("Error initializing Autocomplete:", err);
          setError("Failed to initialize location search");
        }
      }
    };

    initAutocomplete();

    // Cleanup
    return () => {
      if (autocompleteRef.current) {
        google.maps.event.clearInstanceListeners(autocompleteRef.current);
      }
    };
  }, [placeholder, isLoaded, mapError]); // Re-initialize if placeholder changes or map loads

  // Handle manual input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    onChangeRef.current(newValue);
  };

  return (
    <div className="relative">
      {error && (
        <div className="mb-2 p-2 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
          <AlertCircle className="w-4 h-4 text-red-600" />
          <p className="text-xs text-red-600">{error}</p>
        </div>
      )}
      <input
        ref={inputRef}
        type="text"
        value={inputValue}
        onChange={handleInputChange}
        placeholder={placeholder || "Search location..."}
        className="w-full px-4 py-3 rounded-lg bg-white border-2 border-gray-300 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:ring-2 focus:ring-orange-200 transition-all"
        dir="ltr"
      />
    </div>
  );
}
