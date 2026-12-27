import { ArrowDown } from "lucide-react";
import { FloatingCursorKeyword } from "./FloatingCursorKeyword";
import { CopyEmailButton } from "./CopyEmailButton";
import { HeroAsciiCompanion } from "./HeroAsciiCompanion";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { SiteSettingsRow } from "@/types/database";

interface HeroSectionProps {
  locale: Locale;
  copy: Dictionary["hero"];
  settings: SiteSettingsRow;
}

export function HeroSection({ locale, copy, settings }: HeroSectionProps) {
  const cvUrl = pickLocalized(locale, settings.cv_url_en, settings.cv_url_id);
  const availability = pickLocalized(
    locale,
    settings.availability_en,
    settings.availability_id
  );
  const prefix = locale === "id" ? "/id" : "";

  return (
    <section
      id="hero"
      className="mx-auto flex w-full max-w-[1200px] flex-col items-center px-5 pt-28 pb-16 sm:px-8 sm:pt-32 sm:pb-20 text-center"
    >
      <div className="mb-7 flex flex-wrap items-center justify-center gap-3">
        <span className="font-mono text-[11px] sm:text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
          {copy.roleTag}
        </span>

        {settings.is_open_to_work && (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-open-bg)] px-3 py-1 text-xs font-semibold text-[var(--status-open)]">
            <span className="h-1.5 w-1.5 rounded-full bg-[var(--status-open)]" />
            {availability}
          </span>
        )}

        <span className="hidden sm:inline font-mono text-xs text-[var(--ink-muted)]">
          {copy.regionTag}
        </span>
      </div>

      <h1 className="flex flex-col items-center gap-2 sm:gap-3 font-sans text-[2.45rem] sm:text-[3.75rem] lg:text-[4.35rem] font-bold leading-[1.03] tracking-[-0.035em] text-[var(--ink-primary)]">
        <span className="flex flex-wrap items-baseline justify-center gap-x-3 sm:gap-x-4">
          <span>{copy.headlineLine1Sans}</span>
          <span className="font-serif text-[1.16em] font-normal italic leading-[0.9] text-[var(--accent-crimson)]">
            {copy.headlineLine1Serif}
          </span>
        </span>
        <span className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2 sm:gap-x-4">
          <span>{copy.headlineLine2Prefix}</span>
          <FloatingCursorKeyword
            words={copy.rotatingKeywords}
            hintLabel={copy.keywordHint}
          />
        </span>
      </h1>

      <p className="mt-8 max-w-[640px] text-[15px] sm:text-[17px] leading-[1.68] text-[var(--ink-secondary)]">
        {copy.intro}
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a
          href={cvUrl || `${prefix || "/"}#contact`}
          target={cvUrl ? "_blank" : undefined}
          rel={cvUrl ? "noopener noreferrer" : undefined}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--accent-crimson)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-hover)]"
        >
          <span>{copy.downloadCv}</span>
          <ArrowDown className="h-4 w-4" />
        </a>

        <a
          href="#projects"
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#292524]"
        >
          <span>{copy.selectedWorks}</span>
          <ArrowDown className="h-4 w-4" />
        </a>

        <CopyEmailButton
          email={settings.email}
          label={copy.copyEmail}
          copiedLabel={copy.emailCopied}
          variant="light"
        />
      </div>

      <div className="mt-10 w-full max-w-[820px] sm:mt-11">
        <HeroAsciiCompanion
          messages={copy.catMessages}
          ariaLabel={copy.catAria}
        />

        <div className="grid w-full grid-cols-1 gap-4 border-y border-[var(--border-hairline)] py-5 sm:grid-cols-3 sm:gap-6">
          <div className="flex flex-col items-center gap-1">
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--ink-muted)]">
              {copy.ledgerRoleLabel}
            </span>
            <span className="text-[13px] font-semibold text-[var(--ink-primary)]">
              {copy.ledgerRoleValue}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1 sm:border-x sm:border-[var(--border-hairline)]">
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--ink-muted)]">
              {copy.ledgerFocusLabel}
            </span>
            <span className="text-[13px] font-semibold text-[var(--ink-primary)]">
              {copy.ledgerFocusValue}
            </span>
          </div>

          <div className="flex flex-col items-center gap-1">
            <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--ink-muted)]">
              {copy.ledgerProfilesLabel}
            </span>
            <span className="flex items-center gap-3 text-[13px] font-semibold text-[var(--ink-primary)]">
              {settings.github_url && (
                <a
                  href={settings.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--accent-crimson)]"
                >
                  GitHub ↗
                </a>
              )}
              {settings.linkedin_url ? (
                <a
                  href={settings.linkedin_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[var(--accent-crimson)]"
                >
                  LinkedIn ↗
                </a>
              ) : (
                <span className="text-[var(--ink-muted)] font-normal">LinkedIn</span>
              )}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
