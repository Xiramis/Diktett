import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../ui/Button";
import { OnboardingShell } from "../OnboardingShell";
import { useOnboardingStore } from "../onboardingStore";
import { formatModelSize } from "@/lib/utils/format";
import { useModelText } from "@/lib/models/modelText";
import type { CatalogModel, PickRole } from "@/lib/models/catalog";
import type { useOnboardingModels } from "../useOnboardingModels";

type Models = ReturnType<typeof useOnboardingModels>;

interface ModelProps {
  progress?: { index: number; count: number };
  models: Models;
  onBack?: () => void;
  /** The picked model (catalog id), once Continue is pressed. */
  onChoose: (modelId: string) => void;
}

/** Cards shown before "More models". */
const FIRST = 4;

const ClockIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);

const DownloadIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M12 4v11M7 10l5 5 5-5M5 20h14" />
  </svg>
);

const GlobeIcon = () => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);

const Check = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 24 24"
    fill="none"
    stroke="#fff"
    strokeWidth="3.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M5 12l5 5 9-10" />
  </svg>
);

/**
 * Diktera's model step, after the design sketch: a few plain cards that say
 * what each model is good at, how long you wait and how big it is, then
 * "More models" for the rest. Replaces Handy's grade table.
 */
export const Model: React.FC<ModelProps> = ({
  progress,
  models,
  onBack,
  onChoose,
}) => {
  const { t } = useTranslation();
  const { modelId, downloadId, set } = useOnboardingStore();
  const [showAll, setShowAll] = useState(false);
  const { picks, offered, grading } = models;

  const roleOf = new Map<string, PickRole>(
    picks.map((p) => [p.model.id, p.role]),
  );
  const pick = picks.find((p) => p.role === "pick") ?? picks[0];
  // Picks first, then the rest in the catalog's order.
  const ordered: CatalogModel[] = [
    ...picks.map((p) => p.model),
    ...offered.filter((m) => !roleOf.has(m.id)),
  ];
  const selectedId =
    modelId ?? downloadId ?? pick?.model.id ?? ordered[0]?.id ?? null;
  const selectedIndex = ordered.findIndex((m) => m.id === selectedId);
  const visible =
    showAll || selectedIndex >= FIRST ? ordered : ordered.slice(0, FIRST);
  const hidden = ordered.length - visible.length;

  const selectedModel = ordered.find((m) => m.id === selectedId);
  const selectedInfo = selectedModel && models.infoFor(selectedModel);

  const { description, coverage } = useModelText(grading.langs);

  const waitOf = (m: CatalogModel) => {
    const s = grading.wait(m);
    return s == null
      ? null
      : t("onboarding.diktera.model.wait", {
          seconds: Math.max(1, Math.round(s)),
        });
  };

  return (
    <OnboardingShell
      progress={progress}
      onBack={onBack}
      hint={t("onboarding.diktera.model.waitNote")}
      primary={
        <Button
          variant="primary"
          size="lg"
          disabled={!selectedId}
          onClick={() => selectedId && onChoose(selectedId)}
        >
          {selectedInfo?.is_downloaded
            ? t("onboarding.shell.continue")
            : t("onboarding.diktera.model.download")}
        </Button>
      }
    >
      <div className="flex h-full min-h-0 flex-col px-[28px] pt-[4px]">
        <h1 className="m-0 font-display text-[28px] font-semibold leading-[1.2] tracking-[-0.01em]">
          {t("onboarding.diktera.model.title")}
        </h1>
        <p className="mt-[6px] mb-[18px] text-[16px] leading-[1.5] text-ink-2">
          {t("onboarding.diktera.model.subtitle")}
        </p>
        <div
          role="radiogroup"
          aria-label={t("onboarding.diktera.model.title")}
          className="-mx-[6px] grid min-h-0 flex-1 grid-cols-2 content-start gap-[14px] overflow-y-auto px-[6px] pb-[12px]"
        >
          {visible.map((m) => {
            const info = models.infoFor(m);
            const selected = m.id === selectedId;
            const role = roleOf.get(m.id);
            const wait = waitOf(m);
            const cover = coverage(m);
            return (
              <button
                key={m.id}
                type="button"
                role="radio"
                aria-checked={selected}
                onClick={() => set({ modelId: m.id })}
                className={`flex cursor-pointer flex-col gap-[10px] rounded-[18px] bg-surface p-[18px] text-start text-text transition-shadow focus:outline-none focus-visible:ring-2 focus-visible:ring-logo-primary ${
                  selected
                    ? "border-[2.5px] border-logo-primary"
                    : "border-[1.5px] border-line m-[1px] hover:border-line-strong"
                }`}
              >
                <span className="flex w-full items-center justify-between gap-[8px]">
                  <span className="flex flex-wrap gap-[6px]">
                    {role && (
                      <span className="rounded-full bg-logo-primary/15 px-[10px] py-[3px] text-[12.5px] font-medium text-accent-ink">
                        {t(`onboarding.diktera.model.role.${role}`)}
                      </span>
                    )}
                    {info?.is_downloaded && (
                      <span className="rounded-full bg-moss-wash px-[10px] py-[3px] text-[12.5px] font-medium text-moss">
                        {t("onboarding.diktera.model.downloaded")}
                      </span>
                    )}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`flex size-[22px] shrink-0 items-center justify-center rounded-full ${
                      selected
                        ? "bg-background-ui"
                        : "border-2 border-line-strong"
                    }`}
                  >
                    {selected && <Check />}
                  </span>
                </span>
                <span className="flex flex-col gap-[3px]">
                  <span className="text-[18px] font-semibold leading-[1.3]">
                    {m.name}
                  </span>
                  {description(m) && (
                    <span className="line-clamp-2 text-[14px] leading-[1.5] text-ink-2">
                      {description(m)}
                    </span>
                  )}
                </span>
                <span className="mt-auto flex flex-wrap gap-x-[16px] gap-y-[4px] text-[14px] text-ink-2">
                  {wait && (
                    <span className="inline-flex items-center gap-[5px]">
                      <ClockIcon />
                      {wait}
                    </span>
                  )}
                  {info && (
                    <span className="inline-flex items-center gap-[5px]">
                      <DownloadIcon />
                      {formatModelSize(info.size_mb)}
                    </span>
                  )}
                  <span
                    className={`inline-flex items-center gap-[5px] ${
                      cover.kind === "some" ? "font-semibold text-text" : ""
                    }`}
                  >
                    <GlobeIcon />
                    {cover.label}
                  </span>
                </span>
              </button>
            );
          })}
          {hidden > 0 && (
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="col-span-2 cursor-pointer justify-self-start rounded-full px-[12px] py-[8px] text-[15px] font-medium text-accent-ink hover:bg-logo-primary/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-logo-primary"
            >
              {t("onboarding.diktera.model.more", { count: hidden })}
            </button>
          )}
        </div>
      </div>
    </OnboardingShell>
  );
};
