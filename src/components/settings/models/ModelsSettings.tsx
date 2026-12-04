import React from "react";
import { useTranslation } from "react-i18next";
import { Trash2 } from "lucide-react";
import { useModelStore } from "@/stores/modelStore";
import { useSettings } from "@/hooks/useSettings";
import { useModelCatalog } from "@/hooks/useModelCatalog";
import { downloadStateOf } from "@/lib/models/downloadState";
import { formatModelSize } from "@/lib/utils/format";
import { languageName } from "@/lib/constants/languages";
import type { CatalogModel, PickRole } from "@/lib/models/catalog";
import type { ModelInfo } from "@/bindings";
import { useModelText } from "@/lib/models/modelText";
import { Button } from "@/components/ui/Button";
import RetiredModelsNotice from "./RetiredModelsNotice";

interface ModelsSettingsProps {
  /** Where the languages are changed (General). */
  onChangeLanguages?: () => void;
}

const Fact: React.FC<{ icon: React.ReactNode; children: React.ReactNode }> = ({
  icon,
  children,
}) => (
  <span className="inline-flex items-center gap-[5px]">
    {icon}
    {children}
  </span>
);

const svg = (d: string) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);
const CLOCK = svg("M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3 2");
const DOWNLOAD = svg("M12 4v11M7 10l5 5 5-5M5 20h14");
const GLOBE = svg(
  "M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18",
);

/**
 * Diktett's voice model page, after the design sketch: one card per model
 * with what it's good at, the wait, the size and its languages, and plain
 * actions (Download, Use, Remove). Handy's table stays in ModelsTableSettings.
 */
