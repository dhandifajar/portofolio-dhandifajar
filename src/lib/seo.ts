import type { Metadata } from "next";
import type { Locale } from "@/types/i18n";
import type { ProjectRow } from "@/types/database";
import { pickLocalized } from "@/types/i18n";
import { profileData } from "@/data/profile";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export function buildLocalizedAlternates(enPath: string) {
  const siteUrl = getSiteUrl();
  const normalized = enPath === "/" ? "" : enPath.startsWith("/") ? enPath : `/${enPath}`;
  const enUrl = `${siteUrl}${normalized || "/"}`;
  const idUrl = `${siteUrl}/id${normalized}`;

  return {
    enUrl,
    idUrl,
    languages: {
      en: enUrl,
      id: idUrl,
      "x-default": enUrl,
    },
  };
}

export function buildPageMetadata(params: {
  locale: Locale;
  enPath: string;
  title: string;
  description: string;
  type?: "website" | "article";
  imageUrl?: string;
}): Metadata {
  const { enUrl, idUrl, languages } = buildLocalizedAlternates(params.enPath);
  const canonical = params.locale === "id" ? idUrl : enUrl;

  return {
    title: params.title,
    description: params.description,
    alternates: {
      canonical,
      languages,
    },
    openGraph: {
      type: params.type ?? "website",
      locale: params.locale === "id" ? "id_ID" : "en_US",
      url: canonical,
      siteName: profileData.name,
      title: params.title,
      description: params.description,
      ...(params.imageUrl ? { images: [{ url: params.imageUrl, width: 1200, height: 630 }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: params.title,
      description: params.description,
      ...(params.imageUrl ? { images: [params.imageUrl] } : {}),
    },
  };
}

export function buildPersonJsonLd(params: {
  email?: string;
  linkedinUrl?: string | null;
  githubUrl?: string | null;
}) {
  const sameAs = [params.githubUrl, params.linkedinUrl].filter(
    (item): item is string => Boolean(item)
  );

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.name,
    alternateName: profileData.fullName,
    jobTitle: "Fullstack Software Engineer",
    url: getSiteUrl(),
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: 'Universitas Pembangunan Nasional "Veteran" Jawa Timur',
    },
    homeLocation: {
      "@type": "Place",
      name: "Surabaya, Indonesia",
    },
    ...(params.email ? { email: `mailto:${params.email}` } : {}),
    sameAs,
    knowsAbout: [
      "Fullstack Web Development",
      "Software Engineering",
      "Next.js",
      "React",
      "TypeScript",
      "Node.js",
      "PostgreSQL",
      "Supabase",
      "Web Performance",
      "Laravel",
      "Flutter",
      "MySQL",
      "Google Gemini API",
      "UI/UX Design",
    ],
  };
}

export function buildWebsiteJsonLd(locale: Locale) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: `${profileData.name} — Portfolio`,
    url: locale === "id" ? `${siteUrl}/id` : siteUrl,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
  };
}

export function buildProjectJsonLd(project: ProjectRow, locale: Locale) {
  const { enUrl, idUrl } = buildLocalizedAlternates(`/projects/${project.slug}`);
  const title = pickLocalized(locale, project.title_en, project.title_id);
  const description = pickLocalized(locale, project.summary_en, project.summary_id);

  return {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: title,
    description,
    url: locale === "id" ? idUrl : enUrl,
    author: {
      "@type": "Person",
      name: profileData.name,
    },
    programmingLanguage: project.tech_stack,
    ...(project.repo_url ? { codeRepository: project.repo_url } : {}),
    ...(project.published_at ? { datePublished: project.published_at } : {}),
    dateModified: project.updated_at,
    inLanguage: locale === "id" ? "id-ID" : "en-US",
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; path: string }[]
) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path}`,
    })),
  };
}
