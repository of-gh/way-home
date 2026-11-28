import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "@/components/header";
import { DriverCard } from "@/components/driver-card";
import { ActionButton } from "@/components/action-button";
import { getPlateNumber } from "@/lib/profile";

interface DriverSelectionState {
  destination?: string;
}

interface DriverOption {
  id: string;
  name: string;
  rating: number;
  trips: string;
  vehicle: string;
  eta: string;
  price: string;
  featured: boolean;
}

export default function DriverSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const destination =
    ((location.state as DriverSelectionState | undefined)?.destination) || "";
  const [selected, setSelected] = useState<string | null>(null);

  const drivers: DriverOption[] = [];

  const handleConfirm = () => {
    if (!selected) return;
    navigate("/trip-status", {
      state: { driverId: selected, destination },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header plateNumber={getPlateNumber()} />

      <div className="relative h-[55vh]">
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
              {destination || "Enter destination address"}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {drivers.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mx-auto mb-4">
                <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-medium text-navy">No drivers available</h3>
              <p className="text-sm text-gray-500 mt-1">
                Check back soon for nearby drivers.
              </p>
            </div>
          ) : (
            drivers.map((driver) => (
              <DriverCard
                key={driver.id}
                {...driver}
                onSelect={() => setSelected(driver.id)}
              />
            ))
          )}
        </div>

        <div className="mt-6 p-4 rounded-2xl bg-gray-100 border border-gray-200">
          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">Payment Method</span>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 rounded-full border border-gray-300" />
              <span className="font-medium text-navy">Paystack •••• 4821</span>
            </div>
          </div>
        </div>

        <ActionButton onClick={handleConfirm} disabled={!selected}>
          Confirm Selection
        </ActionButton>
      </div>
    </div>
  );
}
