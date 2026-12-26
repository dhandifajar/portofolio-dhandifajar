import type { MetadataRoute } from "next";
import { getAllPublishedSlugs } from "@/lib/queries/projects";
import { buildLocalizedAlternates, getSiteUrl } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const siteUrl = getSiteUrl();
  const slugs = await getAllPublishedSlugs();
  const now = new Date();

  const staticRoutes = ["/", "/projects"].flatMap((enPath) => {
    const { enUrl, idUrl, languages } = buildLocalizedAlternates(enPath);
    return [
      {
        url: enUrl,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: enPath === "/" ? 1 : 0.9,
        alternates: { languages },
      },
      {
        url: idUrl,
        lastModified: now,
        changeFrequency: "weekly" as const,
        priority: enPath === "/" ? 0.9 : 0.8,
        alternates: { languages },
      },
    ];
  });

  const projectRoutes = slugs.flatMap((item) => {
    const { enUrl, idUrl, languages } = buildLocalizedAlternates(
      `/projects/${item.slug}`
    );
    const lastModified = new Date(item.updated_at);
    return [
      {
        url: enUrl,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.8,
        alternates: { languages },
      },
      {
        url: idUrl,
        lastModified,
        changeFrequency: "monthly" as const,
        priority: 0.7,
        alternates: { languages },
      },
    ];
  });

  return [
    ...staticRoutes,
    ...projectRoutes,
    // Keep siteUrl referenced cleanly if sitemap grows
  ].filter((entry) => entry.url.startsWith(siteUrl));
}
