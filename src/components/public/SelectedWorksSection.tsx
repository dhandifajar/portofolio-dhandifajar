import Link from "next/link";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Locale } from "@/types/i18n";
import type { ProjectRow } from "@/types/database";
import type { Dictionary } from "@/data/i18n";
import { SelectedWorksFlowingMenu } from "./SelectedWorksFlowingMenu";
import { SelectedWorksFolderDossier } from "./SelectedWorksFolderDossier";

interface SelectedWorksSectionProps {
  locale: Locale;
  copy: Dictionary["works"];
  projects: ProjectRow[];
  cvUrl: string | null;
}

export function SelectedWorksSection({
  locale,
  copy,
  projects,
  cvUrl,
}: SelectedWorksSectionProps) {
  const prefix = locale === "id" ? "/id" : "";

  return (
    <section id="projects" className="bg-[#EAE3D8] py-16 sm:py-20">
      <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-9 px-5 sm:px-8">
        <AnimatedContent distance={24} duration={0.6} threshold={0.12}>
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
        </AnimatedContent>

        {projects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center text-sm text-[var(--ink-secondary)]">
            {copy.emptyState}
          </div>
        ) : (
          <SelectedWorksFlowingMenu
            locale={locale}
            copy={copy}
            projects={projects}
          />
        )}

        <SelectedWorksFolderDossier
          locale={locale}
          copy={copy.folderDossier}
          cvUrl={cvUrl}
          projectCount={projects.length}
          previewImages={[
            "/images/work-cms-preview.jpg",
            "/images/work-api-preview.jpg",
          ]}
        />
      </div>
    </section>
  );
}
