import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ActionButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  isLoading?: boolean;
}

export function ActionButton({
  children,
  onClick,
  className,
  disabled,
  isLoading,
}: ActionButtonProps) {
  return (
    <Button
      onClick={onClick}
      className={`w-full h-auto py-4 rounded-2xl bg-wayhome-yellow bg-dot-pattern text-wayhome-navy font-semibold text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-50 ${className}`}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <span className="flex items-center justify-center gap-2">
          <Loader2 className="w-5 h-5 animate-spin" />
          Please wait...
        </span>
      ) : (
        children
      )}
    </Button>
  );
}
