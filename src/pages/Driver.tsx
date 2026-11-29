import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, Clock, ChevronRight, Car } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";

interface AvailableRide {
  id: string;
  pickup: string;
  dropoff: string;
  distance: string;
  fare: string;
  eta: string;
}

export default function Driver() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"available" | "active">("available");
  const [availableRides, setAvailableRides] = useState<AvailableRide[]>([]);

  useEffect(() => {
    const token = localStorage.getItem("wayhome_driver_token");
    const driverCode = localStorage.getItem("wayhome_driver_code");
    const profile = localStorage.getItem("wayhome_profile");
    if (!token || !driverCode || !profile) {
      navigate("/driver-auth");
      return;
    }
    const p = JSON.parse(profile);
    if (p.role !== "driver") {
      navigate("/rider");
    }
  }, [navigate]);

  const token = localStorage.getItem("wayhome_driver_token");
  const driverCode = localStorage.getItem("wayhome_driver_code");
  const profile = localStorage.getItem("wayhome_profile");
  if (!token || !driverCode || !profile) return null;

  const p = JSON.parse(profile);
  const driverInitials = p.fullName
    .split(" ")
    .map((n: string) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-wayhome-yellow flex items-center justify-center">
            <Car className="w-6 h-6 text-wayhome-navy" />
          </div>
          <span className="text-2xl font-bold text-navy tracking-tight">WayHome</span>
        </div>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-navy flex items-center justify-center text-white text-sm font-medium">
            {driverInitials}
          </div>
        </div>
      </nav>

      <div className="px-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-navy">Available Rides</h1>
            <p className="text-sm text-gray-500">Tap a ride to accept it</p>
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className={`px-4 py-2 rounded-xl text-sm font-medium ${
                activeTab === "available"
                  ? "bg-wayhome-yellow text-wayhome-navy border-wayhome-yellow"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("available")}
            >
              Available
            </Button>
            <Button
              variant="outline"
              className={`px-4 py-2 rounded-xl text-sm font-medium ${
                activeTab === "active"
                  ? "bg-wayhome-yellow text-wayhome-navy border-wayhome-yellow"
                  : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
              }`}
              onClick={() => setActiveTab("active")}
            >
              Active
            </Button>
          </div>
        </div>

        {activeTab === "available" ? (
          <div className="space-y-3">
            {availableRides.length === 0 ? (
              <div className="text-center py-20">
                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mx-auto mb-4">
                  <MapPin className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-medium text-navy">No rides available</h3>
                <p className="text-sm text-gray-500 mt-1">
                  Check back later for nearby ride requests.
                </p>
              </div>
            ) : (
              availableRides.map((ride) => (
                <button
                  key={ride.id}
                  className="w-full flex items-center justify-between px-4 py-4 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm font-medium text-navy">
                        {ride.pickup}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Clock className="w-3 h-3" />
                      <span>{ride.eta} away</span>
                      <span className="mx-2">•</span>
                      <span>{ride.distance}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-lg font-bold text-navy">{ride.fare}</div>
                    <ChevronRight className="w-4 h-4 text-gray-300 mt-1" />
                  </div>
                </button>
              ))
            )}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mx-auto mb-4">
              <Clock className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-medium text-navy">No active rides</h3>
            <p className="text-sm text-gray-500 mt-1">
              You'll see active trips here once you accept a ride.
            </p>
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-6">
        <div className="flex items-center justify-between px-4 py-3 rounded-2xl bg-wayhome-yellow shadow-lg max-w-md mx-auto">
          <div>
            <div className="text-xs font-medium text-wayhome-navy/70 uppercase tracking-wider">
              Today's Earnings
            </div>
            <div className="text-lg font-bold text-wayhome-navy">₦0</div>
          </div>
          <ActionButton
            onClick={() => {}}
            className="px-6 py-2 text-sm shadow-none hover:shadow-none"
          >
            Go Online
          </ActionButton>
        </div>
      </div>
    </div>
  );
}