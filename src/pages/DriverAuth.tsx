import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Mail, Phone, Lock, ArrowRight, Car, KeyRound } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";

const APPLY_URL = "https://wayhome.example.com/driver-apply";

export default function DriverAuth() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [driverId, setDriverId] = useState("");
  const [driverCode, setDriverCode] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const handleLogin = () => {
    if (!driverId.trim() || !driverCode.trim()) {
      toast({
        title: "Driver ID and code required",
        description: "Enter both your Driver ID and access code",
        variant: "destructive",
      });
      return;
    }
    localStorage.setItem("wayhome_driver_token", driverId);
    localStorage.setItem("wayhome_driver_code", driverCode);
    navigate("/driver");
  };

  const handleSignup = () => {
    if (!email.trim() || !phone.trim()) return;
    window.open(APPLY_URL, "_blank");
    navigate("/profile-setup", { state: { isGuest: false, role: "driver" } });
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
            <h2 className="text-2xl font-bold text-navy">Driver Account</h2>
            <p className="text-sm text-gray-500 mt-2">
              Sign in or apply to become a WayHome driver
            </p>
          </div>

          <div className="bg-white rounded-3xl shadow-xl p-6">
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
                  <Label className="text-sm font-medium text-navy">Driver ID</Label>
                  <Input
                    placeholder="e.g. DRV-12345"
                    value={driverId}
                    onChange={(e) => setDriverId(e.target.value)}
                    className="pl-10"
                  />
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Access Code</Label>
                  <Input
                    placeholder="Enter your driver access code"
                    value={driverCode}
                    onChange={(e) => setDriverCode(e.target.value)}
                    className="pl-10"
                  />
                  <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <p className="text-xs text-gray-500">
                  Both your Driver ID and access code are required to enter the
                  driver dashboard.
                </p>
                <ActionButton
                  onClick={handleLogin}
                  disabled={!driverId.trim() || !driverCode.trim()}
                >
                  Sign In to Dashboard
                </ActionButton>
              </TabsContent>

              <TabsContent value="signup" className="mt-6 space-y-4">
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Email Address</Label>
                  <Input
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <div className="space-y-2">
                  <Label className="text-sm font-medium text-navy">Phone Number</Label>
                  <Input
                    placeholder="+234 800 000 0000"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                  />
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                </div>
                <p className="text-xs text-gray-500">
                  We'll send your application to our partner site for review
                </p>
                <ActionButton
                  onClick={handleSignup}
                  disabled={!email.trim() || !phone.trim()}
                >
                  Apply as a Driver
                </ActionButton>
                <div className="text-xs text-gray-500 text-center">
                  This will open our partner application website in a new tab.
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  );
}