import { MapPin, ChevronRight } from "lucide-react";

interface SavedDestination {
  id: string;
  name: string;
  address: string;
  icon?: React.ElementType;
}

interface SavedDestinationsProps {
  items: SavedDestination[];
  onSelect: (item: SavedDestination) => void;
}

export function SavedDestinations({
  items,
  onSelect,
}: SavedDestinationsProps) {
  if (items.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 mx-auto mb-3">
          <MapPin className="w-6 h-6" />
        </div>
        <h3 className="text-sm font-medium text-navy">No saved destinations</h3>
        <p className="text-xs text-gray-500 mt-1">
          Your recent destinations will appear here.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
        Saved & Recent Destinations
      </h3>
      {items.map((item) => {
        const Icon = item.icon || MapPin;
        return (
          <button
            key={item.id}
            onClick={() => onSelect(item)}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white bg-dot-pattern border border-gray-100 hover:border-gray-200 transition-colors"
          >
            <div className="w-7 h-7 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600">
              <Icon className="w-3.5 h-3.5" />
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-base font-medium text-navy leading-tight">{item.name}</div>
              <div className="text-xs text-gray-500 leading-tight">{item.address}</div>
            </div>
            <ChevronRight className="w-3.5 h-3.5 text-gray-300" />
          </button>
        );
      })}
    </div>
  );
}
