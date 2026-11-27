import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, Lock, ArrowRight, User, Car } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function RiderAuth() {
  const navigate = useNavigate();
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  const handleGuestBooking = () => {
    navigate("/profile-setup", { state: { isGuest: true } });
  };

  const handleLogin = () => {
    if (!phone.trim()) return;
    localStorage.setItem("wayhome_rider_token", phone);
    navigate("/rider");
  };

  const handleSignup = () => {
    if (!phone.trim() || !email.trim()) return;
    localStorage.setItem("wayhome_rider_token", phone);
    navigate("/profile-setup", { state: { isGuest: false } });
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="w-full px-6 py-6 flex items-center justify-between">
        <button
          onClick={() => navigate("/")}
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
            <h2 className="text-2xl font-bold text-navy">Book a Driver</h2>
            <p className="text-sm text-gray-500 mt-2">
              Choose how you'd like to book
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6 space-y-6">
            {/* Section 1: Instant / Guest Booking */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-wayhome-yellow" />
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider">
                  Instant / Guest Booking
                </h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                No account needed. Book a driver to drive you home in your own
                car right away.
              </p>
              <ActionButton onClick={handleGuestBooking}>
                Continue as Guest
              </ActionButton>
            </div>

            <div className="h-px bg-gray-200" />

            {/* Section 2: Login / Sign Up */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-navy" />
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider">
                  Login / Sign Up
                </h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Create an account or sign in to save your ride history and
                payment methods.
              </p>

              <Tabs defaultValue="login" className="w-full">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="login" className="w-full py-3 text-sm font-medium">
                    Login
                  </TabsTrigger>
                  <TabsTrigger value="signup" className="w-full py-3 text-sm font-medium">
                    Sign Up
                  </TabsTrigger>
                </TabsList>

                <TabsContent value="login" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">Phone Number</Label>
                    <Input
                      placeholder="+234 800 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10"
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500">
                    We'll send a verification code to your phone
                  </p>
                  <ActionButton onClick={handleLogin} disabled={!phone.trim()}>
                    Sign In
                  </ActionButton>
                </TabsContent>

                <TabsContent value="signup" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">Phone Number</Label>
                    <Input
                      placeholder="+234 800 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10"
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">Email Address</Label>
                    <Input
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                    />
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>
                  <p className="text-xs text-gray-500">
                    We'll send a verification code to your phone
                  </p>
                  <ActionButton
                    onClick={handleSignup}
                    disabled={!phone.trim() || !email.trim()}
                  >
                    Create Account
                  </ActionButton>
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
