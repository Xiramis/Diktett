import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../ui/Button";
import { Mic } from "lucide-react";
import { Keycaps } from "../../shared/Keycaps";
import { MicrophoneDropdown } from "../../settings/MicrophoneSelector";
import { OnboardingShell } from "../OnboardingShell";
import { useSettings } from "@/hooks/useSettings";
import type { OSType } from "@/lib/utils/keyboard";
import type { CatalogModel } from "@/lib/models/catalog";

interface TryItProps {
  progress: { index: number; count: number };
  os: OSType;
  finished: boolean;
  model: CatalogModel | undefined;
  /** The model is on disk. */
  ready: boolean;
  /** Download status, shown while the model downloads. */
  download: React.ReactNode;
  onChangeModel: () => void;
  onEdit: (to: "welcome" | "model") => void;
  onBack: () => void;
  onArrive: () => void;
  onUnfinish: () => void;
  onDone: () => void;
}

/**
 * Diktett's last onboarding step, after the design sketch: the shortcut as
 * keycaps and a text box to dictate into. The real recording bar shows up
 * as you speak, and the text lands in the box like in any other app.
 * Replaces Handy's guided demo.
 */
export const TryIt: React.FC<TryItProps> = ({
  progress,
  os,
  model,
  ready,
  download,
  onBack,
  onDone,
}) => {
  const { t } = useTranslation();
  const { getSetting, refreshAudioDevices } = useSettings();
  const binding = getSetting("bindings")?.transcribe?.current_binding ?? "";
  const boxRef = useRef<HTMLTextAreaElement>(null);

  // The mic list isn't loaded until onboarding ends; load it for the picker.
  useEffect(() => {
    refreshAudioDevices();
  }, [refreshAudioDevices]);

  // The pasted text lands where focus is, so keep it in the box.
  useEffect(() => {
    if (!ready) return;
    const id = setTimeout(() => boxRef.current?.focus(), 80);
    return () => clearTimeout(id);
  }, [ready]);

  return (
    <OnboardingShell
      progress={progress}
      onBack={onBack}
      hint={ready ? t("onboarding.diktett.try.tip") : undefined}
      primary={
        <Button variant="primary" size="lg" onClick={onDone}>
          {t("onboarding.diktett.try.done")}
        </Button>
      }
    >
      <div className="flex h-full min-h-0 flex-col gap-[16px] px-[28px] pt-[4px] pb-[6px]">
        <div className="flex items-end justify-between gap-[20px]">
          <div className="min-w-0">
            <h1 className="m-0 font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.01em]">
              {t("onboarding.diktett.try.title")}
            </h1>
            <p className="mt-[6px] mb-0 text-[16px] leading-[1.5] text-ink-2">
              {t("onboarding.diktett.try.sub")}
            </p>
          </div>
          {binding && (
            <Keycaps binding={binding} osType={os} className="shrink-0" />
          )}
        </div>
        <div className="relative min-h-0 flex-1">
          <label
            htmlFor="diktett-try"
            className="pointer-events-none absolute start-[20px] top-[14px] text-[13px] text-ink-2"
          >
            {t("onboarding.diktett.try.label")}
          </label>
          <textarea
            id="diktett-try"
            ref={boxRef}
            disabled={!ready}
            placeholder={t("onboarding.diktett.try.placeholder")}
            className="h-full w-full resize-none rounded-[18px] border-2 border-logo-primary bg-surface px-[20px] pt-[38px] pb-[16px] text-[18px] leading-[1.7] text-text outline-none select-text placeholder:text-ink-3 disabled:border-line"
          />
          {!ready && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-[10px] rounded-[18px] px-[32px] text-center">
              {download}
              <p className="m-0 text-[15px] text-ink-2">
                {t("onboarding.diktett.try.downloading", {
                  model: model?.name ?? "",
                })}
              </p>
            </div>
          )}
        </div>
        <div className="flex items-center gap-[12px]">
          <Mic className="h-[18px] w-[18px] text-ink-2" aria-hidden />
          <span className="text-[14px] text-ink-2">
            {t("onboarding.diktett.try.microphone")}
          </span>
          <MicrophoneDropdown
            placement="above"
            onPicked={() => boxRef.current?.focus()}
          />
        </div>
      </div>
    </OnboardingShell>
  );
};
