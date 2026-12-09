import Link from "next/link";
import { Suspense } from "react";
import { ArrowRight, Gift, Repeat2 } from "lucide-react";
import { Badge } from "@/components/common/Badge";
import { Button } from "@/components/common/Button";
import { EmptyState } from "@/components/common/EmptyState";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ProductCardSkeleton, Skeleton } from "@/components/common/Skeleton";
import { PageContainer } from "@/components/layout/PageContainer";
import { CategorySection } from "@/components/home/CategorySection";
import { CtaBanner } from "@/components/home/CtaBanner";
import { HeroSection } from "@/components/home/HeroSection";
import { HowItWorks } from "@/components/home/HowItWorks";
import { ListingGrid } from "@/components/marketplace/ListingGrid";
import { getHomeData } from "@/lib/data";

export const metadata = {
  title: { absolute: "CampusCart – Student Second-Hand Marketplace" },
  description:
    "Buy, sell, give away, or swap second-hand textbooks, electronics, furniture, and hostel essentials with students on your campus.",
};

export default function HomePage() {
  return (
    <Suspense fallback={<HomeSkeleton />}>
      <HomeContent />
    </Suspense>
  );
}

async function HomeContent() {
  const { featured, freeAndSwap, categoryCounts, stats } = await getHomeData(8);

  return (
    <>
      <HeroSection
        liveCount={stats.liveCount}
        freeCount={stats.freeCount}
        sellerCount={stats.sellerCount}
        heroImage={featured[0]?.images?.[0] ?? null}
      />

      <CategorySection counts={categoryCounts} />

      <section className="pb-14 sm:pb-20">
        <PageContainer className="py-0">
          <SectionHeading
            eyebrow="Curated drops"
            title="Fresh on campus"
            subtitle="The latest textbooks, tech, and dorm items listed by students nearby."
            action={
              <Button as={Link} href="/marketplace" variant="outline" iconRight={ArrowRight}>
                Browse all
              </Button>
            }
          />
          {featured.length > 0 ? (
            <ListingGrid listings={featured} columns="four" priorityCount={4} className="mt-8" />
          ) : (
            <div className="mt-8 rounded-2xl border border-dashed border-[var(--color-border)] bg-[var(--color-bg-card)]">
              <EmptyState
                title="No listings yet"
                description="Be the first to list something for your campus."
                actionLabel="Post a listing"
                action={undefined}
              />
              <div className="flex justify-center pb-10">
                <Button as={Link} href="/create-listing" icon={ArrowRight}>
                  Post a listing
                </Button>
              </div>
            </div>
          )}
        </PageContainer>
      </section>

      {freeAndSwap.length > 0 && (
        <section className="border-t border-[var(--color-border)] bg-[var(--color-bg-warm-tint)]">
          <PageContainer className="py-14 sm:py-20">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12">
              <div>
                <Badge variant="terracotta" icon={Gift}>
                  Free &amp; swap spotlight
                </Badge>
                <h2 className="mt-4 font-editorial text-3xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-4xl">
                  Not everything needs a price tag.
                </h2>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--color-text-secondary)] sm:text-base">
                  Some students are passing items forward for free or trading for what they need
                  next semester. Take a look — and pass on what you no longer use.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  <Button as={Link} href="/marketplace" iconRight={ArrowRight}>
                    See free &amp; swaps
                  </Button>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--color-text-secondary)]">
                    <Repeat2 className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                    Direct item-for-item trades
                  </span>
                </div>
              </div>

              <ListingGrid listings={freeAndSwap} columns="two" />
            </div>
          </PageContainer>
        </section>
      )}

      <HowItWorks />
      <CtaBanner />
    </>
  );
}

function HomeSkeleton() {
  return (
    <div>
      <div className="border-b border-[var(--color-border)]">
        <div className="mx-auto grid w-full max-w-[var(--container-2xl)] gap-12 px-4 py-14 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:px-8 lg:py-20">
          <div className="space-y-5">
            <Skeleton className="h-7 w-64 rounded-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-4/5" />
            <Skeleton className="h-4 w-full max-w-lg" />
            <Skeleton className="h-14 w-full max-w-lg rounded-2xl" />
            <div className="grid max-w-lg grid-cols-3 gap-3 pt-4">
              <Skeleton className="h-20 rounded-2xl" />
              <Skeleton className="h-20 rounded-2xl" />
              <Skeleton className="h-20 rounded-2xl" />
            </div>
          </div>
          <Skeleton className="mx-auto aspect-[4/4.3] w-full max-w-[540px] rounded-3xl" />
        </div>
      </div>

      <PageContainer>
        <Skeleton className="mt-8 h-8 w-56" />
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {Array.from({ length: 5 }).map((_, index) => (
            <Skeleton key={index} className="h-56 rounded-2xl" />
          ))}
        </div>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <ProductCardSkeleton key={index} />
          ))}
        </div>
      </PageContainer>
    </div>
  );
}
