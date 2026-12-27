import Link from "next/link";
import { ArrowUpRight, FileText, Mail } from "lucide-react";
import type { Locale } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { AsciiPeekingCharacter } from "./AsciiPeekingCharacter";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ParticleTextFooter } from "./ParticleTextFooter";

interface SiteFooterProps {
  locale: Locale;
  copy: Dictionary["footer"];
  navCopy: Dictionary["nav"];
  email: string;
  githubUrl: string | null;
  linkedinUrl: string | null;
  cvUrl: string | null;
  isOpenToWork: boolean;
}

export function SiteFooter({
  locale,
  copy,
  navCopy,
  email,
  githubUrl,
  linkedinUrl,
  cvUrl,
  isOpenToWork,
}: SiteFooterProps) {
  const prefix = locale === "id" ? "/id" : "";
  const homeHref = prefix || "/";

  const navLinks = [
    { label: navCopy.home, href: homeHref },
    { label: navCopy.coreStack, href: `${prefix}/#stack` },
    { label: navCopy.about, href: `${prefix}/#about` },
    { label: navCopy.projects, href: `${prefix}/projects` },
    { label: navCopy.experience, href: `${prefix}/#experience` },
    { label: navCopy.activity, href: `${prefix}/#activity` },
    { label: navCopy.contact, href: `${prefix}/#contact` },
  ];

  return (
    <footer className="mt-auto w-full">
      {/* Seamless Warm Cream transition band with peeking ASCII mascot */}
      <div className="bg-[var(--bg-canvas)] pt-14 sm:pt-20">
        <AsciiPeekingCharacter
          quips={copy.mascotQuips}
          ariaLabel={copy.mascotAria}
        />
        <div aria-hidden="true" className="w-full overflow-hidden">
          <div className="footer-checker-row-1" />
          <div className="footer-checker-row-2" />
          <div className="footer-checker-row-3" />
        </div>
      </div>

      {/* Full-bleed Obsidian monumental footer body with subtle Crimson atmosphere */}
      <div className="relative overflow-hidden bg-[#161413] text-[#FAF8F5]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(168,36,20,0.2)_0%,rgba(22,20,19,0)_56%)]"
        />

        <div className="relative z-10">
        {/* Upper 3-column editorial band */}
        <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 gap-10 px-5 pt-14 pb-8 sm:px-8 md:grid-cols-12 md:items-start md:pt-16">
          {/* Column 1: Navigation */}
          <div className="flex flex-col gap-4 md:col-span-4">
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#A8A29E]">
              [ {copy.navHeading.toUpperCase()} ]
            </span>
            <nav
              aria-label={copy.navHeading}
              className="grid grid-cols-2 gap-x-6 gap-y-2.5"
            >
              {navLinks.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="w-fit text-sm text-[#D6D3D1] transition-colors hover:text-[#F27A5E]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          {/* Column 2: Centered "Say Hi!" Action Hub */}
          <div className="flex flex-col items-start gap-3 text-left md:col-span-4 md:items-center md:text-center">
            <h2 className="font-sans text-2xl font-bold tracking-[-0.025em] text-[#FAF8F5] sm:text-[1.75rem]">
              {copy.sayHiTitle}
            </h2>
            <p className="max-w-[280px] text-sm leading-relaxed text-[#A8A29E]">
              {copy.sayHiSubtitle}
            </p>
            <a
              href={`mailto:${email}`}
              className="mt-1 inline-flex items-center gap-2 rounded-full bg-[#D9411E] px-6 py-3 text-sm font-semibold text-white shadow-[0_12px_28px_-8px_rgba(217,65,30,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#B83214]"
            >
              <span>{copy.sayHiCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Column 3: Connect, Status & Locale Switcher */}
          <div className="flex flex-col items-start gap-4 md:col-span-4 md:items-end">
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[#A8A29E]">
              [ {copy.connectHeading.toUpperCase()} ]
            </span>

            <div className="flex flex-wrap items-center gap-2 md:justify-end">
              {githubUrl && (
                <a
                  href={githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                  </svg>
                  <span>GitHub</span>
                </a>
              )}

              {linkedinUrl && (
                <a
                  href={linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E]"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-3.5 w-3.5"
                    aria-hidden="true"
                  >
                    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                  </svg>
                  <span>LinkedIn</span>
                </a>
              )}

              <a
                href={`mailto:${email}`}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E]"
              >
                <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Email</span>
              </a>

              {cvUrl && (
                <a
                  href={cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-medium text-[#FAF8F5] transition-colors hover:border-[#F27A5E] hover:text-[#F27A5E]"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{navCopy.cv}</span>
                </a>
              )}
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-[11px] text-[#D6D3D1]">
              <span
                aria-hidden="true"
                className={
                  isOpenToWork
                    ? "h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]"
                    : "h-2 w-2 rounded-full bg-amber-400"
                }
              />
              <span>{isOpenToWork ? copy.statusOpen : copy.statusBusy}</span>
            </div>

            <LocaleSwitcher locale={locale} variant="dark" />

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 font-mono text-[11px] text-[#78716C] md:justify-end">
              <span>
                &copy; {profileData.year} {profileData.name}
              </span>
              <a
                href="#main-content"
                className="font-medium text-[#A8A29E] transition-colors hover:text-[#F27A5E]"
              >
                {copy.backToTop}
              </a>
            </div>
          </div>
        </div>

        {/* Reference-inspired Closing Editorial Row + Flush Edge-to-Edge ParticleText */}
        <div className="border-t border-white/10 pt-10 sm:pt-14">
          <div className="mx-auto flex w-full max-w-[1440px] flex-col items-start justify-between gap-5 px-5 pb-3 sm:px-8 lg:flex-row lg:items-end lg:px-10 lg:pb-4">
            <p className="max-w-[460px] text-[13px] leading-[1.6] text-[#D6D3D1] sm:text-sm">
              {copy.closingNote}
            </p>
            <a
              href={`mailto:${email}`}
              className="break-all font-sans text-[clamp(1.4rem,3.6vw,3rem)] font-bold leading-none tracking-[-0.03em] text-[#FAF8F5] transition-colors hover:text-[#F27A5E] sm:break-normal"
            >
              {email}
            </a>
          </div>

          <ParticleTextFooter />
        </div>
        </div>
      </div>
    </footer>
  );
}
