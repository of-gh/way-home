"use client";

import { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Mail, Phone, Lock, ArrowRight, User, Car } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";

export default function RiderAuth() {
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  // Auth state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [plateNumber, setPlateNumber] = useState("");

  useEffect(() => {
    // Check for existing session
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) {
        navigate("/rider");
      }
    });
  }, [navigate]);

  const handleAuthEvent = async (event: string, session: any) => {
    if (event === "SIGNED_IN") {
      // Check if user has a profile
      const { data: profile } = await supabase
        .from("profiles")
        .select("*")
        .eq("id", session.user.id)
        .single();

      if (!profile) {
        // New user - need to set up profile
        navigate("/profile-setup", {
          state: {
            isNewUser: true,
            email,
            fullName,
            phone,
            plateNumber,
            role: "driver",
          },
        });
      } else {
        // Existing user
        navigate("/rider");
      }
    }
  };

  // Listen for auth state changes
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange(handleAuthEvent);
    return () => data.subscription.unsubscribe();
  }, [handleAuthEvent, navigate, email, fullName, phone, plateNumber]);

  const handleLogin = async () => {
    if (!email.trim() || !password.trim()) {
      toast({
        title: "Email and password required",
        description: "Please enter both email and password",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (error) throw error;

      toast({
        title: "Sign in successful",
        description: "Welcome back!",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to sign in",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSignup = async () => {
    if (
      !fullName.trim() ||
      !email.trim() ||
      !phone.trim() ||
      !plateNumber.trim() ||
      !password.trim()
    ) {
      toast({
        title: "All fields required",
        description: "Please fill in all required fields",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);
    try {
      const { error: signUpError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            phone,
            plate_number: plateNumber,
            role: "driver",
          },
        },
      });

      if (signUpError) throw signUpError;

      // Profile is auto-created by the trigger from raw_user_meta_data
      toast({
        title: "Account created",
        description:
          "Please check your email and verify your phone number",
      });

      // Navigate to profile setup with the collected data
      navigate("/profile-setup", {
        state: {
          isNewUser: true,
          email,
          fullName,
          phone,
          plateNumber,
          role: "driver",
        },
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to create account",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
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
            {/* Section 1: Login */}
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-navy" />
                <h3 className="text-sm font-bold text-navy uppercase tracking-wider">
                  Login
                </h3>
              </div>
              <p className="text-xs text-gray-500 leading-relaxed">
                Sign in to save your ride history and payment methods.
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
                    <Label className="text-sm font-medium text-navy">
                      Email Address
                    </Label>
                    <Input
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="pl-10"
                    />
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">
                      Password
                    </Label>
                    <Input
                      placeholder="••••••••"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                    />
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  <p className="text-xs text-gray-500">
                    Don't have an account? Switch to Sign Up below
                  </p>

                  <ActionButton
                    onClick={handleLogin}
                    disabled={isLoading}
                  >
                    {isLoginMode ? "Sign In" : "Continue as Guest"}
                  </ActionButton>
                </TabsContent>

                <TabsContent value="signup" className="mt-6 space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">
                      Full Name
                    </Label>
                    <Input
                      placeholder="John Doe"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="pl-10"
                    />
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">
                      Phone Number
                    </Label>
                    <Input
                      placeholder="+234 800 000 0000"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="pl-10"
                    />
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">
                      Plate Number
                    </Label>
                    <Input
                      placeholder="e.g. LSR-452-XY"
                      value={plateNumber}
                      onChange={(e) => setPlateNumber(e.target.value)}
                      className="pl-10"
                    />
                    <Car className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-navy">
                      Password
                    </Label>
                    <Input
                      placeholder="••••••••"
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="pl-10"
                    />
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  </div>

                  <p className="text-xs text-gray-500">
                    Already have an account? Switch to Login above
                  </p>

                  <ActionButton
                    onClick={handleSignup}
                    disabled={isLoading}
                  >
                    {isLoginMode ? "Create Account" : "Continue as Guest"}
                  </ActionButton>
                </TabsContent>
              </Tabs>
            </div>

            {/* Section 2: Instant / Guest Booking */}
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
              <ActionButton
                onClick={() =>
                  navigate("/profile-setup", {
                    state: { isGuest: true },
                  } as any)
                }
              >
                Continue as Guest
              </ActionButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}