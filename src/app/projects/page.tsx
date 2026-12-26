import type { Metadata } from "next";
import { ProjectsArchiveView } from "@/components/public/ProjectsArchiveView";
import { buildPageMetadata } from "@/lib/seo";
import { profileData } from "@/data/profile";

export const metadata: Metadata = buildPageMetadata({
  locale: "en",
  enPath: "/projects",
  title: `Projects — ${profileData.name}`,
  description:
    "Selected fullstack, backend, and frontend case studies engineered by Dhandi Fajar.",
});

export default function ProjectsPage() {
  return <ProjectsArchiveView locale="en" />;
}
