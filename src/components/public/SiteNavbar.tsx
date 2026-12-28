"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowDown, Menu, X } from "lucide-react";
import { LocaleSwitcher } from "./LocaleSwitcher";
import type { Locale } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { cn } from "@/lib/utils";

interface SiteNavbarProps {
  locale: Locale;
  copy: Dictionary["nav"];
  cvUrl: string | null;
  email: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
}

export function SiteNavbar({
  locale,
  copy,
  cvUrl,
  email,
  githubUrl,
  linkedinUrl,
}: SiteNavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const prefix = locale === "id" ? "/id" : "";
  const homeHref = prefix || "/";
  const isHome = pathname === "/" || pathname === "/id";

  const [mobileOpen, setMobileOpen] = useState(false);
  const [spyId, setSpyId] = useState<string>("hero");

  const navItems = useMemo(
    () => [
      { id: "stack", label: copy.coreStack, link: `${homeHref}#stack` },
      { id: "about", label: copy.about, link: `${homeHref}#about` },
      {
        id: "projects",
        label: copy.projects,
        link: isHome ? `${homeHref}#projects` : `${prefix}/projects`,
      },
      {
        id: "experience",
        label: copy.experience,
        link: `${homeHref}#experience`,
      },
      { id: "activity", label: copy.activity, link: `${homeHref}#activity` },
      { id: "contact", label: copy.contact, link: `${homeHref}#contact` },
    ],
    [copy, homeHref, isHome, prefix]
  );

  const activeId = pathname.includes("/projects") ? "projects" : spyId;

  // Zero-lag auto Scroll-Spy via IntersectionObserver (no scroll listeners)
  useEffect(() => {
    if (!isHome) return undefined;

    const observedIds = ["hero", ...navItems.map((item) => item.id)];
    const elements = observedIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    if (elements.length === 0) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        const targetY = window.innerHeight * 0.35;
        visible.sort(
          (a, b) =>
            Math.abs(a.boundingClientRect.top - targetY) -
            Math.abs(b.boundingClientRect.top - targetY)
        );
        setSpyId(visible[0].target.id);
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, navItems]);

  // Close mobile pill sheet on Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileOpen]);

  const handleNavigate = useCallback(
    (link: string, nextId?: string) => {
      setMobileOpen(false);
      if (nextId) setSpyId(nextId);

      const [rawBase, hash] = link.split("#");
      const targetBase = rawBase || "/";

      if (hash && pathname === targetBase) {
        const el = document.getElementById(hash);
        if (el) {
          const reduced = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
          ).matches;
          el.scrollIntoView({ behavior: reduced ? "auto" : "smooth" });
          window.history.replaceState(null, "", `${targetBase}#${hash}`);
          return;
        }
      }

      if (!hash && pathname === targetBase) {
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;
        window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
        window.history.replaceState(null, "", targetBase);
        return;
      }

      router.push(link);
    },
    [pathname, router]
  );

  const socialItems = [
    ...(githubUrl ? [{ label: "GitHub ↗", link: githubUrl, external: true }] : []),
    ...(linkedinUrl
      ? [{ label: "LinkedIn ↗", link: linkedinUrl, external: true }]
      : []),
    { label: "Email", link: `mailto:${email}`, external: false },
  ];

  return (
    <>
      <header
        className="pointer-events-none fixed inset-x-0 top-3 z-50 px-4 sm:px-6 lg:px-10"
        aria-label="Main navigation header"
      >
        <div className="mx-auto flex w-full max-w-[1280px] items-center justify-between gap-2.5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
          {/* Left Floating Brand Pill */}
          <Link
            href={homeHref}
            onClick={(e) => {
              if (isHome) {
                e.preventDefault();
                handleNavigate(homeHref, "hero");
              } else {
                setMobileOpen(false);
              }
            }}
            className="pointer-events-auto inline-flex justify-self-start items-center gap-2 rounded-full border border-[#E6E0D8]/90 bg-white/90 px-3 py-1.5 text-[var(--ink-primary)] no-underline shadow-[0_6px_18px_-8px_rgba(22,20,19,0.16)] backdrop-blur-md transition-colors hover:border-[#D6CFC5]"
          >
            <span className="inline-flex items-baseline gap-1">
              <span className="font-sans text-[14px] font-bold tracking-[-0.04em] sm:text-[15px]">
                dhandi
              </span>
              <span className="font-serif text-[17.5px] italic leading-none text-[var(--accent-crimson)] sm:text-[18.5px]">
                fajar
              </span>
            </span>
            <span className="hidden font-mono text-[9.5px] text-[var(--ink-muted)] sm:inline">
              [ 2026 ]
            </span>
          </Link>

          {/* Center Floating Pill Navigation (Desktop lg+) */}
          <nav
            aria-label={copy.navLabel}
            className="pointer-events-auto hidden items-center gap-0.5 justify-self-center rounded-full border border-[#E6E0D8]/95 bg-white/92 p-1 shadow-[0_8px_24px_-8px_rgba(22,20,19,0.18),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md lg:flex"
          >
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-current={isActive ? "location" : undefined}
                  onClick={() => handleNavigate(item.link, item.id)}
                  className={cn(
                    "cursor-pointer whitespace-nowrap rounded-full px-2.5 py-1 text-[12px] font-medium transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-crimson)]",
                    isActive
                      ? "bg-[#161413] text-[#FAF8F5] shadow-sm"
                      : "text-[#44403C] hover:bg-[#F3EFEA] hover:text-[#161413]"
                  )}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right Utility Pills */}
          <div className="pointer-events-auto flex items-center gap-1.5 justify-self-end">
            <LocaleSwitcher
              locale={locale}
              variant="light"
              size="sm"
              className="hidden shadow-[0_6px_18px_-8px_rgba(22,20,19,0.14)] backdrop-blur-md sm:inline-flex"
            />

            <a
              href={cvUrl || `${homeHref}#contact`}
              target={cvUrl ? "_blank" : undefined}
              rel={cvUrl ? "noopener noreferrer" : undefined}
              onClick={() => setMobileOpen(false)}
              className="hidden items-center gap-1 rounded-full border border-[#E6E0D8]/90 bg-white/90 px-3 py-1.5 text-[11.5px] font-semibold text-[#161413] shadow-[0_6px_18px_-8px_rgba(22,20,19,0.16)] backdrop-blur-md transition-colors hover:border-[#161413] md:inline-flex"
            >
              <span>{copy.downloadCv}</span>
              <ArrowDown className="h-3 w-3" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-expanded={mobileOpen}
              aria-controls="mobile-pill-nav"
              aria-label={
                mobileOpen
                  ? `${copy.close} menu`
                  : `Open ${copy.menu.toLowerCase()}`
              }
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#161413] px-3 py-1.5 text-[11.5px] font-semibold leading-none text-white shadow-[0_6px_18px_-8px_rgba(22,20,19,0.3)] transition-colors hover:bg-[#292524] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-crimson)] lg:hidden"
            >
              <span>{mobileOpen ? copy.close : copy.menu}</span>
              {mobileOpen ? (
                <X className="h-3 w-3" aria-hidden="true" />
              ) : (
                <Menu className="h-3 w-3" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Floating Pill Sheet (< lg) */}
      {mobileOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileOpen(false)}
            className="fixed inset-0 z-40 bg-[#161413]/25 backdrop-blur-[2px] lg:hidden"
          />

          <div
            id="mobile-pill-nav"
            role="dialog"
            aria-modal="true"
            aria-label={copy.navLabel}
            className="fixed inset-x-4 top-[62px] z-50 flex flex-col gap-3.5 rounded-3xl border border-[#E6E0D8] bg-[#FAF8F5]/98 p-3.5 shadow-[0_24px_60px_rgba(22,20,19,0.22)] backdrop-blur-md lg:hidden"
          >
            <nav aria-label={copy.navLabel} className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => handleNavigate(homeHref, "hero")}
                className={cn(
                  "cursor-pointer rounded-full border px-3.5 py-2 text-left text-[12.5px] font-medium transition-colors",
                  activeId === "hero"
                    ? "border-[#161413] bg-[#161413] text-[#FAF8F5]"
                    : "border-[#E6E0D8] bg-white text-[#161413] hover:border-[#A82414]/40"
                )}
              >
                {copy.home}
              </button>
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => handleNavigate(item.link, item.id)}
                    className={cn(
                      "cursor-pointer rounded-full border px-3.5 py-2 text-left text-[12.5px] font-medium transition-colors",
                      isActive
                        ? "border-[#161413] bg-[#161413] text-[#FAF8F5]"
                        : "border-[#E6E0D8] bg-white text-[#161413] hover:border-[#A82414]/40"
                    )}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[#E6E0D8] pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <a
                  href={cvUrl || `${homeHref}#contact`}
                  target={cvUrl ? "_blank" : undefined}
                  rel={cvUrl ? "noopener noreferrer" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex items-center gap-1 rounded-full bg-[#A82414] px-3.5 py-1.5 text-[11.5px] font-semibold text-white transition-colors hover:bg-[#8F1D10]"
                >
                  <span>{copy.downloadCv}</span>
                  <ArrowDown className="h-3 w-3" aria-hidden="true" />
                </a>
                {socialItems.map((s) => (
                  <a
                    key={s.label}
                    href={s.link}
                    target={s.external ? "_blank" : undefined}
                    rel={s.external ? "noopener noreferrer" : undefined}
                    onClick={() => {
                      if (!s.external) setMobileOpen(false);
                    }}
                    className="inline-flex items-center rounded-full border border-[#E6E0D8] bg-white px-3 py-1.5 font-mono text-[10.5px] font-medium text-[#44403C] transition-colors hover:border-[#161413] hover:text-[#161413]"
                  >
                    {s.label}
                  </a>
                ))}
              </div>

              <div className="sm:hidden">
                <LocaleSwitcher locale={locale} variant="light" size="sm" />
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
