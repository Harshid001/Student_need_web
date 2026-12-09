import { forwardRef } from "react";
import { Loader2 } from "lucide-react";
import { cn } from "@/utils/cn";

const VARIANTS = {
  primary:
    "bg-[var(--color-primary)] text-[var(--color-text-inverse)] hover:bg-[var(--color-primary-hover)] shadow-[var(--shadow-sm)]",
  ink:
    "bg-[var(--color-ink)] text-[var(--color-text-inverse)] hover:bg-[var(--color-ink-hover)] shadow-[var(--shadow-sm)]",
  secondary:
    "bg-[var(--color-bg-secondary)] text-[var(--color-text-primary)] hover:bg-[var(--color-border)]",
  outline:
    "border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-primary)] hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-secondary)]/60",
  ghost:
    "bg-transparent text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)]/70 hover:text-[var(--color-text-primary)]",
  accent:
    "bg-[var(--color-accent)] text-[var(--color-ink)] hover:bg-[var(--color-accent-hover)] shadow-[var(--shadow-sm)] font-semibold",
  danger:
    "bg-[var(--color-error)] text-white hover:bg-[#a12a2a] shadow-[var(--shadow-sm)]",
  success:
    "bg-[var(--color-success)] text-white hover:bg-[#1c5539] shadow-[var(--shadow-sm)]",
};

const SIZES = {
  xs: "h-8 px-2.5 text-xs gap-1 rounded-lg",
  sm: "h-9 px-3.5 text-sm gap-1.5 rounded-xl",
  md: "h-10.5 px-4.5 text-sm gap-2 rounded-xl",
  lg: "h-12 px-6 text-base gap-2 rounded-xl",
  xl: "h-14 px-8 text-base gap-2.5 rounded-2xl font-semibold",
};

/**
 * Versatile Button component with editorial styling, variants, and sizes.
 */
export const Button = forwardRef(function Button(
  {
    children,
    variant = "primary",
    size = "md",
    className,
    disabled,
    loading,
    icon: Icon,
    iconRight: IconRight,
    fullWidth,
    as: Tag = "button",
    ...props
  },
  ref
) {
  const isDisabled = disabled || loading;

  return (
    <Tag
      ref={ref}
      className={cn(
        "inline-flex items-center justify-center font-semibold tracking-tight transition-all duration-200 cursor-pointer select-none",
        "active:scale-[0.98]",
        VARIANTS[variant] ?? VARIANTS.primary,
        SIZES[size] ?? SIZES.md,
        fullWidth && "w-full",
        isDisabled && "opacity-50 pointer-events-none cursor-not-allowed",
        className
      )}
      disabled={Tag === "button" ? isDisabled : undefined}
      aria-disabled={isDisabled || undefined}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
      ) : Icon ? (
        <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
      ) : null}
      {children}
      {IconRight && !loading && (
        <IconRight className="h-4 w-4 shrink-0" aria-hidden="true" />
      )}
    </Tag>
  );
});
