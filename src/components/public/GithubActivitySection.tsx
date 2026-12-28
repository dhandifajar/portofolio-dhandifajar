import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Locale } from "@/types/i18n";
import type { Dictionary } from "@/data/i18n";
import type { GithubActivityData } from "@/lib/queries/github";
import { GithubActivitySkyline } from "./GithubActivitySkyline";

interface GithubActivitySectionProps {
  locale: Locale;
  copy: Dictionary["activity"];
  data: GithubActivityData;
  githubUrl: string | null;
}

export function GithubActivitySection({
  locale,
  copy,
  data,
  githubUrl,
}: GithubActivitySectionProps) {
  return (
    <section
      id="activity"
      className="relative overflow-hidden bg-[#161413] py-14 text-[#FAF8F5] sm:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(168,36,20,0.16)_0%,transparent_55%)]"
      />
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <AnimatedContent distance={28} duration={0.7} threshold={0.12}>
          <div className="flex flex-col gap-5">
            <div className="flex flex-col gap-2">
              <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#F27A5E]">
                {copy.tag}
              </span>
              <h2 className="flex flex-wrap items-baseline gap-x-3 font-sans text-[2rem] sm:text-[2.6rem] font-bold leading-[1.06] tracking-[-0.03em]">
                <span>{copy.titleSans}</span>
                <span className="font-serif text-[1.18em] font-normal italic text-[#F27A5E]">
                  {copy.titleSerif}
                </span>
              </h2>
              <p className="max-w-[540px] text-sm sm:text-[15px] font-normal leading-relaxed text-[#A8A29E]">
                {copy.subtitle}
              </p>
            </div>

            <GithubActivitySkyline
              locale={locale}
              data={data}
              githubUrl={githubUrl}
              labels={{
                last12Months: copy.last12Months,
                contributionsLabel: copy.contributionsLabel,
                contributionSingular: copy.contributionSingular,
                contributionPlural: copy.contributionPlural,
                inLast12: copy.inLast12,
                inYear: copy.inYear,
                emptyNotice: copy.emptyNotice,
              }}
            />
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
