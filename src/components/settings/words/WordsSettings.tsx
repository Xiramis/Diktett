import React from "react";
import { useTranslation } from "react-i18next";
import { SettingsGroup } from "../../ui/SettingsGroup";
import { CustomWords } from "../CustomWords";
import { FillerWordRemoval } from "../FillerWordRemoval";

/** Diktera: words the model should get right, and filler words to drop. */
export const WordsSettings: React.FC = () => {
  const { t } = useTranslation();
  return (
    <div className="max-w-3xl w-full mx-auto space-y-6">
      <p className="m-0 px-1 text-[15px] leading-[1.6] text-ink-2">
        {t("settings.words.intro")}
      </p>
      <SettingsGroup>
        <CustomWords descriptionMode="tooltip" grouped />
        <FillerWordRemoval descriptionMode="tooltip" grouped={true} />
      </SettingsGroup>
    </div>
  );
};
