import React from "react";
import { useTranslation } from "react-i18next";
import { ToggleSwitch } from "../ui/ToggleSwitch";
import { useSettings } from "../../hooks/useSettings";

interface UpdateChecksToggleProps {
  descriptionMode?: "inline" | "tooltip";
  grouped?: boolean;
}

export const UpdateChecksToggle: React.FC<UpdateChecksToggleProps> = ({
  descriptionMode = "tooltip",
  grouped = false,
}) => {
  const { t } = useTranslation();
  const { getSetting, updateSetting, isUpdating, updateChecksLocked } =
    useSettings();
  const updateChecksEnabled = getSetting("update_notice_enabled") ?? false;

  return (
    <ToggleSwitch
      checked={updateChecksLocked ? false : updateChecksEnabled}
      onChange={(enabled) => updateSetting("update_notice_enabled", enabled)}
      isUpdating={isUpdating("update_notice_enabled")}
      disabled={updateChecksLocked !== false}
      label={t("settings.about.updateNotice.label")}
      description={
        updateChecksLocked
          ? t("settings.about.updateNotice.lockedDescription")
          : t("settings.about.updateNotice.description")
      }
      descriptionMode={descriptionMode}
      grouped={grouped}
    />
  );
};
