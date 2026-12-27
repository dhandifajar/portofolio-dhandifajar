import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { dictionary } from "@/data/i18n";
import { pickLocalized, type Locale } from "@/types/i18n";
import {
  getProjectBySlug,
  getPublishedProjects,
  getSiteSettings,
} from "@/lib/queries/projects";
import { renderMarkdownToHtml } from "@/lib/markdown";
import { buildBreadcrumbJsonLd, buildProjectJsonLd } from "@/lib/seo";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { SiteNavbar } from "./SiteNavbar";
import { SiteFooter } from "./SiteFooter";
import { JsonLd } from "./JsonLd";

interface CaseStudyViewProps {
  locale: Locale;
  slug: string;
}

export async function CaseStudyView({ locale, slug }: CaseStudyViewProps) {
  const [project, allProjects, settings] = await Promise.all([
    getProjectBySlug(slug),
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  if (!project) {
    notFound();
  }

  const copy = dictionary[locale];
  const prefix = locale === "id" ? "/id" : "";
  const title = pickLocalized(locale, project.title_en, project.title_id);
  const summary = pickLocalized(locale, project.summary_en, project.summary_id);
  const role = pickLocalized(locale, project.role_en, project.role_id);
  const problem = pickLocalized(locale, project.problem_en, project.problem_id);
  const solution = pickLocalized(locale, project.solution_en, project.solution_id);
  const markdown = pickLocalized(
    locale,
    project.content_md_en,
    project.content_md_id
  );
  const coverAlt =
    pickLocalized(locale, project.cover_alt_en, project.cover_alt_id) || title;
  const cvUrl = pickLocalized(locale, settings.cv_url_en, settings.cv_url_id);

  const renderedHtml = await renderMarkdownToHtml(markdown);

  const currentIdx = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject =
    currentIdx > 0 ? allProjects[currentIdx - 1] : null;
  const nextProject =
    currentIdx >= 0 && currentIdx < allProjects.length - 1
      ? allProjects[currentIdx + 1]
      : null;

  return (
    <>
      <JsonLd data={buildProjectJsonLd(project, locale)} />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: copy.nav.home, path: prefix || "/" },
          { name: copy.nav.projects, path: `${prefix}/projects` },
          { name: title, path: `${prefix}/projects/${project.slug}` },
        ])}
      />

      <SiteNavbar
        locale={locale}
        copy={copy.nav}
        cvUrl={cvUrl}
        email={settings.email}
        githubUrl={settings.github_url}
        linkedinUrl={settings.linkedin_url}
      />

      <main id="main-content" className="flex-1 pt-28 pb-16 sm:pt-32">
        <article className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 sm:px-8">
          <header className="flex flex-col gap-4">
            <Link
              href={`${prefix}/projects`}
              className="w-fit font-mono text-xs text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-crimson)]"
            >
              {copy.caseStudy.backToProjects}
            </Link>

            <p className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--accent-crimson)]">
              [ {project.year} &middot; {project.category} &middot; {role} ]
            </p>

            <h1 className="max-w-[900px] font-sans text-[2.25rem] sm:text-[3.25rem] font-bold leading-[1.08] tracking-[-0.03em] text-[var(--ink-primary)]">
              {title}
            </h1>

            <p className="max-w-[740px] text-base sm:text-[18px] leading-[1.65] text-[var(--ink-secondary)]">
              {summary}
            </p>

            {(project.live_url || project.repo_url) && (
              <div className="flex flex-wrap gap-3 pt-1">
                {project.live_url && (
                  <a
                    href={project.live_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full bg-[var(--accent-crimson)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-crimson-hover)]"
                  >
                    {copy.caseStudy.liveDemo}
                  </a>
                )}
                {project.repo_url && (
                  <a
                    href={project.repo_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-5 py-2.5 text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--ink-primary)]"
                  >
                    {copy.caseStudy.sourceCode}
                  </a>
                )}
              </div>
            )}
          </header>

          <section
            aria-label={copy.caseStudy.tldrLabel}
            className="overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]"
          >
            <div className="h-1 w-full bg-[var(--accent-crimson)]" />
            <div className="flex flex-col gap-6 p-6 sm:p-8">
              <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--accent-crimson)]">
                {copy.caseStudy.tldrLabel}
              </span>

              <div className="grid grid-cols-1 gap-7 md:grid-cols-12">
                <div className="flex flex-col gap-2 md:col-span-4">
                  <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                    {copy.caseStudy.problem}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {problem || summary}
                  </p>
                </div>

                <div className="flex flex-col gap-2 md:col-span-4">
                  <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                    {copy.caseStudy.solution}
                  </h2>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {solution || summary}
                  </p>
                </div>

                <div className="flex flex-col gap-2.5 md:col-span-4">
                  <h2 className="text-sm font-bold text-[var(--ink-primary)]">
                    {copy.caseStudy.outcomes}
                  </h2>
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-2">
                    {project.impact_metrics && project.impact_metrics.length > 0 ? (
                      project.impact_metrics.slice(0, 4).map((m, idx) => (
                        <div
                          key={idx}
                          className="rounded-xl bg-[var(--accent-soft)] p-3"
                        >
                          <p className="font-sans text-lg font-bold leading-tight text-[var(--accent-crimson)]">
                            {m.value}
                          </p>
                          <p className="mt-0.5 font-mono text-[10px] text-[var(--ink-secondary)]">
                            {pickLocalized(locale, m.label_en, m.label_id)}
                          </p>
                        </div>
                      ))
                    ) : (
                      <span className="font-mono text-xs text-[var(--ink-muted)]">—</span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-hairline)] pt-4">
                <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                  {copy.caseStudy.role}: {role} &middot; {copy.caseStudy.timeline}:{" "}
                  {project.year}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tech_stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[10px] text-[var(--ink-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[20px]">
            {project.cover_url ? (
              <Image
                src={project.cover_url}
                alt={coverAlt}
                fill
                priority
                fetchPriority="high"
                sizes="(max-width: 1200px) 100vw, 1140px"
                className="object-cover"
              />
            ) : (
              <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#B83018] to-[#681107] p-7 sm:p-10">
                <span className="font-mono text-[11px] text-[#FFE4DF]">
                  [ HERO COVER SLOT &middot; 16:9 ]
                </span>
                <div className="grid grid-cols-1 gap-4 rounded-2xl bg-[var(--bg-canvas)] p-6 sm:grid-cols-12">
                  <div className="flex flex-col gap-3 rounded-xl border border-[var(--border-hairline)] bg-white p-5 sm:col-span-4">
                    <span className="font-mono text-[10px] text-[var(--accent-crimson)]">
                      [ PUBLIC RSC + ISR ]
                    </span>
                    <div className="h-3 w-3/4 rounded-full bg-[var(--bg-subtle)]" />
                    <div className="h-2.5 w-1/2 rounded-full bg-[var(--bg-subtle)]" />
                  </div>
                  <div className="flex flex-col gap-3 rounded-xl bg-[#161413] p-5 sm:col-span-8">
                    <span className="font-mono text-[10px] text-[#F27A5E]">
                      [ CASE STUDY &middot; {project.category.toUpperCase()} ]
                    </span>
                    <p className="font-sans text-lg font-bold text-[#FAF8F5]">
                      {title}
                    </p>
                    <div className="h-2.5 w-2/3 rounded-full bg-[#292524]" />
                  </div>
                </div>
              </div>
            )}
          </div>

          {renderedHtml && (
            <AnimatedContent distance={24} duration={0.65} threshold={0.1}>
              <div
                className="case-prose mx-auto w-full max-w-[740px]"
                dangerouslySetInnerHTML={{ __html: renderedHtml }}
              />
            </AnimatedContent>
          )}

          {project.project_images && project.project_images.length > 0 && (
            <AnimatedContent distance={24} duration={0.65} threshold={0.1}>
              <section className="flex flex-col gap-4 pt-4">
                <span className="font-mono text-[11px] font-medium tracking-[0.06em] text-[var(--ink-muted)]">
                  {copy.caseStudy.galleryLabel}
                </span>
                <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                  {project.project_images.map((img) => {
                    const caption = pickLocalized(
                      locale,
                      img.caption_en,
                      img.caption_id
                    );
                    return (
                      <figure key={img.id} className="flex flex-col gap-2.5">
                        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
                          <Image
                            src={img.url}
                            alt={
                              pickLocalized(locale, img.alt_en, img.alt_id) ||
                              title
                            }
                            fill
                            sizes="(max-width: 768px) 100vw, 560px"
                            className="object-cover"
                          />
                        </div>
                        {caption && (
                          <figcaption className="font-mono text-[11px] text-[var(--ink-muted)]">
                            {caption}
                          </figcaption>
                        )}
                      </figure>
                    );
                  })}
                </div>
              </section>
            </AnimatedContent>
          )}

          {(prevProject || nextProject) && (
            <nav
              aria-label="Project navigation"
              className="mt-4 flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 sm:flex-row sm:items-center"
            >
              {prevProject ? (
                <Link
                  href={`${prefix}/projects/${prevProject.slug}`}
                  className="text-sm font-semibold text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
                >
                  &larr; {copy.caseStudy.previous}:{" "}
                  {pickLocalized(locale, prevProject.title_en, prevProject.title_id)}
                </Link>
              ) : (
                <span />
              )}
              {nextProject ? (
                <Link
                  href={`${prefix}/projects/${nextProject.slug}`}
                  className="text-sm font-semibold text-[var(--accent-crimson)] hover:underline"
                >
                  {copy.caseStudy.next}:{" "}
                  {pickLocalized(locale, nextProject.title_en, nextProject.title_id)}{" "}
                  &rarr;
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
        </article>
      </main>

      <SiteFooter
        locale={locale}
        copy={copy.footer}
        navCopy={copy.nav}
        email={settings.email}
        githubUrl={settings.github_url}
        linkedinUrl={settings.linkedin_url}
        cvUrl={cvUrl}
        isOpenToWork={settings.is_open_to_work}
      />
    </>
  );
}
