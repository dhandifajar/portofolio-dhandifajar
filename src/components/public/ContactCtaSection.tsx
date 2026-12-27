import { ArrowDown } from "lucide-react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { CopyEmailButton } from "./CopyEmailButton";
import { ContactGlitchBackdrop } from "./ContactGlitchBackdrop";
import { ThermalReceiptPrinter } from "./ThermalReceiptPrinter";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { SiteSettingsRow } from "@/types/database";

interface ContactCtaSectionProps {
  locale: Locale;
  copy: Dictionary["cta"];
  heroCopy: Dictionary["hero"];
  receiptCopy: Dictionary["receipt"];
  settings: SiteSettingsRow;
}

export function ContactCtaSection({
  locale,
  copy,
  heroCopy,
  receiptCopy,
  settings,
}: ContactCtaSectionProps) {
  const cvUrl = pickLocalized(locale, settings.cv_url_en, settings.cv_url_id);

  return (
    <section id="contact" className="py-12">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <AnimatedContent distance={28} duration={0.7} threshold={0.12}>
          <div className="relative overflow-hidden grid grid-cols-1 items-center gap-10 rounded-[24px] border border-[#292524] bg-[#161413] p-8 sm:p-12 lg:grid-cols-12 lg:gap-12 text-[#FAF8F5]">
          <ContactGlitchBackdrop />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_24%_50%,rgba(22,20,19,0.66)_0%,rgba(22,20,19,0.24)_52%,rgba(22,20,19,0.06)_100%)]"
          />

          <div className="relative z-10 flex flex-col gap-6 lg:col-span-7">
            <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#F27A5E]">
              {copy.tag}
            </span>

            <h2 className="flex flex-wrap items-baseline gap-x-3 font-sans text-[2rem] sm:text-[2.75rem] font-bold leading-[1.08] tracking-[-0.03em]">
              <span>{copy.titleSans}</span>
              <span className="font-serif text-[1.18em] font-normal italic text-[#F27A5E]">
                {copy.titleSerif}
              </span>
            </h2>

            <p className="max-w-[540px] text-[15px] sm:text-base leading-[1.65] text-[#D6D3D1]">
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

          <div className="relative z-10 flex justify-center lg:col-span-5 lg:justify-end">
            <ThermalReceiptPrinter
              email={settings.email}
              isOpenToWork={settings.is_open_to_work}
              copy={receiptCopy}
            />
          </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
