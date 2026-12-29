import "server-only";

import { redirect } from "next/navigation";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getAdminEmail, isSupabaseConfigured } from "@/lib/supabase/env";

export async function requireAdminOrRedirect() {
  if (!isSupabaseConfigured()) {
    redirect("/admin/login");
  }

  const adminEmail = getAdminEmail();
  if (!adminEmail) {
    redirect("/admin/login");
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  const userEmail = user?.email?.trim().toLowerCase() ?? null;
  if (error || !user || !userEmail || userEmail !== adminEmail) {
    redirect("/admin/login");
  }

  return { supabase, user };
}

export async function requireAdminAction() {
  if (!isSupabaseConfigured()) {
    return {
      ok: false as const,
      error: "Supabase is not configured.",
    };
  }

  const adminEmail = getAdminEmail();
  if (!adminEmail) {
    return {
      ok: false as const,
      error: "Admin access is not configured.",
    };
  }

  const supabase = await createServerSupabaseClient();
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  const userEmail = user?.email?.trim().toLowerCase() ?? null;
  if (error || !user || !userEmail || userEmail !== adminEmail) {
    return {
      ok: false as const,
      error: "Unauthorized.",
    };
  }

  return {
    ok: true as const,
    supabase,
    user,
  };
}

export async function getUnreadInboxCount(
  supabase: Awaited<ReturnType<typeof createServerSupabaseClient>>
): Promise<number> {
  const { count } = await supabase
    .from("contact_messages")
    .select("id", { count: "exact", head: true })
    .eq("status", "unread");

  return count ?? 0;
}
