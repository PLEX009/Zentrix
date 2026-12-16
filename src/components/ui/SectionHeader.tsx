interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  theme?: "light" | "dark";
  align?: "left" | "split";
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  theme = "light",
  align = "left",
}: SectionHeaderProps) {
  const isDark = theme === "dark";

  return (
    <div
      className={
        align === "split"
          ? "grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end"
          : "max-w-3xl"
      }
    >
      <div className={align === "split" ? "lg:col-span-7" : ""}>
        <div className="mb-5 flex items-center gap-3">
          <span className="font-mono text-xs font-medium tracking-[0.2em] text-zentrix-gold">
            {index}
          </span>
          <span
            className="h-px w-8 bg-zentrix-gold/70"
            aria-hidden="true"
          />
          <span
            className={`font-mono text-[11px] font-medium uppercase tracking-[0.22em] ${
              isDark ? "text-white/65" : "text-zentrix-blue"
            }`}
          >
            {eyebrow}
          </span>
        </div>

        <h2
          className={`font-display text-3xl font-semibold tracking-[-0.025em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1] ${
            isDark ? "text-white" : "text-zentrix-navy"
          }`}
        >
          {title}
        </h2>
      </div>

      {description ? (
        <div className={align === "split" ? "lg:col-span-5 lg:pb-1" : "mt-5"}>
          <p
            className={`text-base leading-relaxed sm:text-[1.0625rem] ${
              isDark ? "text-white/75" : "text-zentrix-slate/85"
            }`}
          >
            {description}
          </p>
        </div>
      ) : null}
    </div>
  );
}
