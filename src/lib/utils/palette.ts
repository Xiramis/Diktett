import { emit } from "@tauri-apps/api/event";

/**
 * Diktett's color palettes, orthogonal to the light/dark `theme` setting:
 *  - `barnsten` (warm orange, the default: no attribute)
 *  - `lagun` (turquoise-blue: `data-palette="lagun"` on the document root)
 *
 * Kept in localStorage, which every window of the app shares, and broadcast
 * as `palette-changed` so an open recording overlay follows a change live.
 */
export type Palette = "barnsten" | "lagun";

export const PALETTE_OPTIONS: Palette[] = ["barnsten", "lagun"];

const STORAGE_KEY = "diktett.palette";
export const PALETTE_EVENT = "palette-changed";

const isPalette = (value: unknown): value is Palette =>
  value === "barnsten" || value === "lagun";

/** Set the palette on this document's root. */
export const applyPalette = (palette: Palette): void => {
  const root = document.documentElement;
  if (palette === "barnsten") {
    delete root.dataset.palette;
  } else {
    root.dataset.palette = palette;
  }
};

/** Pick a palette: apply it, remember it, and tell the other windows. */
export const choosePalette = (palette: Palette): void => {
  applyPalette(palette);
  try {
    localStorage.setItem(STORAGE_KEY, palette);
  } catch {
    // localStorage unavailable: the choice lasts until the app restarts.
  }
  emit(PALETTE_EVENT, palette).catch(() => {});
};

/** The remembered palette, Bärnsten when none is stored. */
export const getStoredPalette = (): Palette => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (isPalette(stored)) return stored;
  } catch {
    // ignore
  }
  return "barnsten";
};

export const parsePalette = (value: unknown): Palette =>
  isPalette(value) ? value : "barnsten";
