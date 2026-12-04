/**
 * Diktett's logo: the speech-bubble mark in the palette's accent, then the
 * name. Kept under Handy's component name so callers needn't change.
 */
/** The product name, a brand mark rather than translatable copy. */
const APP_NAME = "Diktett";

const HandyTextLogo = ({
  width,
  height,
  className,
}: {
  width?: number;
  height?: number;
  className?: string;
}) => {
  return (
    <svg
      width={width}
      height={height}
      className={className}
      viewBox="0 0 300 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label={APP_NAME}
    >
      <rect
        x="0"
        y="4"
        width="72"
        height="72"
        rx="18"
        style={{ fill: "var(--color-logo-primary)" }}
      />
      <g
        transform="translate(9 13) scale(2.25)"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M4 5h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-9l-5 4v-4H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z" />
        <path d="M12 8v6M10.5 8h3M10.5 14h3" />
      </g>
      <text
        x="90"
        y="56"
        style={{
          fill: "var(--color-text)",
          fontFamily: "var(--font-sans)",
          fontSize: "46px",
          fontWeight: 600,
          letterSpacing: "-0.5px",
        }}
      >
        {APP_NAME}
      </text>
    </svg>
  );
};

export default HandyTextLogo;
