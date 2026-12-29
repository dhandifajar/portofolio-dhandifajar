import { unstable_cache } from "next/cache";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { defaultSiteSettings } from "@/data/profile";
import type {
  ProjectRow,
  ProjectWithImages,
  SiteSettingsRow,
} from "@/types/database";

export const CACHE_TAGS = {
  projects: "projects",
  project: (slug: string) => `project:${slug}`,
  siteSettings: "site-settings",
} as const;

const PUBLIC_PROJECT_SELECT = [
  "id",
  "slug",
  "status",
  "category",
  "is_featured",
  "sort_order",
  "year",
  "title_en",
  "title_id",
  "summary_en",
  "summary_id",
  "role_en",
  "role_id",
  "problem_en",
  "problem_id",
  "solution_en",
  "solution_id",
  "content_md_en",
  "content_md_id",
  "impact_metrics",
  "tech_stack",
  "cover_url",
  "cover_storage_path",
  "cover_alt_en",
  "cover_alt_id",
  "live_url",
  "repo_url",
  "seo_title_en",
  "seo_title_id",
  "seo_description_en",
  "seo_description_id",
  "published_at",
  "created_at",
  "updated_at",
].join(",");

export const getPublishedProjects = unstable_cache(
  async (): Promise<ProjectRow[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("projects")
      .select(PUBLIC_PROJECT_SELECT)
      .eq("status", "published")
      .order("is_featured", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("year", { ascending: false });

    if (error || !data) {
      return [];
    }

    return data as unknown as ProjectRow[];
  },
  ["published-projects"],
  { tags: [CACHE_TAGS.projects], revalidate: 3600 }
);

export const getFeaturedProjects = unstable_cache(
  async (limit = 3): Promise<ProjectRow[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("projects")
      .select(PUBLIC_PROJECT_SELECT)
      .eq("status", "published")
      .eq("is_featured", true)
      .order("sort_order", { ascending: true })
      .order("year", { ascending: false })
      .limit(limit);

    if (error || !data) {
      return [];
    }

    return data as unknown as ProjectRow[];
  },
  ["featured-projects"],
  { tags: [CACHE_TAGS.projects], revalidate: 3600 }
);

export async function getProjectBySlug(
  slug: string
): Promise<ProjectWithImages | null> {
  const cachedFetcher = unstable_cache(
    async (): Promise<ProjectWithImages | null> => {
      const supabase = createPublicSupabaseClient();
      if (!supabase) return null;

      const { data: project, error } = await supabase
        .from("projects")
        .select(`${PUBLIC_PROJECT_SELECT}, project_images(*)`)
        .eq("slug", slug)
        .eq("status", "published")
        .maybeSingle();

      if (error || !project) {
        return null;
      }

      const typed = project as unknown as ProjectWithImages;
      typed.project_images = [...(typed.project_images ?? [])].sort(
        (a, b) => a.sort_order - b.sort_order
      );
      return typed;
    },
    ["project-by-slug", slug],
    {
      tags: [CACHE_TAGS.projects, CACHE_TAGS.project(slug)],
      revalidate: 3600,
    }
  );

  return cachedFetcher();
}

export const getAllPublishedSlugs = unstable_cache(
  async (): Promise<{ slug: string; updated_at: string }[]> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return [];

    const { data, error } = await supabase
      .from("projects")
      .select("slug, updated_at")
      .eq("status", "published")
      .order("sort_order", { ascending: true });

    if (error || !data) {
      return [];
    }

    return data;
  },
  ["published-slugs"],
  { tags: [CACHE_TAGS.projects], revalidate: 3600 }
);

export const getSiteSettings = unstable_cache(
  async (): Promise<SiteSettingsRow> => {
    const supabase = createPublicSupabaseClient();
    if (!supabase) return defaultSiteSettings;

    const { data, error } = await supabase
      .from("site_settings")
      .select("*")
      .eq("id", true)
      .maybeSingle();

    if (error || !data) {
      return defaultSiteSettings;
    }

    const row = data as SiteSettingsRow;
    return {
      ...row,
      email: row.email || defaultSiteSettings.email,
      github_url: row.github_url || defaultSiteSettings.github_url,
      linkedin_url: row.linkedin_url || defaultSiteSettings.linkedin_url,
    };
  },
  ["site-settings"],
  { tags: [CACHE_TAGS.siteSettings], revalidate: 3600 }
);
