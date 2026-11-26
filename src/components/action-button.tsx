import { Button } from "@/components/ui/button";

interface ActionButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
}

export function ActionButton({
  children,
  onClick,
  className,
  disabled,
}: ActionButtonProps) {
  return (
    <Button
      onClick={onClick}
      className={`w-full h-auto py-4 rounded-2xl bg-wayhome-yellow text-wayhome-navy font-semibold text-base shadow-lg hover:shadow-xl transition-all disabled:opacity-50 ${className}`}
      disabled={disabled}
    >
      {children}
    </Button>
  );
}
