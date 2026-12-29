import "server-only";

import { revalidatePath, updateTag } from "next/cache";
import { CACHE_TAGS } from "@/lib/queries/projects";

export function revalidateAllProjects(slugs: (string | null | undefined)[] = []) {
  updateTag(CACHE_TAGS.projects);

  const uniqueSlugs = Array.from(
    new Set(slugs.filter((s): s is string => Boolean(s && s.trim())))
  );

  for (const slug of uniqueSlugs) {
    updateTag(CACHE_TAGS.project(slug));
    revalidatePath(`/projects/${slug}`);
    revalidatePath(`/id/projects/${slug}`);
  }

  revalidatePath("/");
  revalidatePath("/id");
  revalidatePath("/projects");
  revalidatePath("/id/projects");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin");
}

export function revalidateSiteSettings() {
  updateTag(CACHE_TAGS.siteSettings);
  revalidatePath("/");
  revalidatePath("/id");
  revalidatePath("/projects");
  revalidatePath("/id/projects");
  revalidatePath("/admin/settings");
}
