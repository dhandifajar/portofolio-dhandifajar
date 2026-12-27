import AnimatedContent from "@/components/reactbits/AnimatedContent";
import ScrollReveal from "@/components/reactbits/ScrollReveal";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { LanyardShowcase } from "./LanyardShowcase";

interface AboutSectionProps {
  locale: Locale;
  copy: Dictionary["about"];
}

export function AboutSection({ locale, copy }: AboutSectionProps) {
  const bio = pickLocalized(
    locale,
    profileData.aboutParagraph_en,
    profileData.aboutParagraph_id
  );

  return (
    <section
      id="about"
      className="border-t border-[var(--border-hairline)] py-20"
    >
      <div className="mx-auto grid w-full max-w-[1200px] grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12">
        <AnimatedContent
          direction="horizontal"
          reverse={true}
          distance={28}
          duration={0.75}
          threshold={0.12}
          className="lg:col-span-5"
        >
          <LanyardShowcase
            badgeTag={copy.lanyardBadgeTag}
            hint={copy.lanyardHint}
            portraitSrc="/images/dhandi-portrait.jpg"
            name={profileData.name}
            role="Fullstack SWE"
          />
        </AnimatedContent>

        <div className="flex flex-col gap-7 lg:col-span-7">
          <AnimatedContent distance={22} duration={0.6} threshold={0.12}>
            <div className="flex flex-col gap-3">
              <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
                {copy.tag}
              </span>
              <h2 className="flex flex-wrap items-baseline gap-x-3 font-sans text-[2.25rem] sm:text-[2.6rem] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ink-primary)]">
                <span>{copy.titleSans}</span>
                <span className="font-serif text-[1.16em] font-normal italic text-[var(--accent-crimson)]">
                  {copy.titleSerif}
                </span>
              </h2>
            </div>
          </AnimatedContent>

          <ScrollReveal
            as="p"
            mode="enter"
            effect="fade"
            enableBlur={true}
            blurStrength={3}
            baseOpacity={0.18}
            baseRotation={0}
            stagger={0.016}
            duration={0.55}
            containerClassName="my-0 max-w-[60ch]"
            textClassName="text-[16px] sm:text-[17px] font-normal leading-[1.7] text-[var(--ink-secondary)]"
          >
            {bio}
          </ScrollReveal>

          <AnimatedContent
            distance={18}
            duration={0.55}
            stagger={0.08}
            threshold={0.12}
            className="grid grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {copy.facts.map((fact) => (
              <div
                key={fact.label}
                className="flex flex-col gap-1 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3.5"
              >
                <span className="font-mono text-[10px] font-medium tracking-[0.08em] text-[var(--ink-muted)]">
                  {fact.label}
                </span>
                <span className="text-[14px] font-bold text-[var(--ink-primary)]">
                  {fact.value}
                </span>
              </div>
            ))}
          </AnimatedContent>

          <div className="flex flex-col gap-3 pt-1">
            <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--accent-crimson)]">
              {copy.principlesHeading}
            </span>

            <AnimatedContent
              distance={20}
              duration={0.6}
              stagger={0.09}
              threshold={0.12}
              className="flex flex-col gap-3"
            >
              {profileData.principles.map((item) => (
                <div
                  key={item.number}
                  className="group flex items-start gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 sm:p-5 transition-colors hover:border-[var(--accent-crimson)]/40"
                >
                  <span className="shrink-0 font-mono text-xs font-semibold text-[var(--accent-crimson)] pt-0.5">
                    [ {item.number} ]
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-[15px] font-bold text-[var(--ink-primary)]">
                      {pickLocalized(locale, item.title_en, item.title_id)}
                    </h3>
                    <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {pickLocalized(
                        locale,
                        item.description_en,
                        item.description_id
                      )}
                    </p>
                  </div>
                </div>
              ))}
            </AnimatedContent>
          </div>
        </div>
      </div>
    </section>
  );
}
