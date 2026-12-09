import Image from "next/image";
import Link from "next/link";
import { Armchair, ArrowRight, ArrowUpRight, BookOpen, Monitor, Package, Pencil } from "lucide-react";
import { Button } from "@/components/common/Button";
import { SectionHeading } from "@/components/common/SectionHeading";
import { PageContainer } from "@/components/layout/PageContainer";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { listingCount } from "@/lib/format";
import { CATEGORY_COVER_IMAGES } from "@/lib/curated-photos";

const CATEGORY_META = {
  Books: { icon: BookOpen, blurb: "Textbooks, notes & exam guides" },
  Electronics: { icon: Monitor, blurb: "Laptops, audio & study tech" },
  Furniture: { icon: Armchair, blurb: "Study chairs, desks & lamps" },
  Stationery: { icon: Pencil, blurb: "Calculators, pens & kits" },
  Other: { icon: Package, blurb: "Bicycles, kettles & dorm gear" },
};

export function CategorySection({ counts = {} }) {
  return (
    <PageContainer className="py-12 sm:py-16">
      <SectionHeading
        eyebrow="Browse collections"
        title="Shop by campus category"
        subtitle="Curated second-hand essentials already vetted by someone a dorm away."
        action={
          <Button as={Link} href="/marketplace" variant="outline" iconRight={ArrowRight}>
            View catalogue
          </Button>
        }
      />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {PRODUCT_CATEGORIES.map((category) => {
          const meta = CATEGORY_META[category] ?? CATEGORY_META.Other;
          const Icon = meta.icon;
          const count = counts[category] ?? 0;
          const cover = CATEGORY_COVER_IMAGES[category];

          return (
            <Link
              key={category}
              href={`/marketplace?category=${encodeURIComponent(category)}`}
              className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] shadow-[var(--shadow-card)] transition-all duration-200 hover:-translate-y-1 hover:border-[var(--color-border-hover)] hover:shadow-[var(--shadow-card-hover)] cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[var(--color-bg-secondary)]">
                {cover && (
                  <Image
                    src={cover}
                    alt={`${category} second-hand campus items`}
                    fill
                    sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 240px"
                    className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#1e1b18]/50 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-[var(--color-bg-card)]/90 text-[var(--color-primary)] shadow-sm backdrop-blur-sm transition-colors duration-200 group-hover:bg-[var(--color-primary)] group-hover:text-white">
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                </span>
                <span className="absolute bottom-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-white/90 text-[var(--color-ink)] opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </div>

              <div className="flex flex-1 flex-col p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-editorial text-lg font-semibold text-[var(--color-text-primary)] transition-colors group-hover:text-[var(--color-primary)]">
                    {category}
                  </h3>
                  <span className="rounded-full bg-[var(--color-bg-secondary)] px-2 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--color-text-secondary)]">
                    {count}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[var(--color-text-secondary)]">
                  {meta.blurb}
                </p>
                <p className="mt-3 pt-2 border-t border-[var(--color-border)]/70 text-[11px] font-medium text-[var(--color-text-muted)]">
                  {listingCount(count)} available
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </PageContainer>
  );
}
