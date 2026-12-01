import { useState, useRef, useEffect, useCallback } from "react";
import { Search, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

interface DestinationSearchProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  mapRef?: React.Ref<any>;
}

interface PhotonFeature {
  geometry: { coordinates: [number, number] };
  properties: {
    name?: string;
    city?: string;
    state?: string;
    country?: string;
  };
}

export function DestinationSearch({
  value,
  onChange,
  placeholder = "Enter destination address",
  mapRef,
}: DestinationSearchProps) {
  const [suggestions, setSuggestions] = useState<PhotonFeature[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const wrapperRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Debounced autocomplete
  const fetchSuggestions = useCallback(async (query: string) => {
    if (query.length < 3) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await fetch(
        `https://photon.komoot.io/api/?q=${encodeURIComponent(query)}&limit=5`
      );
      const data = await response.json();
      setSuggestions(data.features || []);
      setIsOpen(true);
    } catch (error) {
      console.error("Autocomplete error:", error);
      setSuggestions([]);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    onChange(e);

    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    if (newValue.length < 3) {
      setSuggestions([]);
      setIsOpen(false);
      return;
    }

    debounceRef.current = setTimeout(() => {
      fetchSuggestions(newValue);
    }, 300);
  };

  const handleSelectSuggestion = (feature: PhotonFeature) => {
    const { name, city, state, country } = feature.properties;
    const displayName = [name, city, state, country].filter(Boolean).join(", ");

    // Update input value
    const syntheticEvent = {
      target: { value: displayName },
    } as React.ChangeEvent<HTMLInputElement>;
    onChange(syntheticEvent);

    setIsOpen(false);
    setSuggestions([]);

    // Convert Photon [lon, lat] to Leaflet [lat, lon]
    const [lon, lat] = feature.geometry.coordinates;
    const leafletCoords: [number, number] = [lat, lon];

    // Place or move marker and pan/zoom map
    if (mapRef && (mapRef as any).current) {
      const map = (mapRef as any).current;
      map.setView(leafletCoords, 15);

      // Remove existing destination marker if any
      map.eachLayer((layer: any) => {
        if (layer.options && layer.options.isDestinationMarker) {
          map.removeLayer(layer);
        }
      });

      // Add new marker with popup
      const marker = L.marker(leafletCoords, {
        isDestinationMarker: true,
      }).addTo(map);
      marker.bindPopup(displayName).openPopup();
    }
  };

  // Format suggestion for display
  const formatSuggestion = (feature: PhotonFeature): string => {
    const { name, city, state, country } = feature.properties;
    return [name, city, state, country].filter(Boolean).join(", ");
  };

  return (
    <div ref={wrapperRef} className="relative">
      <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white bg-dot-pattern border border-gray-200 shadow-sm">
        <Search className="w-5 h-5 text-gray-400" />
        <Input
          value={value}
          onChange={handleInputChange}
          placeholder={placeholder}
          className="flex-1 text-sm text-navy placeholder-gray-400 focus:ring-0 border-none bg-transparent"
        />
        <ChevronRight className="w-4 h-4 text-gray-300" />
      </div>

      {isOpen && suggestions.length > 0 && (
        <div
          className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden"
          style={{ zIndex: 1000 }}
        >
          {suggestions.map((feature, index) => (
            <button
              key={index}
              onClick={() => handleSelectSuggestion(feature)}
              className="w-full px-4 py-3 text-left text-sm text-navy hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-b-0"
            >
              {formatSuggestion(feature)}
            </button>
          ))}
        </div>
      )}

      {isLoading && isOpen && (
        <div
          className="absolute top-full left-0 right-0 mt-1 bg-white rounded-2xl shadow-lg border border-gray-200 p-4 text-center text-sm text-gray-500"
          style={{ zIndex: 1000 }}
        >
          Searching...
        </div>
      )}
    </div>
  );
}