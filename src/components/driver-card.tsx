import { Star } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DriverCardProps {
  name: string;
  rating: number;
  trips: string;
  vehicle: string;
  eta: string;
  price: string;
  featured?: boolean;
  onSelect?: () => void;
}

export function DriverCard({
  name,
  rating,
  trips,
  vehicle,
  eta,
  price,
  featured = false,
  onSelect,
}: DriverCardProps) {
  return (
    <button
      onClick={onSelect}
      className={`flex flex-col gap-3 p-4 rounded-3xl border bg-dot-pattern transition-all ${
        featured
          ? "border-wayhome-yellow bg-yellow-50 shadow-lg"
          : "border-gray-200 bg-white hover:border-gray-300"
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-navy flex items-center justify-center text-white font-bold text-lg">
            {name.charAt(0)}
          </div>
          <div>
            <div className="text-sm font-semibold text-navy">{name}</div>
            <div className="flex items-center gap-1 text-xs text-gray-500">
              <Star className="w-3 h-3 fill-yellow-400 stroke-yellow-400 fill-current" />
              <span className="font-medium">{rating}</span>
              <span className="ml-1">{trips}</span>
            </div>
          </div>
        </div>
        <span className="text-sm font-medium text-navy">{price}</span>
      </div>
      <div className="flex items-center justify-between text-sm text-gray-500">
        <span>{vehicle}</span>
        <span>{eta} away</span>
      </div>
    </button>
  );
}
