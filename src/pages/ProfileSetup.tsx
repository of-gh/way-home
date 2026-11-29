"use client";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { ArrowRight, Car, User, Phone, MapPin } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/components/ui/use-toast";

type Role = "owner" | "driver";

interface ProfileSetupState {
  isGuest?: boolean;
  role?: Role;
  isNewUser?: boolean;
  phone?: string;
  email?: string;
  fullName?: string;
  plateNumber?: string;
}

export default function ProfileSetup() {
  const navigate = useNavigate();
  const location = useLocation();
  const state = (location.state as ProfileSetupState | undefined) || {};
  const { toast } = useToast();

  const [step, setStep] = useState(1);
  const [fullName, setFullName] = useState(state.fullName || "");
  const [phone, setPhone] = useState(state.phone || "");
  const [role, setRole] = useState<Role>(state.role || "owner");
  const [plateNumber, setPlateNumber] = useState(state.plateNumber || "");
  const [makeModel, setMakeModel] = useState("");
  const [transmission, setTransmission] = useState<"automatic" | "manual">(
    "automatic"
  );
  const [isSaving, setIsSaving] = useState(false);

  const isOwner = role === "owner";
  const isGuest = state.isGuest === true;
  const isNewUser = state.isNewUser === true;

  useEffect(() => {
    // If coming from RiderAuth signup, pre-fill fields
    if (isNewUser) {
      setFullName(state.fullName || "");
      setPhone(state.phone || "");
      setPlateNumber(state.plateNumber || "");
    }
  }, [isNewUser, state.fullName, state.phone, state.plateNumber]);

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
    else navigate(-1);
  };

  const canProceed = () => {
    if (step === 1) return fullName.trim() && phone.trim();
    if (isOwner) return plateNumber.trim() && makeModel.trim();
    return true;
  };

  const handleNext = async () => {
    if (!canProceed()) return;

    // Drivers skip the vehicle section and go straight to driver auth
    if (step === 1 && role === "driver") {
      setIsSaving(true);
      try {
        const { data: { session } } = await supabase.auth.getSession();

        if (session) {
          const { error } = await supabase.from("profiles").upsert({
            id: session.user.id,
            full_name: fullName,
            phone,
            role,
            plate_number: null,
            is_verified: false,
          });

          if (error) throw error;
        }

        localStorage.setItem(
          "wayhome_profile",
          JSON.stringify({
            fullName,
            phone,
            role,
            vehicle: null,
          })
        );

        navigate("/driver-auth");
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Failed to save profile",
          variant: "destructive",
        });
      } finally {
        setIsSaving(false);
      }
      return;
    }

    if (step === 1) {
      setStep(2);
      return;
    }

    // Save profile to database
    setIsSaving(true);
    try {
      const { data: { session } } = await supabase.auth.getSession();

      if (session) {
        // Save to Supabase profiles table
        const { error } = await supabase.from("profiles").upsert({
          id: session.user.id,
          full_name: fullName,
          phone,
          role,
          plate_number: isOwner ? plateNumber : null,
          is_verified: false,
        });

        if (error) throw error;
      }

      // Also save locally for immediate use
      localStorage.setItem(
        "wayhome_profile",
        JSON.stringify({
          fullName,
          phone,
          role,
          vehicle: isOwner
            ? { plateNumber, makeModel, transmission }
            : null,
        })
      );

      if (role === "driver") {
        localStorage.setItem("wayhome_driver_token", phone);
        navigate("/driver");
      } else {
        localStorage.setItem("wayhome_rider_token", phone);
        navigate("/rider");
      }
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to save profile",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="w-full px-6 py-6 flex items-center justify-between">
        <button
          onClick={handleBack}
          className="p-2 rounded-full bg-gray-100 text-gray-600"
        >
          <ArrowRight className="w-4 h-4 rotate-180" />
        </button>
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-wayhome-yellow flex items-center justify-center">
            <Car className="w-6 h-6 text-wayhome-navy" />
          </div>
          <span className="text-2xl font-bold text-navy tracking-tight">WayHome</span>
        </div>
      </nav>

      <div className="flex-1 flex items-center justify-center px-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-3xl bg-navy flex items-center justify-center text-white text-2xl font-bold mb-4">
              WH
            </div>
            <h2 className="text-2xl font-bold text-navy">
              {step === 1 ? "Tell us about yourself" : "Your vehicle"}
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              {step === 1
                ? "We need a few details to set up your account."
                : "Add your car so we can match you with the right driver."}
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
            <div className="flex items-center gap-2 mb-6">
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step === 1
                    ? "bg-wayhome-yellow text-wayhome-navy"
                    : "bg-gray-200 text-gray-400"
                }`}
              >
                1
              </div>
              <div
                className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold transition-colors ${
                  step === 2
                    ? "bg-wayhome-yellow text-wayhome-navy"
                    : "bg-gray-200 text-gray-400"
                }`}
              >
                2
              </div>
            </div>

            {step === 1 ? (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Full Name</Label>
                  <div className="relative">
                    <Input
                      placeholder="e.g. Kunle Ogunleye"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="pl-10"
                    />
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Phone Number</Label>
                  <div className="relative">
                    <Input
                      placeholder="+234 800 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10"
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">I am a</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setRole("owner")}
                      className={`px-4 py-3 rounded-2xl border transition-all text-sm font-medium ${
                        role === "owner"
                          ? "bg-wayhome-yellow text-wayhome-navy border-wayhome-yellow"
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      Book a Driver
                    </button>
                    {!isGuest && (
                      <button
                        onClick={() => setRole("driver")}
                        className={`px-4 py-3 rounded-2xl border transition-all text-sm font-medium ${
                          role === "driver"
                            ? "bg-wayhome-yellow text-wayhome-navy border-wayhome-yellow"
                            : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                        }`}
                      >
                        Drive for WayHome
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Plate Number</Label>
                  <div className="relative">
                    <Input
                      placeholder="e.g. LSR-452-XY"
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(e.target.value)}
                      className="pl-10"
                    />
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Car Make & Model</Label>
                  <Input
                    placeholder="e.g. Toyota Camry"
                    value={makeModel}
                    onChange={(e) => setMakeModel(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Transmission</Label>
                  <div className="grid grid-cols-2 gap-3">
                    <button
                      onClick={() => setTransmission("automatic")}
                      className={`px-4 py-3 rounded-2xl border transition-all text-sm font-medium ${
                        transmission === "automatic"
                          ? "bg-wayhome-yellow text-wayhome-navy border-wayhome-yellow"
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      Automatic
                    </button>
                    <button
                      onClick={() => setTransmission("manual")}
                      className={`px-4 py-3 rounded-2xl border transition-all text-sm font-medium ${
                        transmission === "manual"
                          ? "bg-wayhome-yellow text-wayhome-navy border-wayhome-yellow"
                          : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      Manual
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex items-center gap-3">
              {step > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="px-4 py-3 rounded-xl text-navy font-medium border-gray-200 hover:bg-gray-50"
                >
                  Back
                </Button>
              )}
              <ActionButton onClick={handleNext} disabled={!canProceed()} isLoading={isSaving}>
                {step === 1 ? "Continue" : "Finish Setup"}
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}