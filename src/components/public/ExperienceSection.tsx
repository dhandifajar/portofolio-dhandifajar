import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import { profileData } from "@/data/profile";
import { ExperienceRootTree } from "./ExperienceRootTree";

interface ExperienceSectionProps {
  locale: Locale;
  copy: Dictionary["experience"];
}

export function ExperienceSection({ locale, copy }: ExperienceSectionProps) {
  const education = pickLocalized(
    locale,
    profileData.education_en,
    profileData.education_id
  );

  return (
    <section id="experience" className="py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 sm:px-8">
        <AnimatedContent distance={22} duration={0.6} threshold={0.12}>
          <div className="flex flex-col items-center gap-2 text-center">
            <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
              {copy.tag}
            </span>
            <h2 className="flex items-baseline justify-center gap-2.5 font-sans text-[2.25rem] font-bold tracking-[-0.03em] text-[var(--ink-primary)] sm:text-[2.6rem]">
              <span>{copy.titleSans}</span>
              <span className="font-serif text-[1.18em] font-normal italic text-[var(--accent-crimson)]">
                {copy.titleSerif}
              </span>
            </h2>
          </div>
        </AnimatedContent>

        <ExperienceRootTree
          locale={locale}
          copy={copy}
          items={profileData.experience}
          education={education}
        />
      </div>
    </section>
  );
}
