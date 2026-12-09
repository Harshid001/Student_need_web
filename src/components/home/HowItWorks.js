import { Handshake, MessageCircle, Search } from "lucide-react";
import { PageContainer } from "@/components/layout/PageContainer";
import { SectionHeading } from "@/components/common/SectionHeading";

const STEPS = [
  {
    icon: Search,
    title: "Browse verified listings",
    description:
      "Search the campus catalog or filter by category, condition, budget, and pickup building.",
  },
  {
    icon: MessageCircle,
    title: "Message or make an offer",
    description:
      "Ask the seller a question directly or propose a fair student price or item swap.",
  },
  {
    icon: Handshake,
    title: "Meet hand-to-hand",
    description:
      "Pick a familiar spot like the library or student center, inspect the item, and wrap up.",
  },
];

export function HowItWorks() {
  return (
    <section className="border-y border-[var(--color-border)] bg-[var(--color-bg-secondary)]/55">
      <PageContainer className="py-14 sm:py-20">
        <SectionHeading
          eyebrow="Simple workflow"
          title="How CampusCart works"
          subtitle="Three straightforward steps between you and a lighter, smarter semester."
        />

        <ol className="mt-9 grid gap-5 md:grid-cols-3">
          {STEPS.map((step, index) => {
            const Icon = step.icon;
            return (
              <li
                key={step.title}
                className="relative flex flex-col rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-6 shadow-[var(--shadow-card)]"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--color-primary-soft)] text-[var(--color-primary)]">
                    <Icon className="h-5.5 w-5.5" aria-hidden="true" />
                  </span>
                  <span className="font-editorial text-3xl font-semibold text-[var(--color-border-hover)]">
                    0{index + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-editorial text-xl font-semibold text-[var(--color-text-primary)]">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--color-text-secondary)]">
                  {step.description}
                </p>
              </li>
            );
          })}
        </ol>
      </PageContainer>
    </section>
  );
}
