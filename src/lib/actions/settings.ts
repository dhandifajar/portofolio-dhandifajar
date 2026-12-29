"use server";

import { requireAdminAction } from "@/lib/admin/auth";
import { revalidateSiteSettings } from "@/lib/admin/revalidate";
import { siteSettingsSchema } from "@/lib/validation/project";
import type { Database } from "@/types/database";

const MEDIA_BUCKET = "portfolio-media";

export async function updateSiteSettingsAction(
  rawInput: unknown
): Promise<{ ok: true } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const parsed = siteSettingsSchema.safeParse(rawInput);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message || "Please check your settings.",
    };
  }

  const fields = parsed.data;
  const { supabase } = auth;

  const { data: existingRaw } = await supabase
    .from("site_settings")
    .select("cv_storage_path_en, cv_storage_path_id")
    .eq("id", true)
    .maybeSingle();

  const existing = existingRaw as {
    cv_storage_path_en: string | null;
    cv_storage_path_id: string | null;
  } | null;

  const payload: Database["public"]["Tables"]["site_settings"]["Update"] = {
    is_open_to_work: fields.is_open_to_work,
    availability_en: fields.availability_en,
    availability_id: fields.availability_id,
    email: fields.email,
    linkedin_url: fields.linkedin_url ?? null,
    github_url: fields.github_url ?? null,
    cv_url_en: fields.cv_url_en ?? null,
    cv_storage_path_en: fields.cv_storage_path_en ?? null,
    cv_url_id: fields.cv_url_id ?? null,
    cv_storage_path_id: fields.cv_storage_path_id ?? null,
  };

  const { error } = await supabase
    .from("site_settings")
    .update(payload as never)
    .eq("id", true);

  if (error) {
    return { ok: false, error: error.message || "Failed to save settings." };
  }

  const orphans: string[] = [];
  if (
    existing?.cv_storage_path_en &&
    existing.cv_storage_path_en !== payload.cv_storage_path_en
  ) {
    orphans.push(existing.cv_storage_path_en);
  }
  if (
    existing?.cv_storage_path_id &&
    existing.cv_storage_path_id !== payload.cv_storage_path_id
  ) {
    orphans.push(existing.cv_storage_path_id);
  }

  if (orphans.length > 0) {
    try {
      await supabase.storage.from(MEDIA_BUCKET).remove(orphans);
    } catch {
      // Non-blocking cleanup
    }
  }

  revalidateSiteSettings();
  return { ok: true };
}
