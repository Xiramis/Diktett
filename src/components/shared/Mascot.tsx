import React from "react";
import AppLetter from "../icons/AppLetter";

interface MascotProps {
  /** Height in px. */
  size: number;
  /** Kept for Handy's callers; Diktett's mark stays still. */
  animation?: "wave" | "slap" | null;
}

/**
 * Diktett's mark in place of Handy's glove mascot: the app icon's letter on
 * an accent tile, in the active palette.
 */
export const Mascot: React.FC<MascotProps> = ({ size }) => (
  <span
    aria-hidden="true"
    style={{ width: size, height: size, borderRadius: size * 0.26 }}
    className="flex shrink-0 select-none items-center justify-center bg-logo-primary text-white"
  >
    <svg width={size} height={size} viewBox="0 0 72 72">
      <AppLetter />
    </svg>
  </span>
);
