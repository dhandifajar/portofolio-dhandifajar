import type { Metadata } from "next";
import { CaseStudyView } from "@/components/public/CaseStudyView";
import { getAllPublishedSlugs, getProjectBySlug } from "@/lib/queries/projects";
import { buildPageMetadata } from "@/lib/seo";
import { profileData } from "@/data/profile";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs();
  return slugs.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) {
    return { title: `Proyek Tidak Ditemukan | ${profileData.name}` };
  }

  return buildPageMetadata({
    locale: "id",
    enPath: `/projects/${project.slug}`,
    title:
      project.seo_title_id ||
      `${project.title_id || project.title_en} — Studi Kasus | ${profileData.name}`,
    description:
      project.seo_description_id || project.summary_id || project.summary_en,
    type: "article",
    imageUrl: project.cover_url || undefined,
  });
}

export default async function ProjectDetailIdPage({ params }: PageProps) {
  const { slug } = await params;
  return <CaseStudyView locale="id" slug={slug} />;
}
