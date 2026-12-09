"use client";

import { useEffect, useCallback, useRef } from "react";
import { X } from "lucide-react";
import { cn } from "@/utils/cn";
import { IconButton } from "./IconButton";

/**
 * Modal/Dialog component with overlay and accessible keyboard support.
 */
export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  size = "md",
  className,
}) {
  const overlayRef = useRef(null);

  const SIZES = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-[calc(100vw-2rem)]",
  };

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === "Escape") onClose?.();
    },
    [onClose]
  );

  useEffect(() => {
    if (open) {
      document.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, handleKeyDown]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[var(--z-modal)]">
      <div
        ref={overlayRef}
        className="fixed inset-0 bg-[#1e1b18]/50 backdrop-blur-[3px] animate-fade-in"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-0 flex items-center justify-center p-4">
        <div
          role="dialog"
          aria-modal="true"
          aria-label={title}
          className={cn(
            "relative w-full rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-[var(--shadow-xl)]",
            "animate-fade-in max-h-[85vh] overflow-y-auto",
            SIZES[size],
            className
          )}
          onClick={(e) => e.stopPropagation()}
        >
          {(title || onClose) && (
            <div className="flex items-start justify-between border-b border-[var(--color-border)]/70 px-6 py-5">
              <div>
                {title && (
                  <h2 className="font-editorial text-xl font-semibold text-[var(--color-text-primary)]">
                    {title}
                  </h2>
                )}
                {description && (
                  <p className="mt-1 text-sm text-[var(--color-text-secondary)]">
                    {description}
                  </p>
                )}
              </div>
              {onClose && (
                <IconButton
                  icon={X}
                  label="Close dialog"
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="-mr-1.5 -mt-1 shrink-0"
                />
              )}
            </div>
          )}

          <div className="p-6">{children}</div>
        </div>
      </div>
    </div>
  );
}
