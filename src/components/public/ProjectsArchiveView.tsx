import { dictionary } from "@/data/i18n";
import { pickLocalized, type Locale } from "@/types/i18n";
import { getPublishedProjects, getSiteSettings } from "@/lib/queries/projects";
import { buildBreadcrumbJsonLd } from "@/lib/seo";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import { SiteNavbar } from "./SiteNavbar";
import { ProjectCategoryFilter } from "./ProjectCategoryFilter";
import { SiteFooter } from "./SiteFooter";
import { JsonLd } from "./JsonLd";

interface ProjectsArchiveViewProps {
  locale: Locale;
}

export async function ProjectsArchiveView({ locale }: ProjectsArchiveViewProps) {
  const [projects, settings] = await Promise.all([
    getPublishedProjects(),
    getSiteSettings(),
  ]);

  const copy = dictionary[locale];
  const cvUrl = pickLocalized(locale, settings.cv_url_en, settings.cv_url_id);
  const prefix = locale === "id" ? "/id" : "";

  return (
    <>
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: copy.nav.home, path: prefix || "/" },
          { name: copy.nav.projects, path: `${prefix}/projects` },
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

      <main id="main-content" className="flex-1 pt-28 pb-20 sm:pt-32">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-10 px-5 sm:px-8">
          <div className="flex flex-col gap-3">
            <span className="font-mono text-xs font-medium tracking-[0.06em] text-[var(--ink-muted)]">
              [ 01 — {String(projects.length).padStart(2, "0")} /{" "}
              {copy.archive.tag.slice(2, -2)} ]
            </span>
            <h1 className="flex flex-wrap items-baseline gap-x-3 font-sans text-[2.75rem] sm:text-[3.5rem] font-bold leading-[1.02] tracking-[-0.035em] text-[var(--ink-primary)]">
              <span>{copy.archive.titleSans}</span>
              <span className="font-serif text-[1.16em] font-normal italic text-[var(--accent-crimson)]">
                {copy.archive.titleSerif}
              </span>
            </h1>
            <p className="max-w-[640px] text-[15px] sm:text-base leading-[1.65] text-[var(--ink-secondary)]">
              {copy.archive.subtitle}
            </p>
          </div>

          <AnimatedContent
            distance={20}
            duration={0.6}
            trigger="mount"
            delay={0.06}
          >
            <ProjectCategoryFilter
              locale={locale}
              projects={projects}
              copy={copy.archive}
              worksCopy={copy.works}
            />
          </AnimatedContent>
        </div>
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
