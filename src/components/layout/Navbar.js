"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import {
  ShoppingBag,
  Menu,
  X,
  Home,
  Store,
  Grid3X3,
  Heart,
  Bell,
  PlusCircle,
  LayoutDashboard,
  ChevronDown,
  BookOpen,
  Monitor,
  Armchair,
  Pencil,
  Package,
  LogOut,
  ArrowUpRight,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { PRODUCT_CATEGORIES } from "@/lib/constants";
import { CATEGORY_COVER_IMAGES } from "@/lib/curated-photos";
import { signOut } from "@/lib/api";

const CATEGORY_META = {
  Books: { icon: BookOpen, desc: "Textbooks, notes & novels" },
  Electronics: { icon: Monitor, desc: "Laptops, audio & gear" },
  Furniture: { icon: Armchair, desc: "Desks, chairs & lamps" },
  Stationery: { icon: Pencil, desc: "Calculators & kits" },
  Other: { icon: Package, desc: "Cycles, dorm & more" },
};

const NAV_LINKS = [
  { href: "/", label: "Home", icon: Home },
  { href: "/marketplace", label: "Marketplace", icon: Store },
];

const SECONDARY_LINKS = [
  { href: "/favorites", label: "Saved", icon: Heart },
  { href: "/enquiries", label: "Enquiries", icon: Bell },
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

function UnreadBadge({ count }) {
  if (!count) return null;
  const label = count > 99 ? "99+" : String(count);
  return (
    <span
      className="ml-0.5 inline-flex h-4.5 min-w-4.5 items-center justify-center whitespace-nowrap rounded-full bg-[var(--color-primary)] px-1 text-[10px] font-bold text-white"
      aria-hidden="true"
    >
      {label}
    </span>
  );
}

export function Navbar({ user = null, unread = 0 }) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [categoriesOpen, setCategoriesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const dropdownRef = useRef(null);

  async function handleSignOut() {
    if (signingOut) return;
    setSigningOut(true);
    try {
      await signOut();
      toast.success("Signed out");
      router.push("/");
      router.refresh();
    } catch (error) {
      toast.error(error.message || "Could not sign you out");
      setSigningOut(false);
    }
  }

  const firstName = user?.name?.trim().split(/\s+/)[0] ?? "";
  const initials =
    user?.name
      ?.trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase() ?? "")
      .join("") || "U";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 4);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    function handleClick(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setCategoriesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    function handleKey(e) {
      if (e.key === "Escape") {
        setMobileOpen(false);
        setCategoriesOpen(false);
      }
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, []);

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  };

  return (
    <header
      className={cn(
        "sticky top-0 z-[var(--z-sticky)] w-full border-b transition-all duration-200",
        "bg-[var(--color-bg-main)]/90 backdrop-blur-md border-[var(--color-border)]",
        scrolled && "bg-[var(--color-bg-card)]/95 shadow-[var(--shadow-nav)]"
      )}
    >
      <nav className="mx-auto flex h-[72px] max-w-[var(--container-2xl)] items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand Emblem */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 cursor-pointer"
          aria-label="CampusCart Home"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--color-ink)] text-[var(--color-accent)] shadow-[var(--shadow-xs)] transition-transform duration-200 group-hover:scale-105">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="flex flex-col">
            <span className="font-editorial text-xl font-semibold tracking-tight text-[var(--color-text-primary)] leading-none">
              Campus<span className="text-[var(--color-primary)]">Cart</span>
            </span>
            <span className="hidden text-[10px] font-medium uppercase tracking-[0.18em] text-[var(--color-text-muted)] sm:block mt-1">
              Student Exchange
            </span>
          </div>
        </Link>

        {/* Desktop Pill Cluster */}
        <div className="hidden xl:flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)]/90 p-1 shadow-[var(--shadow-xs)]">
          {NAV_LINKS.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer",
                  active
                    ? "bg-[var(--color-ink)] text-[var(--color-text-inverse)]"
                    : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
                )}
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                {link.label}
              </Link>
            );
          })}

          {/* Categories Mega Dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              className={cn(
                "flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer",
                categoriesOpen
                  ? "bg-[var(--color-primary-soft)] text-[var(--color-primary-hover)]"
                  : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
              )}
              aria-expanded={categoriesOpen}
              aria-haspopup="true"
            >
              <Grid3X3 className="h-3.5 w-3.5" aria-hidden="true" />
              Categories
              <ChevronDown
                className={cn(
                  "h-3.5 w-3.5 transition-transform duration-200",
                  categoriesOpen && "rotate-180"
                )}
                aria-hidden="true"
              />
            </button>

            {categoriesOpen && (
              <div className="animate-slide-down absolute left-1/2 top-full z-[var(--z-dropdown)] mt-3 w-[340px] -translate-x-1/2 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-card)] p-2.5 shadow-[var(--shadow-xl)]">
                <div className="mb-1.5 flex items-center justify-between px-2.5 pt-1">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                    Browse categories
                  </span>
                  <Link
                    href="/marketplace"
                    onClick={() => setCategoriesOpen(false)}
                    className="inline-flex items-center gap-0.5 text-xs font-semibold text-[var(--color-primary)] hover:underline"
                  >
                    All
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </Link>
                </div>
                <div className="space-y-1">
                  {PRODUCT_CATEGORIES.map((cat) => {
                    const meta = CATEGORY_META[cat] ?? CATEGORY_META.Other;
                    const CatIcon = meta.icon;
                    const thumb = CATEGORY_COVER_IMAGES[cat];
                    return (
                      <Link
                        key={cat}
                        href={`/marketplace?category=${encodeURIComponent(cat)}`}
                        className="group flex items-center gap-3 rounded-xl p-2 transition-colors duration-150 hover:bg-[var(--color-bg-warm-tint)] cursor-pointer"
                        onClick={() => setCategoriesOpen(false)}
                      >
                        <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-lg border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                          {thumb ? (
                            <Image src={thumb} alt="" fill sizes="40px" className="object-cover" />
                          ) : (
                            <span className="flex h-full w-full items-center justify-center">
                              <CatIcon className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                            </span>
                          )}
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-semibold text-[var(--color-text-primary)] group-hover:text-[var(--color-primary)]">
                            {cat}
                          </p>
                          <p className="truncate text-xs text-[var(--color-text-muted)]">
                            {meta.desc}
                          </p>
                        </div>
                        <CatIcon
                          className="h-4 w-4 shrink-0 text-[var(--color-text-muted)] transition-colors group-hover:text-[var(--color-primary)]"
                          aria-hidden="true"
                        />
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {user &&
            SECONDARY_LINKS.map((link) => {
              const Icon = link.icon;
              const showBadge = link.href === "/enquiries" ? unread : 0;
              const active = isActive(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-label={showBadge ? `${link.label}, ${showBadge} new` : link.label}
                  className={cn(
                    "relative flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors duration-150 cursor-pointer",
                    active
                      ? "bg-[var(--color-ink)] text-[var(--color-text-inverse)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {link.label}
                  <UnreadBadge count={showBadge} />
                </Link>
              );
            })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden xl:flex items-center gap-2.5">
          {user ? (
            <>
              <Link
                href="/create-listing"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--color-primary)] px-4.5 py-2.5 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition-all duration-150 hover:bg-[var(--color-primary-hover)] active:scale-[0.98] cursor-pointer"
              >
                <PlusCircle className="h-4 w-4" aria-hidden="true" />
                Sell an item
              </Link>
              <div className="flex items-center gap-1 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] p-1 pl-1.5 shadow-[var(--shadow-xs)]">
                <Link
                  href="/dashboard"
                  className="flex items-center gap-2 rounded-full pr-2.5 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:text-[var(--color-text-primary)] cursor-pointer"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--color-primary-soft)] text-xs font-bold text-[var(--color-primary-hover)]">
                    {initials}
                  </span>
                  <span className="max-w-24 truncate">{firstName || "Account"}</span>
                </Link>
                <button
                  type="button"
                  onClick={handleSignOut}
                  disabled={signingOut}
                  title="Sign out"
                  aria-label="Sign out"
                  className="flex h-7.5 w-7.5 items-center justify-center rounded-full text-[var(--color-text-muted)] transition-colors duration-150 hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)] disabled:opacity-50 cursor-pointer"
                >
                  <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="inline-flex items-center rounded-full px-4 py-2 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)] cursor-pointer"
              >
                Sign in
              </Link>
              <Link
                href="/create-listing"
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-border)] bg-[var(--color-bg-card)] px-4 py-2 text-sm font-semibold text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-border-hover)] hover:bg-[var(--color-bg-secondary)]/60 cursor-pointer"
              >
                <PlusCircle className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                Sell
              </Link>
              <Link
                href="/signup"
                className="inline-flex items-center rounded-full bg-[var(--color-primary)] px-4.5 py-2 text-sm font-semibold text-white shadow-[var(--shadow-sm)] transition-all duration-150 hover:bg-[var(--color-primary-hover)] active:scale-[0.98] cursor-pointer"
              >
                Join free
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          className="xl:hidden flex h-11 w-11 items-center justify-center rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-card)] text-[var(--color-text-primary)] transition-colors duration-150 hover:bg-[var(--color-bg-secondary)] cursor-pointer"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="animate-slide-down xl:hidden border-t border-[var(--color-border)] bg-[var(--color-bg-card)]">
          <div className="mx-auto max-w-[var(--container-2xl)] space-y-2 px-4 py-4">
            {NAV_LINKS.map((link) => {
              const Icon = link.icon;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150",
                    isActive(link.href)
                      ? "bg-[var(--color-ink)] text-[var(--color-text-inverse)]"
                      : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
                  )}
                >
                  <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                  {link.label}
                </Link>
              );
            })}

            <div className="px-2 py-2">
              <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--color-text-muted)]">
                Categories
              </p>
              <div className="grid grid-cols-2 gap-2">
                {PRODUCT_CATEGORIES.map((cat) => {
                  const meta = CATEGORY_META[cat] ?? CATEGORY_META.Other;
                  const CatIcon = meta.icon;
                  return (
                    <Link
                      key={cat}
                      href={`/marketplace?category=${encodeURIComponent(cat)}`}
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-11 items-center gap-2 rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-main)] px-3 py-2 text-sm font-medium text-[var(--color-text-primary)] transition-colors duration-150 hover:border-[var(--color-primary)]/40 hover:bg-[var(--color-bg-warm-tint)]"
                    >
                      <CatIcon className="h-4 w-4 text-[var(--color-primary)]" aria-hidden="true" />
                      {cat}
                    </Link>
                  );
                })}
              </div>
            </div>

            {user && (
              <>
                <div className="my-2 border-t border-[var(--color-border)]" />
                {SECONDARY_LINKS.map((link) => {
                  const Icon = link.icon;
                  const showBadge = link.href === "/enquiries" ? unread : 0;
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex min-h-11 items-center gap-3 rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-150",
                        isActive(link.href)
                          ? "bg-[var(--color-ink)] text-[var(--color-text-inverse)]"
                          : "text-[var(--color-text-secondary)] hover:bg-[var(--color-bg-secondary)] hover:text-[var(--color-text-primary)]"
                      )}
                    >
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                      {link.label}
                      <UnreadBadge count={showBadge} />
                    </Link>
                  );
                })}
              </>
            )}

            <div className="pt-2">
              {user ? (
                <div className="space-y-2">
                  <Link
                    href="/create-listing"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)]"
                  >
                    <PlusCircle className="h-4 w-4" aria-hidden="true" />
                    Sell an item
                  </Link>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      handleSignOut();
                    }}
                    disabled={signingOut}
                    className="flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-[var(--color-border)] px-4 py-3 text-sm font-medium text-[var(--color-text-secondary)] transition-colors duration-150 hover:bg-[var(--color-bg-secondary)] disabled:opacity-50"
                  >
                    <LogOut className="h-4 w-4" aria-hidden="true" />
                    Sign out ({user.name})
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    href="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-11 items-center justify-center rounded-xl border border-[var(--color-border)] px-4 py-3 text-sm font-medium text-[var(--color-text-primary)] transition-colors duration-150 hover:bg-[var(--color-bg-secondary)]"
                  >
                    Sign in
                  </Link>
                  <Link
                    href="/signup"
                    onClick={() => setMobileOpen(false)}
                    className="flex min-h-11 items-center justify-center rounded-xl bg-[var(--color-primary)] px-4 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[var(--color-primary-hover)]"
                  >
                    Join free
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
