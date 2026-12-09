import { forwardRef } from "react";
import { cn } from "@/utils/cn";

/**
 * Input component with label, helper text, and error state.
 */
export const Input = forwardRef(function Input(
  {
    label,
    error,
    helperText,
    icon: Icon,
    className,
    wrapperClassName,
    id,
    disabled,
    required,
    ...props
  },
  ref
) {
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className={cn("space-y-1.5", wrapperClassName)}>
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-[var(--color-text-primary)]"
        >
          {label}
          {required && <span className="ml-0.5 text-[var(--color-error)]">*</span>}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5">
            <Icon className="h-4 w-4 text-[var(--color-text-muted)]" aria-hidden="true" />
          </div>
        )}
        <input
          ref={ref}
          id={inputId}
          disabled={disabled}
          required={required}
          className={cn(
            "block w-full rounded-xl border bg-[var(--color-bg-card)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)]",
            "placeholder:text-[var(--color-text-muted)]",
            "transition-all duration-150",
            "focus:outline-none focus:ring-3 focus:ring-[var(--color-primary)]/18 focus:border-[var(--color-border-focus)]",
            error
              ? "border-[var(--color-error)] focus:ring-[var(--color-error)]/18"
              : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]",
            Icon && "pl-10",
            disabled && "opacity-50 cursor-not-allowed bg-[var(--color-bg-secondary)]",
            className
          )}
          {...props}
        />
      </div>
      {(error || helperText) && (
        <p
          className={cn(
            "text-xs",
            error ? "text-[var(--color-error)]" : "text-[var(--color-text-muted)]"
          )}
        >
          {error || helperText}
        </p>
      )}
    </div>
  );
});
