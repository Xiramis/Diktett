import React from "react";
import HandyHand from "../icons/HandyHand";

interface MascotProps {
  /** Height in px. */
  size: number;
  /** Kept for Handy's callers; Diktett's mark stays still. */
  animation?: "wave" | "slap" | null;
}

/**
 * Diktett's mark in place of Handy's glove mascot: the speech bubble on an
 * accent tile, in the active palette.
 */
export const Mascot: React.FC<MascotProps> = ({ size }) => (
  <span
    aria-hidden="true"
    style={{ width: size, height: size, borderRadius: size * 0.26 }}
    className="flex shrink-0 select-none items-center justify-center bg-logo-primary text-white"
  >
    <HandyHand width={size * 0.58} height={size * 0.58} />
  </span>
);
