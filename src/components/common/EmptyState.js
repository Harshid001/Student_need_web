import { PackageOpen } from "lucide-react";
import { cn } from "@/utils/cn";
import { Button } from "./Button";

/**
 * Empty state component for when there is no data to display.
 */
export function EmptyState({
  icon: Icon = PackageOpen,
  title = "No items found",
  description,
  action,
  actionLabel = "Get started",
  className,
}) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center px-6 py-16 text-center",
        className
      )}
    >
      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-warm-tint)] text-[var(--color-primary)]">
        <Icon className="h-7 w-7" aria-hidden="true" />
      </div>
      <h3 className="font-editorial text-xl font-semibold text-[var(--color-text-primary)]">
        {title}
      </h3>
      {description && (
        <p className="mt-2 max-w-md text-sm leading-relaxed text-[var(--color-text-secondary)]">
          {description}
        </p>
      )}
      {action && (
        <div className="mt-6">
          <Button variant="primary" onClick={action}>
            {actionLabel}
          </Button>
        </div>
      )}
    </div>
  );
}
