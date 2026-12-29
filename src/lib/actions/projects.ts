"use server";

import { requireAdminAction } from "@/lib/admin/auth";
import { revalidateAllProjects } from "@/lib/admin/revalidate";
import { renderMarkdownToHtml } from "@/lib/markdown";
import { projectWithGalleryInputSchema } from "@/lib/validation/project";
import type { Database, ProjectStatus } from "@/types/database";

const MEDIA_BUCKET = "portfolio-media";

async function removeOrphanFiles(
  supabase: Extract<
    Awaited<ReturnType<typeof requireAdminAction>>,
    { ok: true }
  >["supabase"],
  paths: (string | null | undefined)[]
) {
  const uniquePaths = Array.from(
    new Set(paths.filter((p): p is string => Boolean(p && p.trim())))
  );
  if (uniquePaths.length === 0) return;
  try {
    await supabase.storage.from(MEDIA_BUCKET).remove(uniquePaths);
  } catch {
    // Do not block primary mutation if orphan storage cleanup fails
  }
}

export async function saveProjectAction(
  projectId: string | null,
  rawInput: unknown
): Promise<
  | { ok: true; id: string; slug: string }
  | { ok: false; error: string; fieldErrors?: Record<string, string> }
> {
  const auth = await requireAdminAction();
  if (!auth.ok) return { ok: false, error: auth.error };

  const parsed = projectWithGalleryInputSchema.safeParse(rawInput);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path.join(".") || "form";
      if (!fieldErrors[key]) fieldErrors[key] = issue.message;
    }
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Please check your project inputs.",
      fieldErrors,
    };
  }

  const { gallery, ...fields } = parsed.data;
  const { supabase } = auth;
  const nowIso = new Date().toISOString();

  const payload: Database["public"]["Tables"]["projects"]["Update"] = {
    slug: fields.slug,
    status: fields.status,
    category: fields.category,
    is_featured: fields.is_featured,
    sort_order: fields.sort_order,
    year: fields.year,
    title_en: fields.title_en,
    title_id: fields.title_id,
    summary_en: fields.summary_en,
    summary_id: fields.summary_id,
    role_en: fields.role_en,
    role_id: fields.role_id,
    problem_en: fields.problem_en ?? null,
    problem_id: fields.problem_id ?? null,
    solution_en: fields.solution_en ?? null,
    solution_id: fields.solution_id ?? null,
    content_md_en: fields.content_md_en,
    content_md_id: fields.content_md_id,
    impact_metrics: fields.impact_metrics,
    tech_stack: fields.tech_stack,
    cover_url: fields.cover_url ?? null,
    cover_storage_path: fields.cover_storage_path ?? null,
    cover_alt_en: fields.cover_alt_en,
    cover_alt_id: fields.cover_alt_id,
    live_url: fields.live_url ?? null,
    repo_url: fields.repo_url ?? null,
    seo_title_en: fields.seo_title_en ?? null,
    seo_title_id: fields.seo_title_id ?? null,
    seo_description_en: fields.seo_description_en ?? null,
    seo_description_id: fields.seo_description_id ?? null,
  };

  let targetId = projectId;
  let oldSlug: string | null = null;
  const orphanPaths: (string | null | undefined)[] = [];

  if (targetId) {
    const { data: existingRaw, error: fetchError } = await supabase
      .from("projects")
      .select("id, slug, cover_storage_path, published_at")
      .eq("id", targetId)
      .maybeSingle();

    if (fetchError || !existingRaw) {
      return { ok: false, error: "Project not found." };
    }

    const existing = existingRaw as {
      id: string;
      slug: string;
      cover_storage_path: string | null;
      published_at: string | null;
    };

    oldSlug = existing.slug;
    if (
      existing.cover_storage_path &&
      existing.cover_storage_path !== payload.cover_storage_path
    ) {
      orphanPaths.push(existing.cover_storage_path);
    }

    if (fields.status === "published" && !existing.published_at) {
      payload.published_at = nowIso;
    }

    const { error: updateError } = await supabase
      .from("projects")
      .update(payload as never)
      .eq("id", targetId);

    if (updateError) {
      if (updateError.code === "23505") {
        return {
          ok: false,
          error: "A project with this slug already exists.",
          fieldErrors: { slug: "Slug is already in use." },
        };
      }
      return { ok: false, error: updateError.message || "Failed to update project." };
    }
  } else {
    if (fields.status === "published") {
      payload.published_at = nowIso;
    }

    const { data: insertedRaw, error: insertError } = await supabase
      .from("projects")
      .insert(payload as never)
      .select("id")
      .single();

    if (insertError || !insertedRaw) {
      if (insertError?.code === "23505") {
        return {
          ok: false,
          error: "A project with this slug already exists.",
          fieldErrors: { slug: "Slug is already in use." },
        };
      }
      return {
        ok: false,
        error: insertError?.message || "Failed to create project.",
      };
    }

    targetId = (insertedRaw as { id: string }).id;
  }

  // Sync project_images gallery rows and clean up orphaned storage objects
  const { data: existingImagesRaw } = await supabase
    .from("project_images")
    .select("id, storage_path")
    .eq("project_id", targetId);

  const existingImages = (existingImagesRaw ?? []) as {
    id: string;
    storage_path: string;
  }[];

  const keptPaths = new Set(gallery.map((item) => item.storage_path));
  const keptIds = new Set(
    gallery.map((item) => item.id).filter((id): id is string => Boolean(id))
  );

  const deletedRows = existingImages.filter(
    (img) => !keptIds.has(img.id) && !keptPaths.has(img.storage_path)
  );
  if (deletedRows.length > 0) {
    await supabase
      .from("project_images")
      .delete()
      .in(
        "id",
        deletedRows.map((d) => d.id)
      );
    for (const row of deletedRows) {
      orphanPaths.push(row.storage_path);
    }
  }

  // Remove any stale DB rows superseded by new inserts for the same project
  const idsToDelete = existingImages
    .filter((img) => !keptIds.has(img.id) && keptPaths.has(img.storage_path))
    .map((img) => img.id);
  if (idsToDelete.length > 0) {
    await supabase.from("project_images").delete().in("id", idsToDelete);
  }

  for (let i = 0; i < gallery.length; i++) {
    const img = gallery[i];
    const rowData: Database["public"]["Tables"]["project_images"]["Insert"] = {
      project_id: targetId,
      url: img.url,
      storage_path: img.storage_path,
      alt_en: img.alt_en,
      alt_id: img.alt_id,
      caption_en: img.caption_en ?? null,
      caption_id: img.caption_id ?? null,
      sort_order: i,
    };

    if (img.id) {
      await supabase
        .from("project_images")
        .update(rowData as never)
        .eq("id", img.id)
        .eq("project_id", targetId);
    } else {
      await supabase.from("project_images").insert(rowData as never);
    }
  }

  await removeOrphanFiles(supabase, orphanPaths);
  revalidateAllProjects([oldSlug, fields.slug]);

  return { ok: true, id: targetId, slug: fields.slug };
}

