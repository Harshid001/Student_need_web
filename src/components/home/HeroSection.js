import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Gift, MapPin, Repeat2, Search, Sparkles } from "lucide-react";
import { HERO_FALLBACK_IMAGE } from "@/lib/curated-photos";

const POPULAR_SEARCHES = ["Textbooks", "Laptop", "Study chair", "Desk lamp", "Calculator"];

function isValidHeroImage(url) {
  if (typeof url !== "string") return false;
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith("/") && !trimmed.startsWith("//")) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function HeroSection({
  liveCount = 0,
  freeCount = 0,
  sellerCount = 0,
  heroImage = null,
}) {
  const displayHeroImage = isValidHeroImage(heroImage) ? heroImage : HERO_FALLBACK_IMAGE;

  const stats = [
    { value: liveCount, label: "Live listings" },
    { value: freeCount, label: "Free or swap" },
    { value: sellerCount, label: "Student sellers" },
  ];

  return (
    <section className="relative overflow-hidden border-b border-[var(--color-border)] bg-[var(--color-bg-main)]">
      <div
        className="editorial-grid pointer-events-none absolute inset-0 opacity-65 [mask-image:radial-gradient(ellipse_at_top_left,black,transparent_75%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-[var(--color-primary)]/8 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-[var(--container-2xl)] items-center gap-12 px-4 py-12 sm:px-6 lg:grid-cols-[1.06fr_0.94fr] lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-text-primary)] shadow-[var(--shadow-xs)]">
            <span
              className="amber-dot h-2 w-2 rounded-full bg-[var(--color-accent)]"
              aria-hidden="true"
            />
            Peer-to-peer campus exchange · zero fees
          </span>

          <h1 className="mt-6 font-editorial text-[length:var(--font-size-display)] font-semibold leading-[1.04] tracking-tight text-[var(--color-text-primary)]">
            Textbooks, tech, and dorm gear —{" "}
            <span className="terracotta-underline">passed along</span> on campus.
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--color-text-secondary)] sm:text-lg">
            Discover gently used semester essentials from verified student sellers. Negotiate
            directly, meet between classes, and keep great gear circulating.
          </p>

          <form
            action="/marketplace"
            role="search"
            className="mt-8 flex flex-col gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-2 shadow-[var(--shadow-md)] sm:flex-row sm:items-center"
          >
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--color-text-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                name="search"
                placeholder="Search an item, e.g. calculator, chair, or headphones"
                aria-label="Search the marketplace"
                className="w-full rounded-xl bg-transparent py-2.5 pl-10 pr-3 text-sm text-[var(--color-text-primary)] placeholder:text-[var(--color-text-muted)] focus:outline-none"
              />
            </div>
            <button
              type="submit"
              className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-6 text-sm font-semibold text-white shadow-[var(--shadow-xs)] transition-all duration-150 hover:bg-[var(--color-primary-hover)] active:scale-[0.98] cursor-pointer"
            >
              Search campus
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
              Trending:
            </span>
            {POPULAR_SEARCHES.map((term) => (
              <Link
                key={term}
                href={`/marketplace?search=${encodeURIComponent(term)}`}
                className="rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] px-3 py-1 text-xs font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-bg-warm-tint)] hover:text-[var(--color-primary-hover)]"
              >
                {term}
              </Link>
            ))}
          </div>

          <dl className="mt-10 grid max-w-lg grid-cols-3 gap-3">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/90 px-4 py-3.5 shadow-[var(--shadow-xs)]"
              >
                <dt className="sr-only">{stat.label}</dt>
                <dd>
                  <span className="font-editorial block text-2xl font-semibold tracking-tight text-[var(--color-text-primary)] sm:text-3xl">
                    {stat.value}
                  </span>
                  <span className="mt-0.5 block text-xs font-medium text-[var(--color-text-secondary)]">
                    {stat.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right Bento Editorial Collage */}
        <div className="relative mx-auto w-full max-w-[540px]">
          <div className="grid grid-cols-12 gap-3 sm:gap-4">
            {/* Main Editorial Feature Card */}
            <div className="col-span-12 sm:col-span-8 relative aspect-[4/4.4] overflow-hidden rounded-3xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)] shadow-[var(--shadow-xl)]">
              <Image
                src={displayHeroImage}
                alt="Curated student study desk essentials available on CampusCart"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 380px"
                className="object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1e1b18]/80 via-[#1e1b18]/25 to-transparent p-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-[var(--color-ink)] backdrop-blur-sm">
                  <Sparkles className="h-3 w-3 text-[var(--color-primary)]" aria-hidden="true" />
                  Fresh campus drop
                </span>
                <p className="mt-2 font-editorial text-lg font-medium text-white leading-snug">
                  Verified student listings ready for pickup today.
                </p>
              </div>
            </div>

            {/* Secondary Stacked Bento Tiles */}
            <div className="col-span-12 sm:col-span-4 grid grid-cols-2 sm:grid-cols-1 gap-3 sm:gap-4">
              <Link
                href="/marketplace?category=Furniture"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-3.5 shadow-[var(--shadow-md)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--color-border-hover)]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--color-bg-secondary)]">
                  <Image
                    src="/images/products/brass-desk-lamp.jpg"
                    alt="Warm brass and terracotta dorm lamp"
                    fill
                    sizes="180px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="mt-3">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[var(--color-primary)]">
                    Dorm Studio
                  </p>
                  <p className="mt-0.5 text-sm font-semibold text-[var(--color-text-primary)]">
                    Lamps &amp; chairs
                  </p>
                </div>
              </Link>

              <Link
                href="/marketplace?category=Books"
                className="group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--color-border)] bg-[var(--color-ink)] p-4 text-white shadow-[var(--shadow-md)] transition-all duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--color-primary)] text-white">
                    <Repeat2 className="h-4.5 w-4.5" aria-hidden="true" />
                  </span>
                  <span className="rounded-full bg-white/12 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[var(--color-accent)]">
                    Swap / Free
                  </span>
                </div>
                <div className="mt-4">
                  <p className="font-editorial text-base font-medium leading-snug text-white">
                    Trade books &amp; pass along gear
                  </p>
                  <span className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-accent)]">
                    Explore drops
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </div>
          </div>

          {/* Floating Campus Handover Pill */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)]/95 px-4 py-2.5 text-xs text-[var(--color-text-secondary)] shadow-[var(--shadow-sm)]">
            <span className="inline-flex items-center gap-2 font-medium text-[var(--color-text-primary)]">
              <MapPin className="h-3.5 w-3.5 text-[var(--color-primary)]" aria-hidden="true" />
              Meet at Main Library, Hostel Blocks, or Student Center
            </span>
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary)]">
              <Gift className="h-3.5 w-3.5" aria-hidden="true" />
              No shipping markups
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
