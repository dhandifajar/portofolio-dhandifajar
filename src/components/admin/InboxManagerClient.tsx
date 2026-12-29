"use client";

import { useMemo, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  Archive,
  Check,
  Mail,
  MessageSquareCheck,
  Trash2,
} from "lucide-react";
import {
  deleteMessageAction,
  updateMessageStatusAction,
} from "@/lib/actions/inbox";
import type { ContactMessageRow, ContactMessageStatus } from "@/types/database";
import { cn } from "@/lib/utils";

interface InboxManagerClientProps {
  messages: ContactMessageRow[];
}

const STATUS_BADGE: Record<ContactMessageStatus, string> = {
  unread: "border-[var(--accent-crimson)]/40 bg-[var(--accent-soft)] text-[var(--accent-crimson)]",
  read: "border-sky-200 bg-sky-50 text-sky-700",
  replied: "border-[#BBF7D0] bg-[#ECFDF3] text-[#15803D]",
  archived: "border-[var(--border-hairline)] bg-[var(--bg-subtle)] text-[var(--ink-muted)]",
};

const TOPIC_LABELS: Record<string, string> = {
  fulltime: "Full-Time Role",
  project: "Project / MVP",
  consulting: "Technical Chat",
  general: "General",
};

export function InboxManagerClient({ messages }: InboxManagerClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [filter, setFilter] = useState<"all" | ContactMessageStatus>("all");
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const filtered = useMemo(() => {
    if (filter === "all") return messages;
    return messages.filter((m) => m.status === filter);
  }, [messages, filter]);

  const unreadCount = useMemo(
    () => messages.filter((m) => m.status === "unread").length,
    [messages]
  );

  const flash = (type: "ok" | "err", text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => setFeedback(null), 2400);
  };

  const handleStatus = (msg: ContactMessageRow, status: ContactMessageStatus) => {
    startTransition(async () => {
      const res = await updateMessageStatusAction(msg.id, status);
      if (!res.ok) {
        flash("err", res.error);
        return;
      }
      flash("ok", `#${msg.receipt_code} marked as ${status}.`);
      router.refresh();
    });
  };

  const handleDelete = (msg: ContactMessageRow) => {
    if (!window.confirm(`Delete message #${msg.receipt_code} from ${msg.sender_name}?`)) {
      return;
    }
    startTransition(async () => {
      const res = await deleteMessageAction(msg.id);
      if (!res.ok) {
        flash("err", res.error);
        return;
      }
      flash("ok", `Deleted #${msg.receipt_code}.`);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ CMS · HR INBOX ]
          </span>
          <h1 className="font-sans text-3xl font-bold tracking-[-0.03em]">
            Direct{" "}
            <em className="font-serif text-[1.15em] font-normal italic text-[var(--accent-crimson)]">
              Messages
            </em>
          </h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            {unreadCount} unread &middot; {messages.length} total persisted in{" "}
            <code className="rounded bg-[var(--bg-subtle)] px-1.5 py-0.5 font-mono text-xs">
              contact_messages
            </code>
          </p>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "unread", "read", "replied", "archived"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.04em] transition-colors",
                filter === st
                  ? "border-[#161413] bg-[#161413] text-[#FAF8F5]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-crimson)]"
              )}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {feedback && (
        <div
          role="status"
          className={cn(
            "rounded-xl border px-4 py-2.5 font-mono text-xs font-medium",
            feedback.type === "ok"
              ? "border-[#BBF7D0] bg-[#ECFDF3] text-[#15803D]"
              : "border-red-200 bg-red-50 text-red-700"
          )}
        >
          {feedback.text}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-surface)] p-12 text-center text-sm text-[var(--ink-muted)]">
          No messages in this view yet.
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {filtered.map((msg) => {
            const replyHref = `mailto:${msg.sender_email}?subject=${encodeURIComponent(
              `Re: [${msg.receipt_code}] ${TOPIC_LABELS[msg.topic] ?? msg.topic} — Dhandi Fajar`
            )}`;
            const sentDate = new Intl.DateTimeFormat("en-GB", {
              dateStyle: "medium",
              timeStyle: "short",
            }).format(new Date(msg.created_at));

            return (
              <article
                key={msg.id}
                className={cn(
                  "flex flex-col gap-4 rounded-2xl border bg-[var(--bg-surface)] p-5 transition-colors sm:p-6",
                  msg.status === "unread"
                    ? "border-[var(--accent-crimson)]/45 shadow-[0_6px_20px_-14px_rgba(168,36,20,0.3)]"
                    : "border-[var(--border-hairline)]",
                  isPending && "opacity-75"
                )}
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div className="flex flex-col gap-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[var(--accent-crimson)]">
                        #{msg.receipt_code}
                      </span>
                      <span
                        className={cn(
                          "rounded-full border px-2 py-0.5 font-mono text-[9.5px] font-semibold uppercase tracking-[0.05em]",
                          STATUS_BADGE[msg.status]
                        )}
                      >
                        {msg.status}
                      </span>
                      <span className="rounded-full bg-[var(--bg-subtle)] px-2.5 py-0.5 font-mono text-[9.5px] font-medium text-[var(--ink-secondary)]">
                        {TOPIC_LABELS[msg.topic] ?? msg.topic}
                      </span>
                    </div>
                    <h2 className="font-sans text-base font-bold text-[var(--ink-primary)]">
                      {msg.sender_name}
                      {msg.company ? (
                        <span className="font-normal text-[var(--ink-secondary)]">
                          {" "}
                          &middot; {msg.company}
                        </span>
                      ) : null}
                    </h2>
                    <p className="font-mono text-xs text-[var(--ink-muted)]">
                      {msg.sender_email} &middot; {sentDate} &middot;{" "}
                      {msg.locale.toUpperCase()}
                    </p>
                  </div>

                  <a
                    href={replyHref}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#161413] px-4 py-2 text-xs font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)]"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Reply via Email &nearr;</span>
                  </a>
                </div>

                <p className="whitespace-pre-wrap rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {msg.message}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {msg.status !== "read" && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleStatus(msg, "read")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:border-sky-400 hover:text-sky-700"
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Mark Read</span>
                      </button>
                    )}
                    {msg.status !== "replied" && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleStatus(msg, "replied")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:border-emerald-400 hover:text-emerald-700"
                      >
                        <MessageSquareCheck className="h-3 w-3" aria-hidden="true" />
                        <span>Mark Replied</span>
                      </button>
                    )}
                    {msg.status !== "archived" && (
                      <button
                        type="button"
                        disabled={isPending}
                        onClick={() => handleStatus(msg, "archived")}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-secondary)] hover:border-[var(--ink-primary)]"
                      >
                        <Archive className="h-3 w-3" aria-hidden="true" />
                        <span>Archive</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    disabled={isPending}
                    onClick={() => handleDelete(msg)}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-hairline)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-muted)] hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                  >
                    <Trash2 className="h-3 w-3" aria-hidden="true" />
                    <span>Delete</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