export async function toggleProjectStatusAction(
  id: string,
  status: ProjectStatus
): Promise<{ ok: true } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const { data: existingRaw } = await auth.supabase
    .from("projects")
    .select("slug, published_at")
    .eq("id", id)
    .maybeSingle();

  if (!existingRaw) return { ok: false, error: "Project not found." };
  const existing = existingRaw as { slug: string; published_at: string | null };

  const updatePayload: Database["public"]["Tables"]["projects"]["Update"] = {
    status,
    ...(status === "published" && !existing.published_at
      ? { published_at: new Date().toISOString() }
      : {}),
  };

  const { error } = await auth.supabase
    .from("projects")
    .update(updatePayload as never)
    .eq("id", id);

  if (error) return { ok: false, error: error.message };

  revalidateAllProjects([existing.slug]);
  return { ok: true };
}

export async function toggleProjectFeaturedAction(
  id: string,
  isFeatured: boolean
): Promise<{ ok: true } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const { data: existingRaw } = await auth.supabase
    .from("projects")
    .select("slug")
    .eq("id", id)
    .maybeSingle();

  if (!existingRaw) return { ok: false, error: "Project not found." };
  const existing = existingRaw as { slug: string };

  const { error } = await auth.supabase
    .from("projects")
    .update({ is_featured: isFeatured } as never)
    .eq("id", id);

  if (error) return { ok: false, error: error.message };

  revalidateAllProjects([existing.slug]);
  return { ok: true };
}

export async function updateProjectSortOrderAction(
  id: string,
  sortOrder: number
): Promise<{ ok: true } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const safeOrder = Math.max(0, Math.min(9999, Math.round(sortOrder)));
  const { data: existingRaw } = await auth.supabase
    .from("projects")
    .select("slug")
    .eq("id", id)
    .maybeSingle();

  if (!existingRaw) return { ok: false, error: "Project not found." };
  const existing = existingRaw as { slug: string };

  const { error } = await auth.supabase
    .from("projects")
    .update({ sort_order: safeOrder } as never)
    .eq("id", id);

  if (error) return { ok: false, error: error.message };

  revalidateAllProjects([existing.slug]);
  return { ok: true };
}

export async function deleteProjectAction(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const { data: projectRaw } = await auth.supabase
    .from("projects")
    .select("slug, cover_storage_path")
    .eq("id", id)
    .maybeSingle();

  if (!projectRaw) return { ok: false, error: "Project not found." };
  const project = projectRaw as {
    slug: string;
    cover_storage_path: string | null;
  };

  const { data: galleryRaw } = await auth.supabase
    .from("project_images")
    .select("storage_path")
    .eq("project_id", id);

  const galleryPaths = ((galleryRaw ?? []) as { storage_path: string }[]).map(
    (g) => g.storage_path
  );

  const { error } = await auth.supabase.from("projects").delete().eq("id", id);
  if (error) return { ok: false, error: error.message };

  await removeOrphanFiles(auth.supabase, [
    project.cover_storage_path,
    ...galleryPaths,
  ]);
  revalidateAllProjects([project.slug]);

  return { ok: true };
}

export async function renderMarkdownPreviewAction(
  markdown: string
): Promise<{ ok: true; html: string } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const html = await renderMarkdownToHtml(markdown);
  return { ok: true, html };
}
