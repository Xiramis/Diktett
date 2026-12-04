import React, { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "../../ui/Button";
import { Radio } from "../../ui/Radio";
import {
  LanguageOptions,
  LanguageSearchField,
  useLanguagePicker,
} from "../../shared/LanguagePicker";
import HandyTextLogo from "../../icons/HandyTextLogo";
import { OnboardingShell } from "../OnboardingShell";
import { AppLanguageMenu } from "../AppLanguageMenu";
import { useOnboardingStore } from "../onboardingStore";
import { CHINESE_SCRIPTS, isChinese } from "@/lib/utils/languageSuggestions";
import { CURATED_ASR, isWeakLanguage } from "@/lib/models/catalog";
import { modelMatchesLanguage } from "@handy-computer/models";
import { getSupportedLanguage } from "@/i18n";
import { languageList } from "@/lib/constants/languages";
import { useSettings } from "@/hooks/useSettings";

interface WelcomeProps {
  progress: { index: number; count: number };
  onContinue: () => void;
}

/** Screen 1: greeting, spoken languages, and Chinese script. */
export const Welcome: React.FC<WelcomeProps> = ({ progress, onContinue }) => {
  const { t, i18n } = useTranslation();
  const { updateSetting } = useSettings();
  const { languages, script, modelId, preview, set } = useOnboardingStore();
  const picker = useLanguagePicker({
    languages,
    onChange: (next) => {
      // A model picked for other languages no longer counts as the pick.
      const picked = CURATED_ASR.find((m) => m.id === modelId);
      const stillFits =
        !picked || next.every((l) => modelMatchesLanguage(picked, l));
      set({
        languages: next,
        ...(stillFits ? {} : { modelId: null }),
      });
    },
  });
  useEffect(() => {
    const id = setTimeout(
      () => picker.inputRef.current?.focus({ preventScroll: true }),
      50,
    );
    return () => clearTimeout(id);
  }, []);

  const ui = i18n.language;
  const chinese = languages.filter(isChinese);
  const weak = languages.filter(isWeakLanguage);

  const hint = !languages.length
    ? t("onboarding.welcome.hint.pickOne")
    : weak.length
      ? t("onboarding.welcome.hint.weak", {
          count: weak.length,
          languages: languageList(weak, ui),
        })
      : "";

  // What the menus are in right now (a preview never writes the setting).
  const uiLanguage = getSupportedLanguage(ui) || "en";
  const changeUiLanguage = (code: string) => {
    i18n.changeLanguage(code);
    if (!preview) updateSetting("app_language", code);
  };

  return (
    <OnboardingShell
      progress={progress}
      pill={<AppLanguageMenu value={uiLanguage} onChange={changeUiLanguage} />}
      hint={hint}
      hintTone={weak.length ? "warning" : "quiet"}
      primary={
        <Button
          variant="primary"
          size="lg"
          disabled={!languages.length}
          onClick={onContinue}
        >
          {t("onboarding.shell.continue")}
        </Button>
      }
    >
      <div className="grid h-full min-h-0 grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] gap-[32px] px-[28px] pt-[4px] pb-[4px] text-start">
        <div className="flex min-h-0 flex-col justify-center gap-[18px]">
          <HandyTextLogo width={150} className="block" />
          <h1 className="m-0 whitespace-pre-line font-display text-[34px] font-semibold leading-[1.2] tracking-[-0.01em]">
            {t("onboarding.diktett.welcome.title")}
          </h1>
          <p className="m-0 text-[16.5px] leading-[1.6] text-ink-2">
            {t("onboarding.diktett.welcome.body")}
          </p>
          <div className="flex items-center gap-[10px] rounded-[14px] bg-logo-primary/12 px-[14px] py-[12px] text-[14.5px] leading-[1.4]">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
              className="shrink-0 text-accent-ink"
            >
              <rect x="5" y="11" width="14" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 0 1 8 0v4" />
            </svg>
            {t("onboarding.diktett.welcome.private")}
          </div>
        </div>

        <div className="flex min-h-0 flex-col">
          <p className="mt-[8px] mb-[2px] text-[17px] font-semibold">
            {t("onboarding.diktett.welcome.languagesTitle")}
          </p>
          <p className="mt-0 mb-[12px] text-[14px] leading-[1.5] text-ink-2">
            {t("onboarding.diktett.welcome.languagesSub")}
          </p>
          <div className="flex min-h-0 w-full flex-1 flex-col overflow-hidden rounded-[18px] border-[1.5px] border-line bg-surface">
            <LanguageSearchField
              picker={picker}
              className="border-b border-line"
              inputClassName="min-w-[120px] text-body"
            />
            <div
              role="group"
              aria-label={t("onboarding.welcome.languagesLabel")}
              className="grid min-h-0 flex-1 grid-cols-2 content-start gap-[2px] overflow-y-auto p-[6px] pb-[14px] text-start [mask-image:linear-gradient(to_bottom,black_calc(100%-40px),transparent_calc(100%-6px))]"
            >
              <LanguageOptions
                picker={picker}
                noMatch={t("onboarding.welcome.noMatch", {
                  query: picker.query,
                })}
                emptyClassName="p-[24px]"
              />
            </div>
          </div>

          {chinese.length > 0 && (
            <div className="w-full animate-rise pt-[12px] text-start">
              <p className="mt-0 mb-[8px] text-small font-semibold text-text">
                {t("onboarding.welcome.chinese.question", {
                  languages: languageList(chinese, ui),
                })}
              </p>
              <div
                role="radiogroup"
                aria-label={t("onboarding.welcome.chinese.label")}
                className="flex flex-wrap gap-[8px]"
              >
                {CHINESE_SCRIPTS.map((s) => {
                  const picked = script === s.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      role="radio"
                      aria-checked={picked}
                      onClick={() => set({ script: s.id })}
                      className={`inline-flex h-[34px] cursor-pointer items-center gap-[8px] rounded-control border-[1.5px] bg-background ps-[10px] pe-[14px] text-small font-semibold text-text ${
                        picked
                          ? "border-plum-pick"
                          : "border-line-strong hover:border-ink-3"
                      }`}
                    >
                      <Radio checked={picked} />
                      <span>
                        <span lang={s.lang} className="font-cjk-subset">
                          {s.native}
                        </span>{" "}
                        {t(`onboarding.welcome.chinese.${s.id}`)}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </OnboardingShell>
  );
};
