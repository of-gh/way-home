import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "@/components/header";
import { Phone, ShieldCheck, Star } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { getProfile, getPlateNumber } from "@/lib/profile";

interface TripStatusState {
  driverId?: string;
  destination?: string;
}

export default function TripStatus() {
  const navigate = useNavigate();
  const location = useLocation();
  const [pinVisible, setPinVisible] = useState(false);

  const profile = getProfile();
  const driverName = profile?.fullName || "Driver";
  const pin = Math.floor(1000 + Math.random() * 9000).toString();

  const handleConfirmHandover = () => {
    navigate("/en-route", {
      state: { driver: { name: driverName }, destination: location.state?.destination },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header plateNumber={getPlateNumber()} />

      <div className="relative h-[55vh]">
        <div className="absolute inset-0 bg-gray-200 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-navy px-3 py-1 rounded-full text-white text-xs font-medium shadow-lg">
            Driver Heading to Your Car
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
        <div className="flex items-center justify-between mb-6">
          <span className="px-2 py-1 rounded-full bg-yellow-100 text-wayhome-navy text-xs font-medium">
            Driver Heading to Your Car
          </span>
          <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 font-bold text-sm">
            4 min
          </div>
        </div>

        <div className="text-2xl font-bold text-navy mb-6">Arriving in 4 mins</div>

        <div className="flex items-center gap-3 p-4 rounded-2xl bg-white border border-gray-100 mb-6">
          <div className="w-12 h-12 rounded-full bg-navy flex items-center justify-center text-white font-bold text-lg">
            {driverName.split(" ").map((n: string) => n[0]).join("").toUpperCase().slice(0, 2)}
          </div>
          <div className="flex-1">
            <div className="flex items-baseline gap-2">
              <div className="text-lg font-bold text-navy">{driverName}</div>
              <ShieldCheck className="w-4 h-4 text-yellow-500 fill-yellow-500" />
            </div>
            <div className="text-xs text-gray-500 flex items-center gap-1">
              <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400 fill-current" />
              <span className="font-medium">5.0</span>
              <span className="ml-1">New driver</span>
            </div>
          </div>
          <button className="p-2 rounded-full bg-gray-100 text-gray-600">
            <Phone className="w-4 h-4" />
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-yellow-50 border border-yellow-100 mb-6">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Key Handover Security PIN</span>
            <div className="flex items-center gap-1">
              <span className="font-bold text-navy">{pin}</span>
              <button
                onClick={() => setPinVisible(!pinVisible)}
                className="p-1 text-gray-400 hover:text-navy"
              >
                {pinVisible ? "🙈" : "👁️"}
              </button>
            </div>
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Verify before handing over keys
          </div>
        </div>

        <ActionButton onClick={handleConfirmHandover}>
          Confirm Key Handover & Start Trip
        </ActionButton>

        <button
          onClick={() => navigate(-1)}
          className="w-full py-3 rounded-2xl bg-transparent border border-gray-200 text-navy font-medium text-sm hover:bg-gray-50 transition-colors"
        >
          Cancel Request
        </button>
      </div>
    </div>
  );
}
