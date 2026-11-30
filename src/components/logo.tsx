"use client";

interface LogoProps {
  className?: string;
  /** Height of the logo in pixels. Width scales automatically. */
  size?: number;
}

/**
 * WayHome logo component — shows the full icon + wordmark.
 */
export function Logo({ className, size = 48 }: LogoProps) {
  return (
    <img
      src="/logo.png"
      alt="WayHome"
      className={`w-auto object-contain ${className ?? ""}`}
      style={{ height: size }}
    />
  );
}
