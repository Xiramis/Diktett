import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { SettingContainer } from "../ui/SettingContainer";
import {
  choosePalette,
  getStoredPalette,
  PALETTE_OPTIONS,
  type Palette,
} from "@/lib/utils/palette";

/** Each palette's own accent, shown whichever palette is active. */
const SWATCH: Record<Palette, string> = {
  barnsten: "#d9692a",
  lagun: "#1c9aa8",
};

interface PaletteSelectorProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

export const PaletteSelector: React.FC<PaletteSelectorProps> = React.memo(
  ({ descriptionMode = "tooltip", grouped = false }) => {
    const { t } = useTranslation();
    const [current, setCurrent] = useState<Palette>(getStoredPalette);

    const pick = (palette: Palette) => {
      choosePalette(palette);
      setCurrent(palette);
    };

    return (
      <SettingContainer
        title={t("palette.title")}
        description={t("palette.description")}
        descriptionMode={descriptionMode}
        grouped={grouped}
      >
        <div
          role="radiogroup"
          aria-label={t("palette.title")}
          className="flex gap-2"
        >
          {PALETTE_OPTIONS.map((palette) => {
            const selected = palette === current;
            return (
              <button
                key={palette}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => pick(palette)}
                className={`flex h-9 cursor-pointer items-center gap-2 rounded-full border px-3 text-sm transition-colors ${
                  selected
                    ? "border-background-ui bg-logo-primary/10 font-medium"
                    : "border-line hover:bg-wash"
                }`}
              >
                <span
                  aria-hidden="true"
                  className="size-4 rounded-full"
                  style={{ background: SWATCH[palette] }}
                />
                {t(`palette.options.${palette}`)}
              </button>
            );
          })}
        </div>
      </SettingContainer>
    );
  },
);

PaletteSelector.displayName = "PaletteSelector";
