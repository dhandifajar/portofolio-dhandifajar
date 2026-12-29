import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { SiteSettingsRow } from "@/types/database";
import { ContactGlitchBackdrop } from "./ContactGlitchBackdrop";
import { DirectContactHub } from "./DirectContactHub";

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
          <div className="relative overflow-hidden rounded-[24px] border border-[#292524] bg-[#161413] p-6 text-[#FAF8F5] sm:p-10 lg:p-12">
            <ContactGlitchBackdrop />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] bg-[radial-gradient(ellipse_at_24%_50%,rgba(22,20,19,0.72)_0%,rgba(22,20,19,0.34)_52%,rgba(22,20,19,0.08)_100%)]"
            />

            <DirectContactHub
              locale={locale}
              copy={copy}
              heroCopy={heroCopy}
              receiptCopy={receiptCopy}
              email={settings.email}
              isOpenToWork={settings.is_open_to_work}
              cvUrl={cvUrl}
              linkedinUrl={settings.linkedin_url}
              githubUrl={settings.github_url}
            />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
