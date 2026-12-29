import { Suspense } from "react";
import { notFound } from "next/navigation";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { ProjectEditorForm } from "@/components/admin/ProjectEditorForm";
import { getUnreadInboxCount, requireAdminOrRedirect } from "@/lib/admin/auth";
import type { ProjectWithImages } from "@/types/database";

export const metadata = {
  title: "Edit Project",
};

async function EditProjectContent({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { supabase, user } = await requireAdminOrRedirect();
  const { id } = await params;

  const [{ data: projectRaw, error }, unreadCount] = await Promise.all([
    supabase
      .from("projects")
      .select("*, project_images(*)")
      .eq("id", id)
      .maybeSingle(),
    getUnreadInboxCount(supabase),
  ]);

  if (error || !projectRaw) {
    notFound();
  }

  const project = projectRaw as unknown as ProjectWithImages;
  project.project_images = [...(project.project_images ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order
  );

  return (
    <AdminShell unreadCount={unreadCount} userEmail={user.email ?? ""}>
      <ProjectEditorForm initialProject={project} />
    </AdminShell>
  );
}

export default function EditProjectPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <EditProjectContent params={params} />
    </Suspense>
  );
}
