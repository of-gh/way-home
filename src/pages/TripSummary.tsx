import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "@/components/header";
import { RatingStars } from "@/components/rating-stars";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";

interface TripSummaryState {
  fare?: number;
}

export default function TripSummary() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = location.state as TripSummaryState | undefined;
  const [rating, setRating] = useState(0);

  const profile = localStorage.getItem("wayhome_profile");
  const parsedProfile = profile ? JSON.parse(profile) : null;
  const driverName = parsedProfile?.fullName || "Driver";
  const vehicle = parsedProfile?.vehicle?.makeModel || "Car";
  const plate = parsedProfile?.vehicle?.plateNumber || "";

  const handleDone = () => {
    navigate("/");
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header plateNumber="LSR-452-XY" />

      <div className="relative h-[55vh]">
        <div className="absolute inset-0 bg-gray-200 opacity-50" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="bg-navy px-3 py-1 rounded-full text-white text-xs font-medium shadow-lg">
            Arrived Safely Home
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
            Safely Home
          </span>
          <div className="text-2xl font-bold text-navy">₦0</div>
        </div>

        <div className="text-2xl font-bold text-navy mb-6">Trip Summary</div>
        <div className="text-sm text-gray-500 mb-6">Paid via Paystack</div>

        <div className="space-y-3 mb-6">
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
            <span className="text-sm text-gray-500">Driver</span>
            <span className="text-sm font-medium text-navy">{driverName}</span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
            <span className="text-sm text-gray-500">Vehicle Driven</span>
            <span className="text-sm font-medium text-navy">
              {vehicle} {plate ? `• ${plate}` : ""}
            </span>
          </div>
          <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
            <span className="text-sm text-gray-500">Keys Returned</span>
            <span className="text-sm font-medium text-navy">Verified at Drop-off</span>
          </div>
        </div>

        <div className="mb-6">
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm font-medium text-navy">Rate your driver</span>
          </div>
          <RatingStars rating={rating} size={32} />
        </div>

        <ActionButton onClick={handleDone} disabled={rating === 0}>
          Done
        </ActionButton>
      </div>
    </div>
  );
}
