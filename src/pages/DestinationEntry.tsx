import { useState, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "@/components/header";
import { DestinationSearch } from "@/components/destination-search";
import { SavedDestinations } from "@/components/saved-destinations";
import { ActionButton } from "@/components/action-button";
import { MapView, type RouteData } from "@/components/map";
import { Logo } from "@/components/logo";
import { getPlateNumber } from "@/lib/profile";
import {
  estimateFare,
  formatFare,
  calculateDistance,
  LAGOS_CENTER,
} from "@/lib/fare";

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
  const [routeData, setRouteData] = useState<RouteData | null>(null);
  const mapRef = useRef<any>(null);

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

  const handleMapSelect = (
    lat: number,
    lng: number,
    address: string,
    route?: RouteData
  ) => {
    setDestination(address);
    setDestinationLat(lat);
    setDestinationLng(lng);
    if (route) setRouteData(route);
  };

  const handleSearchSelect = (lat: number, lng: number, address: string) => {
    setDestination(address);
    setDestinationLat(lat);
    setDestinationLng(lng);
    setRouteData(null);
  };

  // Fare estimate: prefer the routed road distance, fall back to straight-line.
  let fareEstimate: {
    distanceKm: number;
    durationMins: number;
    fare: number;
    formattedFare: string;
    isStraightLine: boolean;
  } | null = null;

  if (destinationLat != null && destinationLng != null) {
    const distanceKm =
      routeData?.roadDistanceKm ??
      calculateDistance(
        LAGOS_CENTER.lat,
        LAGOS_CENTER.lng,
        destinationLat,
        destinationLng
      );
    const durationMins = routeData?.durationMins ?? (distanceKm / 30) * 60;
    const fare = estimateFare(distanceKm, durationMins);

    fareEstimate = {
      distanceKm: Math.round(distanceKm * 10) / 10,
      durationMins: Math.round(durationMins),
      fare,
      formattedFare: formatFare(fare),
      isStraightLine: routeData?.isStraightLine ?? true,
    };
  }

  const handleConfirm = () => {
    if (!destination.trim()) return;
    navigate("/driver-selection", {
      state: {
        destination,
        lat: destinationLat,
        lng: destinationLng,
        distanceKm: fareEstimate?.distanceKm,
        durationMins: fareEstimate?.durationMins,
        fare: fareEstimate?.fare,
      },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Full-screen map background */}
      <div className="fixed inset-0 z-0">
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
          mapRef={mapRef}
        />
      </div>

      {/* Header on top of map */}
      <div className="relative z-10 pointer-events-none">
        <div className="px-4 pt-4">
          <Header plateNumber={getPlateNumber()} />
        </div>
      </div>

      {/* Destination card overlaying on map */}
      <div className="relative z-10 min-h-screen flex flex-col pointer-events-none">
        <div className="flex-1" />

        <div className="bg-white rounded-t-3xl shadow-xl p-6 max-w-md mx-auto mb-6 pointer-events-auto">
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
            <Logo size={28} className="shrink-0" />
            <div className="flex-1">
              <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">
                Destination
              </div>
              <div className="text-sm font-medium text-navy">
                {destination || "Tap the map to drop a pin"}
              </div>
            </div>
          </div>

          <DestinationSearch
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            onDestinationSelect={handleSearchSelect}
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
                    {fareEstimate.isStraightLine ? "Est. Distance" : "Road Distance"}
                  </div>
                  <div className="text-lg font-medium">
                    {fareEstimate.distanceKm} km
                  </div>
                </div>
                <div>
                  <div className="text-xs text-gray-300 uppercase tracking-wider font-medium">
                    Est. Duration
                  </div>
                  <div className="text-lg font-medium">
                    {fareEstimate.durationMins} min
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-300 uppercase tracking-wider font-medium">
                    Estimated Fare
                  </div>
                  <div className="text-2xl font-bold">
                    {fareEstimate.formattedFare}
                  </div>
                </div>
              </div>
              {fareEstimate.isStraightLine && (
                <div className="text-[11px] text-gray-400 mt-1">
                  Straight-line estimate — live routing unavailable.
                </div>
              )}
            </div>
          )}

          <ActionButton
            onClick={handleConfirm}
            disabled={!destination.trim()}
          >
            Confirm Wayhome Driver •{" "}
            {fareEstimate ? fareEstimate.formattedFare : "₦12,500"}
          </ActionButton>
        </div>
      </div>
    </div>
  );
}
