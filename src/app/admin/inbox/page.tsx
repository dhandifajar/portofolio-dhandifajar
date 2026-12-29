import { Suspense } from "react";
import { AdminShell } from "@/components/admin/AdminShell";
import { AdminSkeleton } from "@/components/admin/AdminSkeleton";
import { InboxManagerClient } from "@/components/admin/InboxManagerClient";
import { getUnreadInboxCount, requireAdminOrRedirect } from "@/lib/admin/auth";
import type { ContactMessageRow } from "@/types/database";

export const metadata = {
  title: "Inbox",
};

async function AdminInboxContent() {
  const { supabase, user } = await requireAdminOrRedirect();

  const [{ data: messagesRaw }, unreadCount] = await Promise.all([
    supabase
      .from("contact_messages")
      .select("*")
      .order("created_at", { ascending: false }),
    getUnreadInboxCount(supabase),
  ]);

  const messages = (messagesRaw ?? []) as ContactMessageRow[];

  return (
    <AdminShell unreadCount={unreadCount} userEmail={user.email ?? ""}>
      <InboxManagerClient messages={messages} />
    </AdminShell>
  );
}

export default function AdminInboxPage() {
  return (
    <Suspense fallback={<AdminSkeleton />}>
      <AdminInboxContent />
    </Suspense>
  );
}
