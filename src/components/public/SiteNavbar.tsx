"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { ArrowDown, Menu, X } from "lucide-react";
import OptionWheel from "@/components/reactbits/OptionWheel";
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

const COMPACT_QUERY = "(max-width: 639px)";

function subscribeCompact(onStoreChange: () => void) {
  if (typeof window === "undefined") {
    return () => undefined;
  }
  const mq = window.matchMedia(COMPACT_QUERY);
  mq.addEventListener("change", onStoreChange);
  return () => mq.removeEventListener("change", onStoreChange);
}

function getCompactSnapshot() {
  if (typeof window === "undefined") {
    return false;
  }
  return window.matchMedia(COMPACT_QUERY).matches;
}

function getCompactServerSnapshot() {
  return false;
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
  const isCompact = useSyncExternalStore(
    subscribeCompact,
    getCompactSnapshot,
    getCompactServerSnapshot
  );

  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);

  const prefix = locale === "id" ? "/id" : "";
  const homeHref = prefix || "/";

  const items = [
    { label: copy.home, link: homeHref },
    { label: copy.coreStack, link: `${homeHref}#stack` },
    { label: copy.about, link: `${homeHref}#about` },
    { label: copy.projects, link: `${prefix}/projects` },
    { label: copy.experience, link: `${homeHref}#experience` },
    { label: copy.activity, link: `${homeHref}#activity` },
    { label: copy.contact, link: `${homeHref}#contact` },
  ];

  const socialItems = [
    ...(githubUrl ? [{ label: "GitHub ↗", link: githubUrl, external: true }] : []),
    ...(linkedinUrl
      ? [{ label: "LinkedIn ↗", link: linkedinUrl, external: true }]
      : []),
    { label: "Email", link: `mailto:${email}`, external: false },
    ...(cvUrl ? [{ label: copy.cv, link: cvUrl, external: true }] : []),
  ];

  const safeActiveIndex = items.length
    ? Math.min(activeIndex, items.length - 1)
    : 0;
  const activeItem = items[safeActiveIndex];

  useEffect(() => {
    if (!open) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleNavigate = useCallback(
    (link: string) => {
      setOpen(false);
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
        return;
      }

      router.push(link);
    },
    [pathname, router]
  );

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 z-[60] flex h-[72px] w-full items-center justify-between border-b px-5 backdrop-blur-[10px] transition-colors duration-200 sm:px-8 lg:px-20",
          open
            ? "border-white/10 bg-[#161413]/90 text-[#FAF8F5]"
            : "border-[#E6E0D8] bg-[#FAF8F5]/90 text-[var(--ink-primary)]"
        )}
        aria-label="Main navigation header"
      >
        <Link
          href={homeHref}
          onClick={() => setOpen(false)}
          className="inline-flex items-center gap-3 no-underline"
        >
          <span className="inline-flex items-baseline gap-1">
            <span
              className={cn(
                "font-sans text-[19px] font-bold tracking-[-0.04em] transition-colors",
                open ? "text-[#FAF8F5]" : "text-[var(--ink-primary)]"
              )}
            >
              dhandi
            </span>
            <span
              className={cn(
                "font-serif text-[23px] italic leading-none transition-colors",
                open ? "text-[#F27A5E]" : "text-[var(--accent-crimson)]"
              )}
            >
              fajar
            </span>
          </span>
          <span
            className={cn(
              "hidden font-mono text-[11px] sm:inline transition-colors",
              open ? "text-[#A8A29E]" : "text-[var(--ink-muted)]"
            )}
          >
            [ 2026 ]
          </span>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <LocaleSwitcher
            locale={locale}
            variant={open ? "dark" : "light"}
            className="hidden sm:inline-flex"
          />

          <a
            href={cvUrl || `${homeHref}#contact`}
            target={cvUrl ? "_blank" : undefined}
            rel={cvUrl ? "noopener noreferrer" : undefined}
            onClick={() => setOpen(false)}
            className={cn(
              "hidden items-center gap-1.5 rounded-full border px-4 py-2 text-[13px] font-semibold transition-colors md:inline-flex",
              open
                ? "border-white/20 bg-white/5 text-[#FAF8F5] hover:border-[#F27A5E] hover:text-[#F27A5E]"
                : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
            )}
          >
            <span>{copy.downloadCv}</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            aria-controls="option-wheel-nav"
            aria-label={
              open ? `${copy.close} menu` : `Open ${copy.menu.toLowerCase()}`
            }
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-[13px] font-semibold leading-none transition-colors focus-visible:outline-2 focus-visible:outline-offset-2",
              open
                ? "bg-[#D9411E] text-white hover:bg-[#B83214] focus-visible:outline-[#F5CC65]"
                : "bg-[#161413] text-white hover:bg-[#292524] focus-visible:outline-[var(--accent-crimson)]"
            )}
          >
            <span>{open ? copy.close : copy.menu}</span>
            {open ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </div>
      </header>

      {open && (
        <div
          id="option-wheel-nav"
          role="dialog"
          aria-modal="true"
          aria-label={copy.navLabel}
          className="fixed inset-0 z-[55] overflow-hidden bg-[#161413]/[0.97] text-[#FAF8F5] backdrop-blur-md"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_28%_50%,rgba(217,65,30,0.18)_0%,rgba(22,20,19,0)_58%),radial-gradient(ellipse_at_85%_20%,rgba(245,204,101,0.09)_0%,transparent_45%)]"
          />

          <div className="relative z-10 mx-auto flex h-full w-full max-w-[1200px] flex-col justify-between px-5 pt-[88px] pb-7 sm:px-8 lg:grid lg:grid-cols-12 lg:items-center lg:gap-10 lg:px-10">
            {/* Primary Curved Option Wheel */}
            <div className="relative flex flex-1 items-center lg:col-span-8">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 items-center gap-3"
              >
                <span className="h-2.5 w-2.5 shrink-0 rotate-45 bg-[#D9411E] shadow-[0_0_12px_rgba(217,65,30,0.8)]" />
                <span className="h-px flex-1 bg-gradient-to-r from-[#D9411E]/55 via-white/10 to-transparent" />
              </div>

              <OptionWheel
                items={items.map((it) => it.label)}
                defaultSelected={safeActiveIndex}
                onChange={(idx) => setActiveIndex(idx)}
                onActivate={(idx) => {
                  const target = items[idx];
                  if (target) handleNavigate(target.link);
                }}
                textColor="#78716C"
                activeColor="#FAF8F5"
                numberColor="#F27A5E"
                side="left"
                fontSize={isCompact ? 2.05 : 3.25}
                spacing={1.48}
                curve={1.25}
                tilt={8}
                blur={1.5}
                fade={0.26}
                minOpacity={0.14}
                smoothing={165}
                inset={isCompact ? 22 : 52}
                loop={true}
                draggable={true}
                showNumbers={true}
                autoFocus={true}
                ariaLabel={copy.navLabel}
                className="relative z-10 h-[min(56vh,420px)] w-full sm:h-[min(68vh,540px)]"
              />
            </div>

            {/* Secondary Action & Connect Rail */}
            <aside className="flex flex-col gap-6 border-t border-white/10 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#A8A29E]">
                  {copy.navLabel}
                </span>
                <span className="font-mono text-xs font-semibold text-[#F27A5E]">
                  {String(safeActiveIndex + 1).padStart(2, "0")} /{" "}
                  {String(items.length).padStart(2, "0")}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                {activeItem && (
                  <button
                    type="button"
                    onClick={() => handleNavigate(activeItem.link)}
                    className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#D9411E] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-10px_rgba(217,65,30,0.55)] transition-colors hover:bg-[#B83214] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5CC65]"
                  >
                    <span>
                      {copy.jumpLabel} {activeItem.label}
                    </span>
                    <span aria-hidden="true">&rarr;</span>
                  </button>
                )}

                <p className="font-mono text-[11px] leading-relaxed text-[#A8A29E]">
                  {copy.wheelHint}
                </p>
              </div>

              <div className="flex flex-col gap-3 border-t border-white/10 pt-4">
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
                        if (!s.external) setOpen(false);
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
            </aside>
          </div>
        </div>
      )}
    </>
  );
}
