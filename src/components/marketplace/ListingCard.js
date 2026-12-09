import Image from "next/image";
import Link from "next/link";
import { MapPin, Repeat2 } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { PriceDisplay } from "@/components/marketplace/PriceDisplay";
import { ProductConditionBadge } from "@/components/marketplace/ProductConditionBadge";
import { ListingStatusBadge } from "@/components/marketplace/ListingStatusBadge";
import { formatListedDate, formatListedDateLong } from "@/lib/format";
import { cn } from "@/utils/cn";

function sellerInitials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2);
  return parts.map((part) => part[0]?.toUpperCase()).join("") || "CC";
}

/**
 * Marketplace product card. Renders a listing summary and links to its detail page.
 */
export function ListingCard({ listing, priority = false, className }) {
  const cover = listing.images?.[0];
  const isExchange = listing.listingType === "Exchange";
  const isFree = listing.listingType === "Free";

  return (
    <Link
      href={`/product/${listing._id}`}
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-2xl border border-[var(--color-border)]",
        "bg-[var(--color-bg-card)] shadow-[var(--shadow-card)] transition-all duration-200",
        "hover:-translate-y-0.5 hover:border-[var(--color-border-hover)] hover:shadow-[var(--shadow-card-hover)] cursor-pointer",
        className
      )}
    >
      <div className="relative aspect-4/3 overflow-hidden bg-[var(--color-bg-secondary)]">
        {cover ? (
          <Image
            src={cover}
            alt={listing.name}
            fill
            priority={priority}
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-[var(--color-text-muted)]">
            No photo
          </div>
        )}

        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1e1b18]/30 to-transparent" />

        <div className="absolute left-3 top-3 flex flex-wrap items-center gap-1.5">
          {isFree && (
            <Badge variant="accent" size="sm">
              Free
            </Badge>
          )}
          {isExchange && (
            <Badge variant="primary" size="sm" icon={Repeat2}>
              Swap
            </Badge>
          )}
          {listing.status !== "Available" && (
            <ListingStatusBadge status={listing.status} size="sm" />
          )}
        </div>

        <span className="absolute bottom-2.5 left-3 rounded-full bg-[var(--color-bg-card)]/92 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-ink)] backdrop-blur-sm">
          {listing.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center justify-between gap-2 text-[11px] font-medium text-[var(--color-text-muted)]">
          {listing.location ? (
            <span className="inline-flex min-w-0 items-center gap-1">
              <MapPin className="h-3 w-3 shrink-0 text-[var(--color-primary)]" aria-hidden="true" />
              <span className="truncate">{listing.location}</span>
            </span>
          ) : (
            <span>Campus-wide</span>
          )}
          <time
            dateTime={listing.createdAt ?? undefined}
            title={`Listed ${formatListedDateLong(listing.createdAt)}`}
            className="shrink-0"
          >
            {formatListedDate(listing.createdAt)}
          </time>
        </div>

        <h3 className="mt-2 line-clamp-2 font-sans text-[15px] font-semibold leading-snug text-[var(--color-text-primary)] transition-colors duration-150 group-hover:text-[var(--color-primary)]">
          {listing.name}
        </h3>

        <div className="mt-auto flex items-center justify-between gap-2 pt-3.5">
          {isExchange ? (
            <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--color-primary)]">
              <Repeat2 className="h-4 w-4" aria-hidden="true" />
              Open to swap
            </span>
          ) : (
            <PriceDisplay price={isFree ? 0 : listing.price} size="md" />
          )}
          <ProductConditionBadge condition={listing.condition} size="sm" />
        </div>

        <div className="mt-3.5 flex items-center gap-2 border-t border-[var(--color-border)]/80 pt-3 text-xs text-[var(--color-text-secondary)]">
          <span
            aria-hidden="true"
            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-[10px] font-bold text-[var(--color-primary-hover)]"
          >
            {sellerInitials(listing.seller?.name)}
          </span>
          <span className="truncate font-medium">
            {listing.seller?.name ?? "CampusCart seller"}
          </span>
        </div>
      </div>
    </Link>
  );
}
