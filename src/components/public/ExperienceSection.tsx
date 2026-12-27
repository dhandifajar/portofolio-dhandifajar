import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";

interface ExperienceSectionProps {
  locale: Locale;
  copy: Dictionary["experience"];
}

export function ExperienceSection({ locale, copy }: ExperienceSectionProps) {
  return (
    <section
      id="experience"
      className="border-t border-[var(--border-hairline)] py-20"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-9 px-5 sm:px-8">
        <AnimatedContent distance={22} duration={0.6} threshold={0.12}>
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
              {copy.tag}
            </span>
            <h2 className="flex items-baseline gap-2.5 font-sans text-[2.25rem] sm:text-[2.5rem] font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
              <span>{copy.titleSans}</span>
              <span className="font-serif text-[1.18em] font-normal italic text-[var(--accent-crimson)]">
                {copy.titleSerif}
              </span>
            </h2>
          </div>
        </AnimatedContent>

        <AnimatedContent
          distance={24}
          duration={0.6}
          stagger={0.1}
          threshold={0.12}
          className="flex flex-col border-t border-[var(--border-hairline)]"
        >
          {profileData.experience.map((item, idx) => (
            <div
              key={idx}
              className="grid grid-cols-1 gap-3 border-b border-[var(--border-hairline)] py-7 md:grid-cols-12 md:gap-8"
            >
              <div className="md:col-span-3">
                <span className="font-mono text-xs text-[var(--ink-muted)]">
                  {pickLocalized(locale, item.period_en, item.period_id)}
                </span>
              </div>
              <div className="flex flex-col gap-2 md:col-span-9">
                <h3 className="font-sans text-xl font-bold text-[var(--ink-primary)]">
                  {item.role}
                </h3>
                <p className="text-sm font-medium text-[var(--accent-crimson)]">
                  {item.company}
                </p>
                <ul className="mt-1 flex flex-col gap-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {(locale === "id" ? item.bullets_id : item.bullets_en).map(
                    (bullet, bi) => (
                      <li key={bi} className="flex gap-2">
                        <span className="text-[var(--accent-crimson)]">&bull;</span>
                        <span>{bullet}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            </div>
          ))}

          <div className="grid grid-cols-1 gap-2 py-6 md:grid-cols-12 md:gap-8 md:items-center">
            <div className="md:col-span-3">
              <span className="font-mono text-xs text-[var(--ink-muted)]">
                {copy.educationTag}
              </span>
            </div>
            <div className="md:col-span-9">
              <p className="text-[15px] font-semibold text-[var(--ink-primary)]">
                {pickLocalized(
                  locale,
                  profileData.education_en,
                  profileData.education_id
                )}
              </p>
            </div>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
