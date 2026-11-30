import { ChevronLeft } from "lucide-react";

interface TripCardProps {
  title: string;
  subtitle: string;
  icon: React.ElementType;
  onBack?: () => void;
}

export function TripCard({
  title,
  subtitle,
  icon: Icon,
  onBack,
}: TripCardProps) {
  return (
    <div className="flex flex-col gap-4">
      {onBack && (
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-medium text-navy"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Destination</span>
        </button>
      )}
      <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-yellow-50 bg-dot-pattern border border-yellow-100">
        <div className="w-10 h-10 rounded-full bg-wayhome-yellow flex items-center justify-center">
          <Icon className="w-5 h-5 text-wayhome-navy" />
        </div>
        <div className="flex-1">
          <div className="text-sm font-medium text-navy">{title}</div>
          <div className="text-xs text-gray-500">{subtitle}</div>
        </div>
      </div>
    </div>
  );
}
