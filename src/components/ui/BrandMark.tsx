interface BrandMarkProps {
  variant?: "light" | "dark";
  showTagline?: boolean;
  className?: string;
}

export function BrandMark({
  variant = "light",
  showTagline = false,
  className = "",
}: BrandMarkProps) {
  const strokePrimary = variant === "light" ? "#FFFFFF" : "#102B46";
  const textPrimary = variant === "light" ? "text-white" : "text-zentrix-navy";
  const textSecondary =
    variant === "light" ? "text-white/60" : "text-zentrix-slate/70";

  return (
    <span className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width="36"
        height="36"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer architectural hexagonal frame */}
        <path
          d="M18 2L32 10V26L18 34L4 26V10L18 2Z"
          stroke={strokePrimary}
          strokeOpacity="0.28"
          strokeWidth="1.25"
        />
        {/* Engineered Z structural vector */}
        <path
          d="M11.5 11.5H24.5L11.5 24.5H24.5"
          stroke={strokePrimary}
          strokeWidth="2.1"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
        {/* Electric blue architectural axis */}
        <path
          d="M18 6V11.5M18 24.5V30"
          stroke="#318CE7"
          strokeWidth="1.4"
          strokeLinecap="square"
        />
        {/* Precision gold focal node */}
        <rect
          x="16.25"
          y="16.25"
          width="3.5"
          height="3.5"
          transform="rotate(45 18 18)"
          fill="#C6A45C"
        />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-bold tracking-[0.22em] ${textPrimary}`}
        >
          ZENTRIX
        </span>
        {showTagline ? (
          <span
            className={`mt-1 font-mono text-[9px] uppercase tracking-[0.24em] ${textSecondary}`}
          >
            Engineering Beyond Limits
          </span>
        ) : null}
      </span>
    </span>
  );
}
