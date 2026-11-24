import { Home, Clock, MapPin, ChevronRight } from "lucide-react";

interface SavedDestination {
  id: string;
  name: string;
  address: string;
  icon: React.ElementType;
}

interface SavedDestinationsProps {
  items: SavedDestination[];
  onSelect: (item: SavedDestination) => void;
}

export function SavedDestinations({
  items,
  onSelect,
}: SavedDestinationsProps) {
  return (
    <div className="space-y-2">
      <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3 px-2">
        Saved & Recent Destinations
      </h3>
      {items.map((item) => (
        <button
          key={item.id}
          onClick={() => onSelect(item)}
          className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-white border border-gray-100 hover:border-gray-200 transition-colors"
        >
          <div className="w-8 h-8 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600">
            <item.icon className="w-4 h-4" />
          </div>
          <div className="flex-1">
            <div className="text-sm font-medium text-navy">{item.name}</div>
            <div className="text-xs text-gray-500">{item.address}</div>
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </button>
      ))}
    </div>
  );
}
