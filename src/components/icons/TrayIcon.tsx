/** Diktera's tray icon, matching src-tauri/resources/tray_*.png; uses currentColor like a macOS template image. */
type TrayIconState = "idle" | "recording" | "transcribing";

const BUBBLE =
  "M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z";

const TrayIcon = ({
  state,
  size,
}: {
  state: TrayIconState;
  size: number | string;
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path d={BUBBLE} fill={state === "recording" ? "currentColor" : "none"} />
    {state === "idle" && <path d="M12 8v6M10.5 8h3M10.5 14h3" />}
    {state === "transcribing" && (
      <g fill="currentColor" stroke="none">
        <circle cx="8" cy="11" r="1.3" />
        <circle cx="12" cy="11" r="1.3" />
        <circle cx="16" cy="11" r="1.3" />
      </g>
    )}
  </svg>
);

export default TrayIcon;
