import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Logo } from "@/components/logo";
import { ArrowRight } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname,
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center px-6">
        <div className="flex justify-center mb-8">
          <Logo variant="icon" size={48} />
        </div>
        <h1 className="text-4xl font-bold text-navy mb-4">404</h1>
        <p className="text-xl text-gray-600 mb-6">Oops! Page not found</p>
        <button
          onClick={() => window.location.href = "/"}
          className="px-6 py-3 rounded-2xl bg-wayhome-yellow text-wayhome-navy font-medium text-sm hover:bg-yellow-400 transition-colors flex items-center gap-2 mx-auto"
        >
          <ArrowRight className="w-4 h-4" /> Return to Home
        </button>
      </div>
    </div>
  );
};

export default NotFound;
