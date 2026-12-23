import React, { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { listen } from "@tauri-apps/api/event";
import { openUrl } from "@tauri-apps/plugin-opener";
import { commands, type NewVersion } from "@/bindings";
import { useSettings } from "../../hooks/useSettings";

const CHECK_INTERVAL_MS = 24 * 60 * 60 * 1000;
const RESULT_SHOWN_MS = 4000;

type Status = "idle" | "checking" | "upToDate" | "failed";

/**
 * Footer line about new versions. Shows nothing, and asks GitHub nothing,
 * unless the user has turned the notice on. It only links to the release page:
 * Diktett never downloads or installs an update by itself.
 */
const UpdateChecker: React.FC = () => {
  const { t } = useTranslation();
  const { settings, updateChecksLocked } = useSettings();
  const enabled =
    (settings?.update_notice_enabled ?? false) && updateChecksLocked === false;

  const [status, setStatus] = useState<Status>("idle");
  const [newVersion, setNewVersion] = useState<NewVersion | null>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>();

  const check = useCallback(async (manual: boolean) => {
    clearTimeout(resetTimer.current);
    setStatus("checking");
    const result = await commands.checkForNewVersion();
    if (result.status === "ok") {
      setNewVersion(result.data);
    } else {
      console.warn("Failed to check for a new version:", result.error);
    }
    // Only a check the user asked for reports "nothing new" or a failure.
    if (!manual || (result.status === "ok" && result.data)) {
      setStatus("idle");
      return;
    }
    setStatus(result.status === "ok" ? "upToDate" : "failed");
    resetTimer.current = setTimeout(() => setStatus("idle"), RESULT_SHOWN_MS);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    void check(false);
    const interval = setInterval(() => void check(false), CHECK_INTERVAL_MS);
    const unlisten = listen("check-for-updates", () => void check(true));

    return () => {
      clearInterval(interval);
      clearTimeout(resetTimer.current);
      setStatus("idle");
      setNewVersion(null);
      unlisten.then((fn) => fn());
    };
  }, [enabled, check]);

  if (!enabled) return null;

  const statusText = {
    checking: t("footer.checkingUpdates"),
    upToDate: t("footer.upToDate"),
    failed: t("footer.checkFailed"),
  };

  return (
    <>
      {newVersion ? (
        <button
          onClick={() => openUrl(newVersion.url).catch(console.error)}
          className="font-medium text-logo-primary transition-colors"
        >
          {t("footer.newVersion", { version: newVersion.version })}
        </button>
      ) : status === "idle" ? (
        <button
          onClick={() => void check(true)}
          className="text-ink-2 transition-colors hover:text-text"
        >
          {t("footer.checkForUpdates")}
        </button>
      ) : (
        <span className="text-ink-2">{statusText[status]}</span>
      )}
      <span>•</span>
    </>
  );
};

export default UpdateChecker;
