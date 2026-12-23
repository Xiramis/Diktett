import AppLetter from "./AppLetter";

/**
 * Diktett's logo: the letter from the app icon on the palette's accent, then
 * the name. Kept under Handy's component name so callers needn't change.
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
      <g className="text-white">
        <AppLetter transform="translate(0 4)" />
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
