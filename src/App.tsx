import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Landing from "./pages/Landing";
import RiderAuth from "./pages/RiderAuth";
import DriverAuth from "./pages/DriverAuth";
import ProfileSetup from "./pages/ProfileSetup";
import Rider from "./pages/Rider";
import Driver from "./pages/Driver";
import DestinationEntry from "./pages/DestinationEntry";
import DriverSelection from "./pages/DriverSelection";
import TripStatus from "./pages/TripStatus";
import EnRoute from "./pages/EnRoute";
import TripSummary from "./pages/TripSummary";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/landing" element={<Landing />} />
          <Route path="/rider-auth" element={<RiderAuth />} />
          <Route path="/profile-setup" element={<ProfileSetup />} />
          <Route path="/rider" element={<Rider />} />
          <Route path="/driver-auth" element={<DriverAuth />} />
          <Route path="/driver" element={<Driver />} />
          <Route path="/destination" element={<DestinationEntry />} />
          <Route path="/driver-selection" element={<DriverSelection />} />
          <Route path="/trip-status" element={<TripStatus />} />
          <Route path="/en-route" element={<EnRoute />} />
          <Route path="/trip-summary" element={<TripSummary />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
