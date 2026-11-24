import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, Clock, MapPin } from "lucide-react";
import { Header } from "@/components/header";
import { DestinationSearch } from "@/components/destination-search";
import { SavedDestinations } from "@/components/saved-destinations";
import { ActionButton } from "@/components/action-button";

const SAVED_DESTINATIONS = [
  {
    id: "1",
    name: "Home",
    address: "Block 4, Admiralty Way, Lekki Phase 1",
    icon: Home,
  },
  {
    id: "2",
    name: "Bourdillon Road",
    address: "Old Ikoyi, Lagos",
    icon: Clock,
  },
  {
    id: "3",
    name: "Isaac John Street",
    address: "Ikeja GRA, Mainland",
    icon: MapPin,
  },
];

export default function DestinationEntry() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");

  const handleSelectDestination = (item: (typeof SAVED_DESTINATIONS)[number]) => {
    setDestination(item.address);
    navigate("/driver-selection", { state: { destination: item.address } });
  };

  const handleConfirm = () => {
    if (!destination.trim()) return;
    navigate("/driver-selection", { state: { destination } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header plateNumber="LSR-452-XY" />

      <div className="relative h-[60vh]">
        <div className="absolute inset-0 bg-gray-200 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-navy px-3 py-1 rounded-full text-white text-xs font-medium shadow-lg">
            Pickup: Your Car Location
          </div>
        </div>
        <div className="absolute bottom-1/2 left-1/2 -translate-x-1/2 translate-y-1/2">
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
            <div className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Destination</div>
            <div className="text-sm font-medium text-navy">
              Home — Block 4, Lekki Phase 1
            </div>
          </div>
        </div>

        <DestinationSearch
          value={destination}
          onChange={(e) => setDestination(e.target.value)}
        />

        <div className="mt-6">
          <SavedDestinations
            items={SAVED_DESTINATIONS}
            onSelect={handleSelectDestination}
          />
        </div>

        <ActionButton onClick={handleConfirm} disabled={!destination.trim()}>
          Confirm Wayhome Driver • ₦12,500
        </ActionButton>
      </div>
    </div>
  );
}
