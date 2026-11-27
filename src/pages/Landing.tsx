import { useNavigate } from "react-router-dom";
import { ArrowRight, Car, UserRound, ShieldCheck, Phone } from "lucide-react";
import { ActionButton } from "@/components/action-button";
import { Button } from "@/components/ui/button";

interface RoleCardProps {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  accent: string;
  onSelect: () => void;
}

function RoleCard({
  title,
  subtitle,
  icon: Icon,
  accent,
  onSelect,
}: RoleCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`w-full flex flex-col items-center justify-center gap-4 px-6 py-8 rounded-3xl border-2 transition-all hover:shadow-xl ${
        accent === "yellow"
          ? "border-wayhome-yellow bg-yellow-50 hover:bg-wayhome-yellow/50"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
        accent === "yellow"
          ? "bg-wayhome-yellow text-wayhome-navy"
          : "bg-gray-100 text-navy"
      }`}>
        <Icon className="w-7 h-7" />
      </div>
      <div className="text-center">
        <div className="text-xl font-bold text-navy">{title}</div>
        <div className="text-sm text-gray-500 mt-1">{subtitle}</div>
      </div>
      <ArrowRight className="w-4 h-4 text-gray-400" />
    </button>
  );
}

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <nav className="w-full px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-wayhome-yellow flex items-center justify-center">
            <Car className="w-6 h-6 text-wayhome-navy" />
          </div>
          <span className="text-2xl font-bold text-navy tracking-tight">WayHome</span>
        </div>
        <Button
          variant="outline"
          className="px-4 py-2 rounded-xl text-navy font-medium border-navy/20"
        >
          Sign in
        </Button>
      </nav>

      <div className="flex-1 flex flex-col items-center justify-center px-6">
        <div className="max-w-md w-full text-center space-y-8">
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-3xl bg-navy flex items-center justify-center text-white text-3xl mb-4">
              WH
            </div>
            <h1 className="text-3xl font-bold text-navy tracking-tight">
              Get home safely.
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed">
              Book a designated driver to drive you and your car home after a
              night out.
            </p>
          </div>

          <div className="space-y-4">
            <RoleCard
              title="Book a Driver"
              subtitle="Ride home in your own car"
              icon={Car}
              accent="yellow"
              onSelect={() => navigate("/rider-auth")}
            />
            <RoleCard
              title="Apply as a Driver"
              subtitle="Earn by driving others home"
              icon={UserRound}
              accent="gray"
              onSelect={() => navigate("/driver-auth")}
            />
          </div>

          <div className="space-y-3 pt-6 border-t border-gray-200">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-gray-200" />
              </div>
              <div className="relative flex justify-center text-xs uppercase tracking-wider text-gray-400">
                <span className="px-4 bg-gray-50">Or continue with</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-xl border-gray-200 text-gray-600 font-medium hover:bg-gray-50"
              >
                <Phone className="w-4 h-4 mr-2" />
                Phone
              </Button>
              <Button
                variant="outline"
                className="flex-1 h-12 rounded-xl border-gray-200 text-gray-600 font-medium hover:bg-gray-50"
              >
                <ShieldCheck className="w-4 h-4 mr-2" />
                Email
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
