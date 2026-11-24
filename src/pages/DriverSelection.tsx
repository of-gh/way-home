import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Header } from "@/components/header";
import { DriverCard } from "@/components/driver-card";
import { ActionButton } from "@/components/action-button";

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

const DRIVERS: DriverOption[] = [
  {
    id: "1",
    name: "Wayhome Driver",
    rating: 4.9,
    trips: "640+ vehicles driven",
    vehicle: "Toyota Camry • LSR-452-XY",
    eta: "4 mins",
    price: "₦12,500",
    featured: true,
  },
  {
    id: "2",
    name: "Executive Chauffeur",
    rating: 4.9,
    trips: "Senior vetted specialist",
    vehicle: "6 mins away",
    eta: "6 mins",
    price: "₦18,000",
    featured: false,
  },
  {
    id: "3",
    name: "Scheduled Pickup",
    rating: 4.9,
    trips: "Reserve a driver for a set time tonight",
    vehicle: "",
    eta: "",
    price: "₦14,000",
    featured: false,
  },
];

export default function DriverSelection() {
  const navigate = useNavigate();
  const location = useLocation();
  const [selected, setSelected] = useState<string | null>("1");

  const destination =
    (location.state as { destination?: string })?.destination || "";

  const handleConfirm = () => {
    if (!selected) return;
    navigate("/trip-status", {
      state: { driverId: selected, destination },
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header plateNumber="LSR-452-XY" />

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
              Home — Block 4, Lekki Phase 1
            </div>
          </div>
        </div>

        <div className="space-y-3">
          {DRIVERS.map((driver) => (
            <DriverCard
              key={driver.id}
              {...driver}
              onSelect={() => setSelected(driver.id)}
            />
          ))}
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
          Confirm {selected === "1" ? "Wayhome Driver" : "Selection"} • {selected === "1" ? "₦12,500" : selected === "2" ? "₦18,000" : "₦14,000"}
        </ActionButton>
      </div>
    </div>
  );
}
