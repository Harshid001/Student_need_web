import { cn } from "@/utils/cn";

const VARIANTS = {
  default: "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)]",
  primary: "bg-[var(--color-ink)] text-[var(--color-text-inverse)]",
  terracotta: "bg-[var(--color-primary-soft)] text-[var(--color-primary-hover)] font-semibold",
  accent: "bg-[var(--color-accent)] text-[var(--color-ink)] font-semibold",
  success: "bg-[var(--color-success-bg)] text-[var(--color-success)]",
  warning: "bg-[var(--color-warning-bg)] text-[var(--color-warning)]",
  error: "bg-[var(--color-error-bg)] text-[var(--color-error)]",
  info: "bg-[var(--color-info-bg)] text-[var(--color-info)]",
  outline:
    "bg-[var(--color-bg-card)] border border-[var(--color-border)] text-[var(--color-text-secondary)]",
};

const SIZES = {
  sm: "px-2.5 py-0.5 text-[11px]",
  md: "px-3 py-1 text-xs",
  lg: "px-3.5 py-1.5 text-sm",
};

/**
 * Badge component for status indicators, labels, and tags.
 */
export function Badge({
  children,
  variant = "default",
  size = "md",
  icon: Icon,
  dot,
  className,
  ...props
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium whitespace-nowrap",
        VARIANTS[variant] ?? VARIANTS.default,
        SIZES[size] ?? SIZES.md,
        className
      )}
      {...props}
    >
      {dot && (
        <span
          className={cn(
            "h-1.5 w-1.5 rounded-full",
            variant === "success" && "bg-[var(--color-success)]",
            variant === "warning" && "bg-[var(--color-warning)]",
            variant === "error" && "bg-[var(--color-error)]",
            variant === "info" && "bg-[var(--color-info)]",
            variant === "default" && "bg-[var(--color-text-muted)]",
            variant === "primary" && "bg-[var(--color-accent)]",
            variant === "terracotta" && "bg-[var(--color-primary)]",
            variant === "accent" && "bg-[var(--color-ink)]"
          )}
        />
      )}
      {Icon && <Icon className="h-3 w-3 shrink-0" aria-hidden="true" />}
      {children}
    </span>
  );
}
