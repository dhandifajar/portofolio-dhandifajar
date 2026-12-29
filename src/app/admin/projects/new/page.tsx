import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { ProjectEditorForm } from "@/components/admin/ProjectEditorForm";
import { getUnreadInboxCount, requireAdminOrRedirect } from "@/lib/admin/auth";

export const metadata = {
  title: "New Project",
};

async function NewProjectContent() {
  const { supabase, user } = await requireAdminOrRedirect();
  const unreadCount = await getUnreadInboxCount(supabase);

  return (
    <AdminShell unreadCount={unreadCount} userEmail={user.email ?? ""}>
      <ProjectEditorForm />
    </AdminShell>
  );
}

export default function NewProjectPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <NewProjectContent />
    </Suspense>
  );
}
