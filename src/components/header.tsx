import { Menu } from "lucide-react";

interface HeaderProps {
  plateNumber?: string;
}

export function Header({ plateNumber = "LSR-452-XY" }: HeaderProps) {
  return (
    <header className="w-full px-4 py-4 flex items-center justify-between">
      <button className="p-2 rounded-full bg-white/80 backdrop-blur border border-gray-200">
        <Menu className="w-5 h-5 text-navy" />
      </button>
      <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white border border-gray-200 shadow-sm">
        <span className="text-[10px] font-medium text-gray-500 uppercase tracking-wider">car</span>
        <span className="text-sm font-semibold text-navy">{plateNumber}</span>
      </div>
    </header>
  );
}
