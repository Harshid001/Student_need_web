import { cn } from "@/utils/cn";

/**
 * Section heading component for consistent editorial page section titles.
 */
export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  action,
  className,
  as: Tag = "h2",
  size = "md",
}) {
  const sizes = {
    sm: "text-xl sm:text-2xl",
    md: "text-2xl sm:text-3xl",
    lg: "text-3xl sm:text-4xl",
    xl: "text-4xl sm:text-5xl",
  };

  return (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-6",
        className
      )}
    >
      <div>
        {eyebrow && (
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[var(--color-primary)]">
            {eyebrow}
          </p>
        )}
        <Tag
          className={cn(
            "font-editorial font-semibold tracking-tight text-[var(--color-text-primary)]",
            sizes[size] ?? sizes.md
          )}
        >
          {title}
        </Tag>
        {subtitle && (
          <p className="mt-1.5 max-w-2xl text-sm text-[var(--color-text-secondary)] sm:text-base">
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}
