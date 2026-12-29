import { z } from "zod";

const safeHttpUrlSchema = z
  .union([z.string(), z.null(), z.undefined()])
  .transform((val) => (val ?? "").trim())
  .refine(
    (val) => {
      if (!val) return true;
      try {
        const parsed = new URL(val);
        return parsed.protocol === "https:" || parsed.protocol === "http:";
      } catch {
        return false;
      }
    },
    { message: "URL must use http:// or https://" }
  )
  .transform((val) => val || null);

const optionalText = (max: number) =>
  z
    .union([z.string(), z.null(), z.undefined()])
    .transform((val) => {
      const trimmed = (val ?? "").trim();
      return trimmed.length > 0 ? trimmed : null;
    })
    .refine((val) => val === null || val.length <= max, {
      message: `Must be at most ${max} characters`,
    });

export const impactMetricSchema = z.object({
  value: z.string().trim().min(1, "Metric value is required").max(24),
  label_en: z.string().trim().min(1, "English label is required").max(60),
  label_id: z.string().trim().min(1, "Indonesian label is required").max(60),
});

export const projectGalleryItemSchema = z.object({
  id: z.string().uuid().optional(),
  url: z
    .string()
    .trim()
    .url("Gallery image URL must be valid")
    .refine(
      (val) => {
        try {
          const parsed = new URL(val);
          return parsed.protocol === "https:" || parsed.protocol === "http:";
        } catch {
          return false;
        }
      },
      { message: "Gallery image URL must use http:// or https://" }
    ),
  storage_path: z.string().trim().min(1).max(300),
  alt_en: z.string().trim().max(200).default(""),
  alt_id: z.string().trim().max(200).default(""),
  caption_en: optionalText(200),
  caption_id: optionalText(200),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});

export const projectInputSchema = z.object({
  slug: z
    .string()
    .trim()
    .toLowerCase()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Slug must be lowercase kebab-case")
    .max(120),
  status: z.enum(["draft", "published", "archived"]),
  category: z.enum(["fullstack", "backend", "frontend", "mobile", "opensource"]),
  is_featured: z.boolean().default(false),
  sort_order: z.coerce.number().int().min(0).max(9999).default(0),
  year: z.coerce.number().int().min(2015).max(2035),
  title_en: z.string().trim().min(2, "English title is required").max(120),
  title_id: z.string().trim().min(2, "Indonesian title is required").max(120),
  summary_en: z.string().trim().min(10, "English summary is required").max(320),
  summary_id: z.string().trim().min(10, "Indonesian summary is required").max(320),
  role_en: z.string().trim().min(2).max(80).default("Fullstack Software Engineer"),
  role_id: z.string().trim().min(2).max(80).default("Fullstack Software Engineer"),
  problem_en: optionalText(800),
  problem_id: optionalText(800),
  solution_en: optionalText(800),
  solution_id: optionalText(800),
  content_md_en: z.string().max(40000).default(""),
  content_md_id: z.string().max(40000).default(""),
  impact_metrics: z.array(impactMetricSchema).max(4).default([]),
  tech_stack: z.array(z.string().trim().min(1).max(32)).max(16).default([]),
  cover_url: safeHttpUrlSchema.optional(),
  cover_storage_path: optionalText(300),
  cover_alt_en: z.string().trim().max(200).default(""),
  cover_alt_id: z.string().trim().max(200).default(""),
  live_url: safeHttpUrlSchema.optional(),
  repo_url: safeHttpUrlSchema.optional(),
  seo_title_en: optionalText(120),
  seo_title_id: optionalText(120),
  seo_description_en: optionalText(200),
  seo_description_id: optionalText(200),
});

export const projectWithGalleryInputSchema = projectInputSchema.extend({
  gallery: z.array(projectGalleryItemSchema).max(12).default([]),
});

export const siteSettingsSchema = z.object({
  is_open_to_work: z.boolean(),
  availability_en: z.string().trim().min(2).max(60),
  availability_id: z.string().trim().min(2).max(60),
  email: z.string().trim().email("Please enter a valid email address").max(160),
  linkedin_url: safeHttpUrlSchema.optional(),
  github_url: safeHttpUrlSchema.optional(),
  cv_url_en: safeHttpUrlSchema.optional(),
  cv_storage_path_en: optionalText(300),
  cv_url_id: safeHttpUrlSchema.optional(),
  cv_storage_path_id: optionalText(300),
});

export type ProjectInput = z.infer<typeof projectInputSchema>;
export type ProjectGalleryItemInput = z.infer<typeof projectGalleryItemSchema>;
export type ProjectWithGalleryInput = z.infer<typeof projectWithGalleryInputSchema>;
export type SiteSettingsInput = z.infer<typeof siteSettingsSchema>;
