import Link from "next/link";
import Image from "next/image";
import type { Locale } from "@/types/i18n";
import { pickLocalized } from "@/types/i18n";
import type { ProjectRow } from "@/types/database";
import type { Dictionary } from "@/data/i18n";

interface SelectedWorksSectionProps {
  locale: Locale;
  copy: Dictionary["works"];
  projects: ProjectRow[];
}

export function SelectedWorksSection({
  locale,
  copy,
  projects,
}: SelectedWorksSectionProps) {
  const prefix = locale === "id" ? "/id" : "";
  const lead = projects[0];
  const rest = projects.slice(1, 3);

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-hairline)] py-20"
    >
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-9 px-5 sm:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex flex-col gap-2">
            <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
              {projects.length > 0
                ? `[ 01 — ${String(projects.length).padStart(2, "0")} / ${copy.tag.slice(2, -2)} ]`
                : copy.tag}
            </span>
            <h2 className="flex items-baseline gap-2.5 font-sans text-[2.25rem] sm:text-[2.5rem] font-bold tracking-[-0.03em] text-[var(--ink-primary)]">
              <span>{copy.titleSans}</span>
              <span className="font-serif text-[1.18em] font-normal italic text-[var(--accent-crimson)]">
                {copy.titleSerif}
              </span>
            </h2>
          </div>

          <Link
            href={`${prefix}/projects`}
            className="text-sm font-semibold text-[var(--accent-crimson)] transition-opacity hover:opacity-80"
          >
            {copy.viewAll}
          </Link>
        </div>

        {!lead ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center text-sm text-[var(--ink-secondary)]">
            {copy.emptyState}
          </div>
        ) : (
          <>
            <article className="group grid grid-cols-1 items-center gap-7 rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-7 lg:grid-cols-12 lg:gap-10">
              <Link
                href={`${prefix}/projects/${lead.slug}`}
                className="relative aspect-[16/10] w-full overflow-hidden rounded-[14px] lg:col-span-6"
              >
                {lead.cover_url ? (
                  <Image
                    src={lead.cover_url}
                    alt={
                      pickLocalized(locale, lead.cover_alt_en, lead.cover_alt_id) ||
                      pickLocalized(locale, lead.title_en, lead.title_id)
                    }
                    fill
                    sizes="(max-width: 1024px) 100vw, 540px"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#DF4A23] via-[#A82414] to-[#681107] p-6">
                    <div className="flex items-center justify-between">
                      <span className="rounded-md bg-white/15 px-2.5 py-1 font-mono text-[10px] font-medium text-white">
                        {copy.featuredTag}
                      </span>
                      <span className="font-mono text-[10px] text-[#FFE4DF]/80">
                        {copy.coverSlot}
                      </span>
                    </div>

                    <div className="flex flex-col gap-2.5 rounded-xl bg-[var(--bg-canvas)] p-4 sm:p-5 shadow-lg">
                      <span className="font-mono text-[10px] font-medium text-[var(--accent-crimson)]">
                        [ LIVE CASE STUDY ]
                      </span>
                      <p className="font-sans text-base sm:text-lg font-bold tracking-tight text-[var(--ink-primary)]">
                        {pickLocalized(locale, lead.title_en, lead.title_id)}
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {lead.impact_metrics?.slice(0, 3).map((m, i) => (
                          <span
                            key={i}
                            className="rounded-md bg-[var(--accent-soft)] px-2 py-0.5 font-mono text-[10px] font-medium text-[var(--accent-crimson)]"
                          >
                            {m.value} {pickLocalized(locale, m.label_en, m.label_id)}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </Link>

              <div className="flex flex-col gap-4 lg:col-span-6">
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                  {lead.year} &middot; {lead.category}
                </p>

                <Link href={`${prefix}/projects/${lead.slug}`}>
                  <h3 className="font-sans text-2xl sm:text-[1.75rem] font-bold leading-[1.2] tracking-[-0.025em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-crimson)]">
                    {pickLocalized(locale, lead.title_en, lead.title_id)}
                  </h3>
                </Link>

                <p className="text-[15px] leading-[1.65] text-[var(--ink-secondary)]">
                  {pickLocalized(locale, lead.summary_en, lead.summary_id)}
                </p>

                {lead.impact_metrics && lead.impact_metrics.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {lead.impact_metrics.slice(0, 2).map((metric, idx) => (
                      <span
                        key={idx}
                        className="rounded-lg bg-[var(--accent-soft)] px-3 py-1.5 font-mono text-[11px] font-medium text-[var(--accent-crimson)]"
                      >
                        {metric.value} &middot;{" "}
                        {pickLocalized(locale, metric.label_en, metric.label_id)}
                      </span>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  {lead.tech_stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <Link
                  href={`${prefix}/projects/${lead.slug}`}
                  className="mt-1 w-fit text-sm font-semibold text-[var(--accent-crimson)] hover:underline"
                >
                  {copy.readCaseStudy}
                </Link>
              </div>
            </article>

            {rest.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                {rest.map((project, idx) => {
                  const title = pickLocalized(
                    locale,
                    project.title_en,
                    project.title_id
                  );
                  const summary = pickLocalized(
                    locale,
                    project.summary_en,
                    project.summary_id
                  );
                  const firstMetric = project.impact_metrics?.[0];

                  return (
                    <article
                      key={project.id}
                      className="group flex flex-col gap-4 rounded-[18px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 transition-transform duration-200 hover:-translate-y-0.5"
                    >
                      <Link
                        href={`${prefix}/projects/${project.slug}`}
                        className="relative aspect-[16/10] w-full overflow-hidden rounded-xl"
                      >
                        {project.cover_url ? (
                          <Image
                            src={project.cover_url}
                            alt={
                              pickLocalized(
                                locale,
                                project.cover_alt_en,
                                project.cover_alt_id
                              ) || title
                            }
                            fill
                            sizes="(max-width: 768px) 100vw, 560px"
                            className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        ) : (
                          <div
                            className={`flex h-full w-full flex-col justify-between p-5 ${
                              idx % 2 === 0
                                ? "bg-gradient-to-br from-[#292524] to-[#161413]"
                                : "bg-gradient-to-br from-[#4A1A12] to-[#1D1210]"
                            }`}
                          >
                            <span className="font-mono text-[10px] tracking-wider text-white/75">
                              [ {String(idx + 2).padStart(2, "0")} / {copy.coverSlot} ]
                            </span>
                            <div className="flex flex-col gap-2 rounded-lg border border-white/15 bg-white/10 p-4">
                              <div className="h-2 w-32 rounded-full bg-white/50" />
                              <div className="h-1.5 w-48 rounded-full bg-white/25" />
                              <div className="h-1.5 w-40 rounded-full bg-white/20" />
                            </div>
                          </div>
                        )}
                      </Link>

                      <div className="flex flex-1 flex-col gap-3">
                        <p className="font-mono text-[11px] uppercase tracking-[0.06em] text-[var(--ink-muted)]">
                          {project.year} &middot; {project.category}
                        </p>
                        <Link href={`${prefix}/projects/${project.slug}`}>
                          <h3 className="font-sans text-xl font-bold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent-crimson)]">
                            {title}
                          </h3>
                        </Link>
                        <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                          {summary}
                        </p>
                        {firstMetric && (
                          <span className="w-fit rounded-md bg-[var(--accent-soft)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--accent-crimson)]">
                            {firstMetric.value} &middot;{" "}
                            {pickLocalized(
                              locale,
                              firstMetric.label_en,
                              firstMetric.label_id
                            )}
                          </span>
                        )}
                        <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                          <div className="flex flex-wrap gap-1.5">
                            {project.tech_stack.slice(0, 4).map((tech) => (
                              <span
                                key={tech}
                                className="rounded-md bg-[var(--bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--ink-secondary)]"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                          <Link
                            href={`${prefix}/projects/${project.slug}`}
                            className="text-[13px] font-semibold text-[var(--accent-crimson)] hover:underline"
                          >
                            {copy.readCaseStudy}
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
