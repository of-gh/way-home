import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "@/components/header";
import { Share2, ShieldAlert } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { getProfile, getPlateNumber } from "@/lib/profile";

interface EnRouteState {
  driver?: {
    name: string;
    vehicle: string;
    plate: string;
  };
  destination?: string;
}

export default function EnRoute() {
  const navigate = useNavigate();
  const location = useLocation();

  const state = location.state as EnRouteState | undefined;
  const profile = getProfile();
  const driver = state?.driver || {
    name: profile?.fullName || "Driver",
    vehicle: profile?.vehicle?.makeModel || "",
    plate: profile?.vehicle?.plateNumber || "",
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header plateNumber={getPlateNumber()} />

      <div className="relative h-[60vh]">
        <div className="absolute inset-0 bg-gray-200 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-navy px-3 py-1 rounded-full text-white text-xs font-medium shadow-lg">
            EN ROUTE HOME
          </div>
        </div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2">
          <div className="w-4 h-4 bg-navy rounded-full shadow-lg" />
        </div>
        <div className="absolute bottom-1/3 left-1/2 -translate-x-1/2">
          <div className="w-6 h-6 bg-wayhome-yellow rounded-full border-4 border-navy shadow-lg" />
          <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-transparent border-r-4 border-transparent border-t-8 bg-wayhome-yellow" />
        </div>
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 bottom-1/3 left-1/2 -translate-x-1/2 w-px bg-gray-400" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 bottom-1/3 left-1/2 -translate-x-1/2 w-px bg-gray-200 -ml-[4px]" />
      </div>

      <div className="bg-white rounded-t-3xl shadow-xl p-6 max-w-md mx-auto mt-[-4rem] relative z-10">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-navy" />
            <span className="text-sm font-medium text-navy">EN ROUTE HOME</span>
          </div>
          <div className="w-16 h-8 rounded-full bg-wayhome-yellow flex items-center justify-center text-wayhome-navy text-xs font-bold">
            -- km
          </div>
        </div>

        <div className="text-2xl font-bold text-navy mb-6">-- mins to destination</div>

        <div className="p-4 rounded-2xl bg-gray-100 border border-gray-100 mb-4">
          <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
            <div className="w-2 h-2 rounded-full bg-gray-400" />
            <span>Started from</span>
          </div>
          <div className="text-sm font-medium text-navy">
            Your car location
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-white border border-gray-100 mb-6">
          <div className="flex items-center gap-3 text-sm text-gray-600 mb-2">
            <div className="w-2 h-2 rounded-full bg-wayhome-yellow" />
            <span>Driving your {driver.vehicle || "car"} ({driver.plate || ""}) to</span>
          </div>
          <div className="text-sm font-medium text-navy">
            {state?.destination || "Your destination"}
          </div>
        </div>

        <div className="flex gap-3">
          <button
            onClick={() => {}}
            className="flex-1 py-3 rounded-2xl bg-gray-100 border border-gray-200 flex items-center justify-center gap-2 text-sm text-gray-600 font-medium hover:bg-gray-200 transition-colors"
          >
            <Share2 className="w-4 h-4" />
            <span>Share Trip</span>
          </button>
          <button
            onClick={() => {}}
            className="flex-1 py-3 rounded-2xl bg-white border border-gray-200 flex items-center justify-center gap-2 text-sm text-gray-600 font-medium hover:bg-gray-50 transition-colors"
          >
            <ShieldAlert className="w-4 h-4 text-red-500" />
            <span>Safety SOS</span>
          </button>
        </div>

        <ActionButton onClick={() => navigate("/trip-summary")}>
          Arrive at Destination & Finish
        </ActionButton>
      </div>
    </div>
  );
}
