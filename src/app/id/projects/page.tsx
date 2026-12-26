import type { Metadata } from "next";
import { ProjectsArchiveView } from "@/components/public/ProjectsArchiveView";
import { buildPageMetadata } from "@/lib/seo";
import { profileData } from "@/data/profile";

export const metadata: Metadata = buildPageMetadata({
  locale: "id",
  enPath: "/projects",
  title: `Proyek — ${profileData.name}`,
  description:
    "Kumpulan studi kasus fullstack, backend, dan frontend pilihan karya Dhandi Fajar.",
});

export default function ProjectsIdPage() {
  return <ProjectsArchiveView locale="id" />;
}
