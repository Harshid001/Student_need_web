"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Bookmark, Gavel, LayoutDashboard, ListChecks, MessageSquare } from "lucide-react";
import { cn } from "@/utils/cn";

const LINKS = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard, exact: true },
  { href: "/dashboard/listings", label: "Listings", icon: ListChecks },
  { href: "/dashboard/enquiries", label: "Enquiries", icon: MessageSquare },
  { href: "/dashboard/offers", label: "Offers", icon: Gavel },
  { href: "/dashboard/searches", label: "Searches", icon: Bookmark },
];

export function DashboardNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="Dashboard sections"
      className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-main)] p-1.5"
    >
      {LINKS.map((link) => {
        const Icon = link.icon;
        const active = link.exact ? pathname === link.href : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-sm font-medium transition-colors duration-150 cursor-pointer",
              active
                ? "bg-[var(--color-primary)] text-white shadow-[var(--shadow-xs)]"
                : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-card)] hover:text-[var(--color-text-primary)]"
            )}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
