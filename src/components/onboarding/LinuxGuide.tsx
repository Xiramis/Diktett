import React from "react";
import { Trans, useTranslation } from "react-i18next";
import { openUrl } from "@tauri-apps/plugin-opener";
import { ExternalLink } from "lucide-react";
import { TextLink } from "../ui/TextLink";
import { helpUrl } from "@/lib/constants/links";

/** Linux footer hint linking the setup guide; shortcuts and pasting vary by desktop. */
export const LinuxGuide: React.FC<{
  i18nKey: "onboarding.linux.tryIt" | "onboarding.linux.done";
}> = ({ i18nKey }) => (
  <Trans i18nKey={i18nKey} components={{ guide: <GuideLink /> }} />
);

const GuideLink: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
  const { i18n } = useTranslation();
  return (
    <TextLink
      className="inline-flex items-center gap-[3px]"
      onClick={() =>
        openUrl(helpUrl(i18n.language, "linux")).catch(console.error)
      }
    >
      {children}
      <ExternalLink className="size-[11px]" aria-hidden="true" />
    </TextLink>
  );
};
