import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { SiteSettingsForm } from "@/components/admin/SiteSettingsForm";
import { defaultSiteSettings } from "@/data/profile";
import { getUnreadInboxCount, requireAdminOrRedirect } from "@/lib/admin/auth";
import type { SiteSettingsRow } from "@/types/database";

export const metadata = {
  title: "Settings",
};

async function AdminSettingsContent() {
  const { supabase, user } = await requireAdminOrRedirect();

  const [{ data: settingsRaw }, unreadCount] = await Promise.all([
    supabase.from("site_settings").select("*").eq("id", true).maybeSingle(),
    getUnreadInboxCount(supabase),
  ]);

  const settings = (settingsRaw ?? defaultSiteSettings) as SiteSettingsRow;

  return (
    <AdminShell unreadCount={unreadCount} userEmail={user.email ?? ""}>
      <SiteSettingsForm settings={settings} />
    </AdminShell>
  );
}

export default function AdminSettingsPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminSettingsContent />
    </Suspense>
  );
}
