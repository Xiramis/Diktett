import { useTranslation } from "react-i18next";
import { modelMatchesLanguage } from "@handy-computer/models";
import { languageName } from "@/lib/constants/languages";
import type { CatalogModel } from "@/lib/models/catalog";

/**
 * Translated model descriptions, by catalog id. The catalogs' own text is
 * English (Handy's) or Swedish (kommun.json); this gives every UI language
 * its own words. Ids contain dots, so they map to plain i18n keys.
 */
const DESCRIPTION_KEYS: Record<string, string> = {
  "pianissimo-sv": "pianissimo",
  "kb-whisper-small": "kbSmall",
  "kb-whisper-base": "kbBase",
  "kb-whisper-medium": "kbMedium",
  "parakeet-tdt-0.6b-v3": "parakeetV3",
  "whisper-small": "whisperSmall",
  "whisper-large-v3-turbo": "whisperTurbo",
};

/** Languages named in running text are lower case in these UI languages. */
const LOWER_CASE_NAMES = ["sv", "da", "nb", "no", "fi", "fr", "es", "it", "pl"];

export type Coverage =
  /** One spoken language, or the model hears all of several. */
  | { kind: "all"; label: string }
  /** The model hears only some of the spoken languages. */
  | { kind: "some"; label: string };

export const useModelText = (spoken: string[]) => {
  const { t, i18n } = useTranslation();
  const ui = i18n.language;
  const lower = LOWER_CASE_NAMES.some((l) => ui.startsWith(l));
  const name = (code: string, inText: boolean) => {
    const n = languageName(code, ui);
    return inText && lower ? n.toLocaleLowerCase(ui) : n;
  };

  const description = (m: CatalogModel): string => {
    const key = DESCRIPTION_KEYS[m.id];
    return key
      ? t(`modelDescriptions.${key}`, { defaultValue: m.description ?? "" })
      : (m.description ?? "");
  };

  /** Which of the person's languages the model hears, in a few words. */
  const coverage = (m: CatalogModel): Coverage => {
    if (spoken.length < 2) {
      return {
        kind: "all",
        label:
          m.languages.length === 1
            ? name(m.languages[0], false)
            : t("onboarding.diktett.model.languages", {
                count: m.languages.length,
              }),
      };
    }
    const heard = spoken.filter((l) => modelMatchesLanguage(m, l));
    if (heard.length === spoken.length) {
      return {
        kind: "all",
        label:
          spoken.length > 3
            ? t("onboarding.diktett.model.allYours")
            : spoken.map((l, i) => name(l, i > 0)).join(" + "),
      };
    }
    return {
      kind: "some",
      label: t("onboarding.diktett.model.only", {
        languages: heard.map((l) => name(l, true)).join(" + "),
      }),
    };
  };

  return { description, coverage };
};
