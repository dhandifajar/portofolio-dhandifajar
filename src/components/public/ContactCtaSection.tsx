import { ArrowDown } from "lucide-react";
import { CopyEmailButton } from "./CopyEmailButton";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { SiteSettingsRow } from "@/types/database";

interface ContactCtaSectionProps {
  locale: Locale;
  copy: Dictionary["cta"];
  heroCopy: Dictionary["hero"];
  settings: SiteSettingsRow;
}

export function ContactCtaSection({
  locale,
  copy,
  heroCopy,
  settings,
}: ContactCtaSectionProps) {
  const cvUrl = pickLocalized(locale, settings.cv_url_en, settings.cv_url_id);

  return (
    <section id="contact" className="py-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 rounded-[24px] bg-[#161413] p-8 sm:p-14 text-[#FAF8F5]">
          <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#F27A5E]">
            {copy.tag}
          </span>

          <h2 className="flex flex-wrap items-baseline gap-x-3 font-sans text-[2rem] sm:text-[2.75rem] font-bold leading-[1.08] tracking-[-0.03em]">
            <span>{copy.titleSans}</span>
            <span className="font-serif text-[1.18em] font-normal italic text-[#F27A5E]">
              {copy.titleSerif}
            </span>
          </h2>

          <p className="max-w-[600px] text-[15px] sm:text-base leading-[1.65] text-[#D6D3D1]">
            {copy.subtitle}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <CopyEmailButton
              email={settings.email}
              label={heroCopy.copyEmail}
              copiedLabel={heroCopy.emailCopied}
              variant="dark"
            />

            {cvUrl && (
              <a
                href={cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#44403C] bg-[#292524] px-5 py-3 text-sm font-semibold text-[#FAF8F5] transition-colors hover:border-[#78716C]"
              >
                <span>{heroCopy.downloadCv}</span>
                <ArrowDown className="h-4 w-4" />
              </a>
            )}

            {settings.linkedin_url && (
              <a
                href={settings.linkedin_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 font-mono text-[13px] text-[#D6D3D1] transition-colors hover:text-white"
              >
                LinkedIn ↗
              </a>
            )}

            {settings.github_url && (
              <a
                href={settings.github_url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-2 font-mono text-[13px] text-[#D6D3D1] transition-colors hover:text-white"
              >
                GitHub ↗
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
