import Link from "next/link";
import { ArrowRight, PlusCircle } from "lucide-react";
import { Button } from "@/components/common/Button";
import { PageContainer } from "@/components/layout/PageContainer";

export function CtaBanner() {
  return (
    <section className="py-14 sm:py-20">
      <PageContainer className="py-0">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-ink)] px-6 py-12 shadow-[var(--shadow-xl)] sm:px-12 sm:py-16">
          <div
            className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[var(--color-primary)] opacity-25 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[var(--color-accent)] opacity-15 blur-3xl"
            aria-hidden="true"
          />

          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--color-accent)]">
                Sell in two minutes
              </p>
              <h2 className="mt-3 font-editorial text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                Dorm shelf full? Turn last semester&apos;s gear into cash or a quick swap.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#d6cec2] sm:text-base">
                Post with studio photos or snap from your phone. Zero listing fees, zero commission —
                just fellow students passing things on.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <Button as={Link} href="/create-listing" variant="primary" size="lg" icon={PlusCircle}>
                Post a listing
              </Button>
              <Button
                as={Link}
                href="/marketplace"
                variant="outline"
                size="lg"
                iconRight={ArrowRight}
                className="border-white/25 bg-white/5 text-white hover:border-white/45 hover:bg-white/12 hover:text-white"
              >
                Browse catalogue
              </Button>
            </div>
          </div>
        </div>
      </PageContainer>
    </section>
  );
}
