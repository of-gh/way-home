import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "@/components/header";
import { DestinationSearch } from "@/components/destination-search";
import { SavedDestinations } from "@/components/saved-destinations";
import { ActionButton } from "@/components/action-button";
import { MapView } from "@/components/map";
import { getPlateNumber } from "@/lib/profile";
import {
  getFareEstimateForDestination,
  formatFare,
  LAGOS_CENTER,
} from "@/lib/fare";
import { MapPin, Search, ChevronRight } from "lucide-react";

interface DestinationEntryState {
  destination?: string;
  lat?: number;
  lng?: number;
}

interface DestinationItem {
  id: string;
  name: string;
  address: string;
  lat?: number;
  lng?: number;
}

export default function DestinationEntry() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as DestinationEntryState | undefined;

  const [destination, setDestination] = useState(state?.destination || "");
  const [destinationLat, setDestinationLat] = useState(state?.lat);
  const [destinationLng, setDestinationLng] = useState(state?.lng);
  const [isMapExpanded, setIsMapExpanded] = useState(false);

  const savedDestinations = JSON.parse(
    localStorage.getItem("wayhome_saved_destinations") || "[]"
  ) as DestinationItem[];

  const handleSelectDestination = (
    item: DestinationItem & { lat?: number; lng?: number }
  ) => {
    setDestination(item.address);
    setDestinationLat(item.lat);
    setDestinationLng(item.lng);
    const updated = [...savedDestinations, item];
    localStorage.setItem(
      "wayhome_saved_destinations",
      JSON.stringify(updated)
    );
  };

  const handleMapSelect = (lat: number, lng: number, address: string) => {
    setDestination(address);
    setDestinationLat(lat);
    setDestinationLng(lng);
  };

  // Calculate fare estimate if we have destination coordinates
  let fareEstimate: { distanceKm: number; fare: number; formattedFare: string } | null = null;
  if (destinationLat != null && destinationLng != null) {
    fareEstimate = getFareEstimateForDestination(destinationLat, destinationLng);
  }

  const handleConfirm = () => {
    if (!destination.trim()) return;
    navigate("/driver-selection", {
      state: {
        destination,
        lat: destinationLat,
        lng: destinationLng,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header plateNumber={getPlateNumber()} />

      <div className="relative h-[55vh]">
        <MapView
          destination={
            destinationLat != null && destinationLng != null
              ? {
                  lat: destinationLat,
                  lng: destinationLng,
                  address: destination || "Destination",
                }
              : undefined
          }
          onDestinationSelect={handleMapSelect}
          className="w-full h-full"
        />

        {!isMapExpanded && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20">
            <div className="bg-navy px-3 py-1.5 rounded-full text-white text-xs font-medium shadow-lg">
              Pickup: Your Car Location
            </div>
          </div>
        )}

        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20">
          <div className="relative">
            <div className="w-8 h-8 bg-wayhome-yellow rounded-full border-4 border-navy shadow-lg" />
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-transparent border-r-4 border-transparent border-t-8 bg-wayhome-yellow" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-t-3xl shadow-xl p-6 max-w-md mx-auto mt-[-4rem] relative z-10">
        <div className="flex items-center gap-2 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-full bg-gray-100 text-gray-600"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>
          <div className="flex-1">
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
              Destination
            </div>
            <div className="text-sm font-medium text-navy">
              {destination || "Enter destination address"}
            </div>
          </div>
        </div>

        <DestinationSearch
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <div className="mt-6">
          <SavedDestinations
            items={savedDestinations}
            onSelect={handleSelectDestination}
          />
        </div>

        {fareEstimate && (
          <div className="mt-6 p-4 bg-navy rounded-2xl text-white">
            <div className="flex justify-between items-start mb-2">
              <div>
                <div className="text-xs text-gray-300 uppercase tracking-wider font-medium">
                  Estimated Distance
                </div>
                <div className="text-lg font-medium">{fareEstimate.distanceKm} km</div>
              </div>
              <div>
                <div className="text-xs text-gray-300 uppercase tracking-wider font-medium">
                  Estimated Fare
                </div>
                <div className="text-2xl font-bold">{fareEstimate.formattedFare}</div>
              </div>
            </div>
          </div>
        )}

        <ActionButton
          onClick={handleConfirm}
          disabled={!destination.trim()}
        >
          Confirm Wayhome Driver • {fareEstimate ? fareEstimate.formattedFare : "₦12,500"}
        </ActionButton>
      </div>
    </div>
  );
}
