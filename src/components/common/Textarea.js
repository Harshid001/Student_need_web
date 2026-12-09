import { forwardRef } from "react";
import { cn } from "@/utils/cn";

/**
 * Textarea component with label, helper text, and error state.
 */
export const Textarea = forwardRef(function Textarea(
  {
    label,
    error,
    helperText,
    className,
    wrapperClassName,
    id,
    disabled,
    required,
    rows = 4,
    ...props
  },
  ref
) {
  const textareaId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);

  return (
    <div className={cn("space-y-1.5", wrapperClassName)}>
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-[var(--color-text-primary)]"
        >
          {label}
          {required && <span className="ml-0.5 text-[var(--color-error)]">*</span>}
        </label>
      )}
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        disabled={disabled}
        required={required}
        className={cn(
          "block w-full rounded-xl border bg-[var(--color-bg-card)] px-3.5 py-2.5 text-sm text-[var(--color-text-primary)] resize-y",
          "placeholder:text-[var(--color-text-muted)]",
          "transition-all duration-150",
          "focus:outline-none focus:ring-3 focus:ring-[var(--color-primary)]/18 focus:border-[var(--color-border-focus)]",
          error
            ? "border-[var(--color-error)] focus:ring-[var(--color-error)]/18"
            : "border-[var(--color-border)] hover:border-[var(--color-border-hover)]",
          disabled && "opacity-50 cursor-not-allowed bg-[var(--color-bg-secondary)]",
          className
        )}
        {...props}
      />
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
