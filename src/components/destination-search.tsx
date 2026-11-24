import { Search, ChevronRight } from "lucide-react";
import { Input } from "@/components/ui/input";

interface DestinationSearchProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
}

export function DestinationSearch({
  value,
  onChange,
  placeholder = "Enter destination address",
}: DestinationSearchProps) {
  return (
    <div className="flex items-center gap-2 px-4 py-3 rounded-2xl bg-white border border-gray-200 shadow-sm">
      <Search className="w-5 h-5 text-gray-400" />
      <Input
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="flex-1 text-sm text-navy placeholder-gray-400 focus:ring-0 border-none bg-transparent"
      />
      <ChevronRight className="w-4 h-4 text-gray-300" />
    </div>
  );
}