export const ModelsSettings: React.FC<ModelsSettingsProps> = ({
  onChangeLanguages,
}) => {
  const { t, i18n } = useTranslation();
  const { getSetting } = useSettings();
  const spoken = getSetting("spoken_languages");
  const languages = spoken && spoken.length ? spoken : ["sv"];
  const { offered, picks, grading, infoFor } = useModelCatalog(languages);
  const store = useModelStore();
  const {
    loading,
    currentModel,
    models,
    selectModel,
    downloadModel,
    cancelDownload,
    deleteModel,
  } = store;

  if (loading) {
    return (
      <div className="flex w-full max-w-3xl items-center justify-center py-16">
        <div className="size-8 animate-spin rounded-full border-2 border-logo-primary border-t-transparent" />
      </div>
    );
  }

  const roleOf = new Map<string, PickRole>(
    picks.map((p) => [p.model.id, p.role]),
  );
  // In use first, then downloaded, then the picks, then the rest.
  const rank = (m: CatalogModel) => {
    const info = infoFor(m);
    if (info?.id === currentModel) return 0;
    if (info?.is_downloaded) return 1;
    if (roleOf.has(m.id)) return 2;
    return 3;
  };
  const ordered = offered
    .map((m, i) => ({ m, i }))
    .sort((a, b) => rank(a.m) - rank(b.m) || a.i - b.i)
    .map(({ m }) => m);

  // Downloaded models outside the list (custom or older files).
  const offeredIds = new Set(
    offered.map((m) => infoFor(m)?.id).filter(Boolean),
  );
  const others = models.filter(
    (m: ModelInfo) => m.is_downloaded && !offeredIds.has(m.id),
  );

  const { description, coverage } = useModelText(grading.langs);

  const actions = (info: ModelInfo) => {
    const state = downloadStateOf(store, info.id);
    if (state.state === "downloading")
      return (
        <div className="flex items-center gap-[10px]">
          <span className="text-[14px] tabular-nums text-ink-2">
            {Math.min(99, Math.floor(state.progress * 100))}%
          </span>
          <Button variant="outline" onClick={() => cancelDownload(info.id)}>
            {t("settings.voiceModels.cancel")}
          </Button>
        </div>
      );
    if (state.state === "checking")
      return (
        <span className="text-[14px] text-ink-2">
          {t("settings.voiceModels.checking")}
        </span>
      );
    if (info.id === currentModel)
      return (
        <span className="rounded-full bg-moss-wash px-[12px] py-[5px] text-[13.5px] font-medium text-moss">
          {t("settings.voiceModels.inUse")}
        </span>
      );
    if (info.is_downloaded)
      return (
        <div className="flex items-center gap-[6px]">
          <button
            type="button"
            onClick={() => deleteModel(info.id)}
            aria-label={t("settings.voiceModels.remove", { model: info.name })}
            title={t("settings.voiceModels.remove", { model: info.name })}
            className="grid size-[36px] cursor-pointer place-items-center rounded-full text-ink-2 hover:bg-error-wash hover:text-error focus:outline-none focus-visible:ring-2 focus-visible:ring-logo-primary"
          >
            <Trash2 size={17} aria-hidden="true" />
          </button>
          <Button variant="primary" onClick={() => selectModel(info.id)}>
            {t("settings.voiceModels.use")}
          </Button>
        </div>
      );
    return (
      <Button variant="outline" onClick={() => downloadModel(info.id)}>
        {t("settings.voiceModels.download")}
      </Button>
    );
  };

  return (
    <div className="flex w-full max-w-3xl flex-col gap-[18px]">
      <RetiredModelsNotice />
      <p className="m-0 px-[4px] text-[15px] leading-[1.6] text-ink-2">
        {t("settings.voiceModels.intro", {
          languages: languages
            .map((l) => languageName(l, i18n.language))
            .join(", "),
        })}{" "}
        {onChangeLanguages && (
          <button
            type="button"
            onClick={onChangeLanguages}
            className="cursor-pointer font-medium text-accent-ink underline-offset-2 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-logo-primary"
          >
            {t("settings.voiceModels.changeLanguages")}
          </button>
        )}
      </p>
      <div className="flex flex-col gap-[12px]">
        {ordered.map((m) => {
          const info = infoFor(m);
          if (!info) return null;
          const role = roleOf.get(m.id);
          const wait = grading.wait(m);
          const inUse = info.id === currentModel;
          return (
            <div
              key={m.id}
              className={`flex items-center gap-[18px] rounded-[18px] bg-surface px-[20px] py-[16px] ${
                inUse
                  ? "border-[2px] border-logo-primary"
                  : "m-[0.5px] border-[1.5px] border-line"
              }`}
            >
              <div className="flex min-w-0 flex-1 flex-col gap-[6px]">
                <div className="flex flex-wrap items-center gap-[8px]">
                  <span className="text-[17px] font-semibold">{m.name}</span>
                  {role && (
                    <span className="rounded-full bg-logo-primary/15 px-[9px] py-[2px] text-[12.5px] font-medium text-accent-ink">
                      {t(`onboarding.diktett.model.role.${role}`)}
                    </span>
                  )}
                </div>
                {description(m) && (
                  <span className="text-[14px] leading-[1.5] text-ink-2">
                    {description(m)}
                  </span>
                )}
                <span className="flex flex-wrap gap-x-[16px] gap-y-[4px] text-[13.5px] text-ink-2">
                  {wait != null && (
                    <Fact icon={CLOCK}>
                      {t("onboarding.diktett.model.wait", {
                        seconds: Math.max(1, Math.round(wait)),
                      })}
                    </Fact>
                  )}
                  <Fact icon={DOWNLOAD}>{formatModelSize(info.size_mb)}</Fact>
                  <Fact icon={GLOBE}>
                    <span
                      className={
                        coverage(m).kind === "some"
                          ? "font-semibold text-text"
                          : undefined
                      }
                    >
                      {coverage(m).label}
                    </span>
                  </Fact>
                </span>
              </div>
              <div className="shrink-0">{actions(info)}</div>
            </div>
          );
        })}
        {others.map((info: ModelInfo) => (
          <div
            key={info.id}
            className={`flex items-center gap-[18px] rounded-[18px] bg-surface px-[20px] py-[16px] ${
              info.id === currentModel
                ? "border-[2px] border-logo-primary"
                : "m-[0.5px] border-[1.5px] border-line"
            }`}
          >
            <div className="flex min-w-0 flex-1 flex-col gap-[4px]">
              <span className="text-[17px] font-semibold">{info.name}</span>
              <span className="text-[13.5px] text-ink-2">
                {t("settings.voiceModels.own")} ·{" "}
                {formatModelSize(info.size_mb)}
              </span>
            </div>
            <div className="shrink-0">{actions(info)}</div>
          </div>
        ))}
      </div>
      <p className="m-0 px-[4px] text-[13px] text-ink-3">
        {t("onboarding.diktett.model.waitNote")}
      </p>
    </div>
  );
};
