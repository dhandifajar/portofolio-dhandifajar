"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  type FocusEvent,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from "react";
import { ArrowDown, Menu, X } from "lucide-react";
import LineSidebar from "@/components/reactbits/LineSidebar";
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
  const [railExpanded, setRailExpanded] = useState(false);
  const [spyIndex, setSpyIndex] = useState(0);

  const navItems = useMemo(
    () => [
      { id: "hero", label: copy.home, link: homeHref },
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

  const labels = useMemo(() => navItems.map((item) => item.label), [navItems]);
  const activeIndex = pathname.includes("/projects") ? 3 : spyIndex;

  // Zero-lag auto Scroll-Spy via IntersectionObserver (no scroll listeners)
  useEffect(() => {
    if (!isHome) return undefined;

    const sectionElements = navItems
      .map((item, idx) => ({ el: document.getElementById(item.id), idx }))
      .filter((entry): entry is { el: HTMLElement; idx: number } =>
        Boolean(entry.el)
      );

    if (sectionElements.length === 0) return undefined;

    const indexById = new Map<string, number>(
      sectionElements.map(({ el, idx }) => [el.id, idx])
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length === 0) return;

        // Pick the section whose top sits closest to the upper-middle viewport line
        const targetY = window.innerHeight * 0.35;
        visible.sort(
          (a, b) =>
            Math.abs(a.boundingClientRect.top - targetY) -
            Math.abs(b.boundingClientRect.top - targetY)
        );
        const nextIdx = indexById.get(visible[0].target.id);
        if (nextIdx !== undefined) {
          setSpyIndex(nextIdx);
        }
      },
      { rootMargin: "-30% 0px -50% 0px", threshold: 0 }
    );

    sectionElements.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [isHome, navItems]);

  // Lock body scroll & close mobile overlay on Escape
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileOpen]);

  const handleNavigate = useCallback(
    (index: number) => {
      const target = navItems[index];
      if (!target) return;

      setMobileOpen(false);
      setSpyIndex(index);

      const [rawBase, hash] = target.link.split("#");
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

      router.push(target.link);
    },
    [navItems, pathname, router]
  );

  const handleRailBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
      setRailExpanded(false);
    }
  };

  const socialItems = [
    ...(githubUrl ? [{ label: "GitHub ↗", link: githubUrl, external: true }] : []),
    ...(linkedinUrl
      ? [{ label: "LinkedIn ↗", link: linkedinUrl, external: true }]
      : []),
    { label: "Email", link: `mailto:${email}`, external: false },
    ...(cvUrl ? [{ label: copy.cv, link: cvUrl, external: true }] : []),
  ];

  return (
    <>
      {/* Clean Fixed Top Header — no redundant Menu button on desktop */}
      <header
        className={cn(
          "fixed top-0 left-0 z-50 flex h-[72px] w-full items-center justify-between border-b px-5 backdrop-blur-[10px] transition-colors duration-200 sm:px-8 lg:px-20",
          mobileOpen
            ? "border-white/10 bg-[#161413]/92 text-[#FAF8F5]"
            : "border-[#E6E0D8] bg-[#FAF8F5]/90 text-[var(--ink-primary)]"
        )}
        aria-label="Main navigation header"
      >
        <Link
          href={homeHref}
          onClick={() => setMobileOpen(false)}
          className="inline-flex items-center gap-3 no-underline"
        >
          <span className="inline-flex items-baseline gap-1">
            <span
              className={cn(
                "font-sans text-[19px] font-bold tracking-[-0.04em] transition-colors",
                mobileOpen ? "text-[#FAF8F5]" : "text-[var(--ink-primary)]"
              )}
            >
              dhandi
            </span>
            <span
              className={cn(
                "font-serif text-[23px] italic leading-none transition-colors",
                mobileOpen ? "text-[#F27A5E]" : "text-[var(--accent-crimson)]"
              )}
            >
              fajar
            </span>
          </span>
          <span
            className={cn(
              "hidden font-mono text-[11px] sm:inline transition-colors",
              mobileOpen ? "text-[#A8A29E]" : "text-[var(--ink-muted)]"
            )}
          >
            [ 2026 ]
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <LocaleSwitcher
            locale={locale}
            variant={mobileOpen ? "dark" : "light"}
            className="hidden sm:inline-flex"
          />

          <a
            href={cvUrl || `${homeHref}#contact`}
            target={cvUrl ? "_blank" : undefined}
            rel={cvUrl ? "noopener noreferrer" : undefined}
            onClick={() => setMobileOpen(false)}
            className={cn(
              "hidden items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors md:inline-flex",
              mobileOpen
                ? "border-white/20 bg-white/5 text-[#FAF8F5] hover:border-[#F27A5E] hover:text-[#F27A5E]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
            )}
          >
            <span>{copy.downloadCv}</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-line-nav"
            aria-label={
              mobileOpen
                ? `${copy.close} menu`
                : `Open ${copy.menu.toLowerCase()}`
            }
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 lg:hidden",
              mobileOpen
                ? "bg-[#D9411E] text-white hover:bg-[#B83214] focus-visible:outline-[#F5CC65]"
                : "bg-[#161413] text-white hover:bg-[#292524] focus-visible:outline-[var(--accent-crimson)]"
            )}
          >
            <span>{mobileOpen ? copy.close : copy.menu}</span>
            {mobileOpen ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {/* Desktop Floating Right-Edge Rail + Cursor-Proximity LineSidebar (1-click) */}
      <div
        onMouseEnter={() => setRailExpanded(true)}
        onMouseLeave={() => setRailExpanded(false)}
        onFocus={() => setRailExpanded(true)}
        onBlur={handleRailBlur}
        className="fixed top-1/2 right-3 z-40 hidden -translate-y-1/2 lg:block xl:right-5"
      >
        <div
          className={cn(
            "relative overflow-hidden rounded-2xl border border-white/12 bg-[#161413]/90 text-[#FAF8F5] shadow-[0_18px_44px_rgba(22,20,19,0.32)] backdrop-blur-md transition-all duration-200",
            railExpanded ? "px-5 py-4" : "px-2.5 py-3.5"
          )}
        >
          {railExpanded ? (
            <div className="flex flex-col items-end gap-2">
              <div className="flex w-full items-center justify-between gap-6 border-b border-white/10 pb-2 font-mono text-[10px] tracking-[0.08em]">
                <span className="font-semibold text-[#F27A5E]">
                  {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {String(navItems.length).padStart(2, "0")}
                </span>
                <span className="text-[#A8A29E]">{copy.navLabel}</span>
              </div>

              <LineSidebar
                items={labels}
                activeIndex={activeIndex}
                side="right"
                accentColor="#F27A5E"
                textColor="#D6D3D1"
                markerColor="#57534E"
                showIndex={true}
                showMarker={true}
                proximityRadius={95}
                maxShift={16}
                markerLength={26}
                markerGap={12}
                itemGap={13}
                fontSize={0.9}
                smoothing={90}
                ariaLabel={copy.navLabel}
                onItemClick={(idx) => handleNavigate(idx)}
              />
            </div>
          ) : (
            <nav
              aria-label={copy.navLabel}
              className="flex flex-col items-end gap-2.5"
            >
              <span className="mb-0.5 self-center font-mono text-[9.5px] font-semibold tracking-wider text-[#F27A5E]">
                {String(activeIndex + 1).padStart(2, "0")}
              </span>
              {navItems.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-label={item.label}
                    aria-current={isActive ? "location" : undefined}
                    onClick={() => handleNavigate(idx)}
                    className="group flex cursor-pointer items-center justify-end py-0.5 focus-visible:outline-none"
                  >
                    <span
                      className={cn(
                        "block h-[2px] rounded-full transition-all duration-200",
                        isActive
                          ? "w-5 bg-[#D9411E] shadow-[0_0_8px_rgba(217,65,30,0.85)]"
                          : "w-2.5 bg-white/30 group-hover:w-4 group-hover:bg-white/70"
                      )}
                    />
                  </button>
                );
              })}
            </nav>
          )}
        </div>
      </div>

      {/* Mobile Navigation Overlay with LineSidebar */}
      {mobileOpen && (
        <div
          id="mobile-line-nav"
          role="dialog"
          aria-modal="true"
          aria-label={copy.navLabel}
          className="fixed inset-0 z-[45] flex flex-col justify-between overflow-y-auto bg-[#161413]/[0.97] px-6 pt-[96px] pb-8 text-[#FAF8F5] backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-white/10 pb-3 font-mono text-[11px] tracking-[0.08em]">
              <span className="text-[#A8A29E]">{copy.navLabel}</span>
              <span className="font-semibold text-[#F27A5E]">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(navItems.length).padStart(2, "0")}
              </span>
            </div>

            <LineSidebar
              items={labels}
              activeIndex={activeIndex}
              side="left"
              accentColor="#F27A5E"
              textColor="#D6D3D1"
              markerColor="#57534E"
              showIndex={true}
              showMarker={true}
              proximityRadius={100}
              maxShift={18}
              markerLength={30}
              markerGap={12}
              itemGap={18}
              fontSize={1.32}
              smoothing={90}
              ariaLabel={copy.navLabel}
              onItemClick={(idx) => handleNavigate(idx)}
            />
          </div>

          <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-5">
            <span className="font-mono text-[10.5px] font-medium uppercase tracking-[0.08em] text-[#78716C]">
              [ {copy.socialsTitle.toUpperCase()} ]
            </span>
            <div className="flex flex-wrap items-center gap-2">
              {socialItems.map((s) => (
                <a
                  key={s.label}
                  href={s.link}
                  target={s.external ? "_blank" : undefined}
                  rel={s.external ? "noopener noreferrer" : undefined}
                  onClick={() => {
                    if (!s.external) setMobileOpen(false);
                  }}
                  className="inline-flex items-center rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 font-mono text-[11.5px] font-medium text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E]"
                >
                  {s.label}
                </a>
              ))}
            </div>
            <div className="pt-1 sm:hidden">
              <LocaleSwitcher locale={locale} variant="dark" />
            </div>
          </div>
        </div>
      )}
    </>
  );
}
