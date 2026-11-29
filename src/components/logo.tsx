"use client";

type LogoVariant = "full" | "icon";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  /** Height of the logo in pixels. Width scales automatically for the full logo. */
  size?: number;
}

/**
 * WayHome logo component.
 *
 * - `variant="full"` (default): shows the icon + wordmark.
 * - `variant="icon"`: shows only the circular "W" mark for tight spaces.
 */
export function Logo({ variant = "full", className, size = 32 }: LogoProps) {
  if (variant === "icon") {
    return (
      <div
        className={`relative overflow-hidden rounded-full shrink-0 ${className ?? ""}`}
        style={{ width: size, height: size }}
      >
        <img
          src="/logo.png"
          alt="WayHome"
          className="absolute inset-0 h-full w-full object-cover"
          style={{ objectPosition: "left center" }}
        />
      </div>
    );
  }

  return (
    <img
      src="/logo.png"
      alt="WayHome"
      className={`w-auto object-contain ${className ?? ""}`}
      style={{ height: size }}
    />
  );
}
