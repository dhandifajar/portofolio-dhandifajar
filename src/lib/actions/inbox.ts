"use server";

import { revalidatePath } from "next/cache";
import { requireAdminAction } from "@/lib/admin/auth";
import type { ContactMessageStatus } from "@/types/database";

export async function updateMessageStatusAction(
  id: string,
  status: ContactMessageStatus
): Promise<{ ok: true } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const { error } = await auth.supabase
    .from("contact_messages")
    .update({ status } as never)
    .eq("id", id);

  if (error) {
    return { ok: false, error: error.message || "Failed to update message." };
  }

  revalidatePath("/admin/inbox");
  revalidatePath("/admin");
  return { ok: true };
}

export async function deleteMessageAction(
  id: string
): Promise<{ ok: true } | { ok: false; error: string }> {
  const auth = await requireAdminAction();
  if (!auth.ok) return auth;

  const { error } = await auth.supabase
    .from("contact_messages")
    .delete()
    .eq("id", id);

  if (error) {
    return { ok: false, error: error.message || "Failed to delete message." };
  }

  revalidatePath("/admin/inbox");
  revalidatePath("/admin");
  return { ok: true };
}
