"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { getAdminEmail, isSupabaseConfigured } from "@/lib/supabase/env";

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(6),
});

export interface LoginActionState {
  error: string | null;
}

const GENERIC_AUTH_ERROR = "Invalid email or password.";

export async function signInAdminAction(
  _prevState: LoginActionState,
  formData: FormData
): Promise<LoginActionState> {
  if (!isSupabaseConfigured()) {
    return { error: "Authentication service is not configured." };
  }

  const parsed = loginSchema.safeParse({
    email: formData.get("email"),
    password: formData.get("password"),
  });

  if (!parsed.success) {
    return { error: GENERIC_AUTH_ERROR };
  }

  const adminEmail = getAdminEmail();
  const normalizedEmail = parsed.data.email.trim().toLowerCase();

  if (!adminEmail || normalizedEmail !== adminEmail) {
    return { error: GENERIC_AUTH_ERROR };
  }

  const supabase = await createServerSupabaseClient();
  const { data, error } = await supabase.auth.signInWithPassword({
    email: normalizedEmail,
    password: parsed.data.password,
  });

  if (error || !data.user || data.user.email?.trim().toLowerCase() !== adminEmail) {
    return { error: GENERIC_AUTH_ERROR };
  }

  redirect("/admin");
}

export async function signOutAdminAction() {
  if (isSupabaseConfigured()) {
    const supabase = await createServerSupabaseClient();
    await supabase.auth.signOut();
  }
  redirect("/admin/login");
}
