import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { ProjectsTableClient } from "@/components/admin/ProjectsTableClient";
import { getUnreadInboxCount, requireAdminOrRedirect } from "@/lib/admin/auth";
import type { ProjectRow } from "@/types/database";

export const metadata = {
  title: "Projects",
};

async function AdminDashboardContent() {
  const { supabase, user } = await requireAdminOrRedirect();

  const [{ data: projectsRaw }, unreadCount] = await Promise.all([
    supabase
      .from("projects")
      .select("*")
      .order("is_featured", { ascending: false })
      .order("sort_order", { ascending: true })
      .order("year", { ascending: false }),
    getUnreadInboxCount(supabase),
  ]);

  const projects = (projectsRaw ?? []) as ProjectRow[];

  return (
    <AdminShell unreadCount={unreadCount} userEmail={user.email ?? ""}>
      <ProjectsTableClient projects={projects} unreadCount={unreadCount} />
    </AdminShell>
  );
}

export default function AdminDashboardPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminDashboardContent />
    </Suspense>
  );
}
