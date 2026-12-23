import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { getVersion } from "@tauri-apps/api/app";
import { ShieldCheck } from "lucide-react";
import { SettingsGroup } from "../../ui/SettingsGroup";
import { SettingContainer } from "../../ui/SettingContainer";
import { AppDataDirectory } from "../AppDataDirectory";
import { AppLanguageSelector } from "../AppLanguageSelector";
import { LogDirectory } from "../debug";
import { UpdateChecksToggle } from "../UpdateChecksToggle";

const ACKNOWLEDGMENTS = ["handy", "kbWhisper", "pianissimo", "ggml"] as const;

export const AboutSettings: React.FC = () => {
  const { t } = useTranslation();
  const [version, setVersion] = useState("");

  useEffect(() => {
    getVersion()
      .then(setVersion)
      .catch((error) => console.error("Failed to get app version:", error));
  }, []);

  return (
    <div className="max-w-3xl w-full mx-auto space-y-6">
      <div className="flex items-start gap-[14px] rounded-[18px] border border-line bg-[color-mix(in_srgb,var(--color-logo-primary)_10%,var(--color-surface))] px-[20px] py-[16px]">
        <ShieldCheck
          className="mt-[2px] h-[22px] w-[22px] shrink-0 text-accent-ink"
          aria-hidden
        />
        <div>
          <p className="text-[15px] font-semibold">
            {t("settings.about.privacy.title")}
          </p>
          <p className="mt-[2px] text-[14px] text-ink-2">
            {t("settings.about.privacy.description")}
          </p>
        </div>
      </div>

      <SettingsGroup title={t("settings.about.title")}>
        <AppLanguageSelector descriptionMode="tooltip" grouped={true} />
        <SettingContainer
          title={t("settings.about.version.title")}
          description={t("settings.about.version.description")}
          grouped={true}
        >
          {version && (
            // eslint-disable-next-line i18next/no-literal-string
            <span className="text-sm font-mono">v{version}</span>
          )}
        </SettingContainer>
        <UpdateChecksToggle descriptionMode="inline" grouped={true} />
        <AppDataDirectory descriptionMode="tooltip" grouped={true} />
        <LogDirectory grouped={true} />
      </SettingsGroup>

      <SettingsGroup title={t("settings.about.acknowledgments.title")}>
        {ACKNOWLEDGMENTS.map((key) => (
          <SettingContainer
            key={key}
            title={t(`settings.about.acknowledgments.${key}.title`)}
            description={t(`settings.about.acknowledgments.${key}.description`)}
            descriptionMode="inline"
            grouped={true}
            layout="stacked"
          >
            <div className="text-sm text-ink-3">
              {t(`settings.about.acknowledgments.${key}.details`)}
            </div>
          </SettingContainer>
        ))}
      </SettingsGroup>
    </div>
  );
};
