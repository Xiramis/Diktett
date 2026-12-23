const REPO_URL = "https://github.com/Xiramis/Diktett";

/** A section of Diktett's help page, in Swedish or English. */
export const helpUrl = (
  language: string,
  section: "secure-input" | "linux",
): string =>
  `${REPO_URL}/blob/main/docs/${language.startsWith("sv") ? "hjalp" : "help"}.md#${section}`;
