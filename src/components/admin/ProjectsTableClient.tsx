"use client";

import { useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowUpRight,
  Pencil,
  Plus,
  Search,
  Star,
  Trash2,
} from "lucide-react";
import {
  deleteProjectAction,
  toggleProjectFeaturedAction,
  toggleProjectStatusAction,
  updateProjectSortOrderAction,
} from "@/lib/actions/projects";
import type { ProjectRow, ProjectStatus } from "@/types/database";
import { cn } from "@/lib/utils";

interface ProjectsTableClientProps {
  projects: ProjectRow[];
  unreadCount: number;
}

const STATUS_STYLE: Record<ProjectStatus, string> = {
  published: "bg-[#ECFDF3] text-[#15803D] border-[#BBF7D0]",
  draft: "bg-[#FEF9C3] text-[#854D0E] border-[#FDE047]",
  archived: "bg-[var(--bg-subtle)] text-[var(--ink-muted)] border-[var(--border-hairline)]",
};

export function ProjectsTableClient({
  projects,
  unreadCount,
}: ProjectsTableClientProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<"all" | ProjectStatus>("all");
  const [deleteTarget, setDeleteTarget] = useState<ProjectRow | null>(null);
  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const counts = useMemo(() => {
    let published = 0;
    let draft = 0;
    let featured = 0;
    for (const p of projects) {
      if (p.status === "published") published++;
      if (p.status === "draft") draft++;
      if (p.is_featured) featured++;
    }
    return { total: projects.length, published, draft, featured };
  }, [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      if (statusFilter !== "all" && p.status !== statusFilter) return false;
      if (!q) return true;
      return (
        p.title_en.toLowerCase().includes(q) ||
        p.title_id.toLowerCase().includes(q) ||
        p.slug.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q)
      );
    });
  }, [projects, query, statusFilter]);

  const flash = (type: "ok" | "err", text: string) => {
    setFeedback({ type, text });
    window.setTimeout(() => setFeedback(null), 2600);
  };

  const handleToggleStatus = (project: ProjectRow) => {
    const next: ProjectStatus =
      project.status === "published" ? "draft" : "published";
    startTransition(async () => {
      const res = await toggleProjectStatusAction(project.id, next);
      if (!res.ok) {
        flash("err", res.error);
        return;
      }
      flash("ok", `"${project.title_en}" marked as ${next}.`);
      router.refresh();
    });
  };

  const handleToggleFeatured = (project: ProjectRow) => {
    startTransition(async () => {
      const res = await toggleProjectFeaturedAction(
        project.id,
        !project.is_featured
      );
      if (!res.ok) {
        flash("err", res.error);
        return;
      }
      flash(
        "ok",
        `"${project.title_en}" ${!project.is_featured ? "pinned to Featured" : "removed from Featured"}.`
      );
      router.refresh();
    });
  };

  const handleSortChange = (project: ProjectRow, value: string) => {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isFinite(parsed) || parsed === project.sort_order) return;
    startTransition(async () => {
      const res = await updateProjectSortOrderAction(project.id, parsed);
      if (!res.ok) {
        flash("err", res.error);
        return;
      }
      flash("ok", `Order updated for "${project.title_en}".`);
      router.refresh();
    });
  };

  const confirmDelete = () => {
    if (!deleteTarget) return;
    const target = deleteTarget;
    startTransition(async () => {
      const res = await deleteProjectAction(target.id);
      setDeleteTarget(null);
      if (!res.ok) {
        flash("err", res.error);
        return;
      }
      flash("ok", `Deleted "${target.title_en}" and cleaned up media.`);
      router.refresh();
    });
  };

  return (
    <div className="flex flex-col gap-6">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ CMS · PROJECTS ]
          </span>
          <h1 className="font-sans text-3xl font-bold tracking-[-0.03em]">
            Case Studies{" "}
            <em className="font-serif text-[1.15em] font-normal italic text-[var(--accent-crimson)]">
              &amp; Works
            </em>
          </h1>
        </div>

        <Link
          href="/admin/projects/new"
          className="inline-flex w-fit items-center gap-2 rounded-full bg-[#161413] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)]"
        >
          <Plus className="h-4 w-4" aria-hidden="true" />
          <span>New Project</span>
        </Link>
      </div>

      {/* KPI Tiles */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
          <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[var(--ink-muted)]">
            TOTAL PROJECTS
          </span>
          <p className="mt-1 font-sans text-2xl font-bold">{counts.total}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
          <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[var(--status-open)]">
            PUBLISHED
          </span>
          <p className="mt-1 font-sans text-2xl font-bold">{counts.published}</p>
        </div>
        <div className="rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4">
          <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[var(--ink-muted)]">
            DRAFTS
          </span>
          <p className="mt-1 font-sans text-2xl font-bold">{counts.draft}</p>
        </div>
        <Link
          href="/admin/inbox"
          className="group rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-4 transition-colors hover:border-[var(--accent-crimson)]"
        >
          <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[var(--accent-crimson)]">
            UNREAD INBOX &rarr;
          </span>
          <p className="mt-1 font-sans text-2xl font-bold group-hover:text-[var(--accent-crimson)]">
            {unreadCount}
          </p>
        </Link>
      </div>

      {/* Inline Toast Feedback */}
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

      {/* Search & Status Filter */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div className="relative w-full sm:max-w-xs">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search title, slug, category..."
            className="w-full rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] py-2 pr-4 pl-10 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-crimson)] focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {(["all", "published", "draft", "archived"] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10.5px] font-medium uppercase tracking-[0.04em] transition-colors",
                statusFilter === st
                  ? "border-[#161413] bg-[#161413] text-[#FAF8F5]"
                  : "border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-secondary)] hover:border-[var(--accent-crimson)]"
              )}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]">
        <table className="w-full min-w-[760px] border-collapse text-left text-sm">
          <thead>
            <tr className="border-b border-[var(--border-hairline)] bg-[var(--bg-subtle)]/70 font-mono text-[10px] font-semibold uppercase tracking-[0.07em] text-[var(--ink-muted)]">
              <th className="px-4 py-3">Order</th>
              <th className="px-4 py-3">Project</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-center">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--border-hairline)]">
            {filtered.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-10 text-center text-sm text-[var(--ink-muted)]"
                >
                  No projects match your filter.
                </td>
              </tr>
            ) : (
              filtered.map((project) => (
                <tr
                  key={project.id}
                  className={cn(
                    "transition-colors hover:bg-[var(--bg-canvas)]/70",
                    isPending && "opacity-75"
                  )}
                >
                  <td className="px-4 py-3 align-middle">
                    <input
                      type="number"
                      min={0}
                      max={9999}
                      defaultValue={project.sort_order}
                      onBlur={(e) => handleSortChange(project, e.target.value)}
                      aria-label={`Sort order for ${project.title_en}`}
                      className="w-16 rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-2 py-1 font-mono text-xs text-[var(--ink-primary)] focus:border-[var(--accent-crimson)] focus:outline-none"
                    />
                  </td>

                  <td className="px-4 py-3 align-middle">
                    <div className="flex flex-col gap-0.5">
                      <Link
                        href={`/admin/projects/${project.id}/edit`}
                        className="font-bold text-[var(--ink-primary)] hover:text-[var(--accent-crimson)]"
                      >
                        {project.title_en}
                      </Link>
                      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                        /{project.slug} &middot; {project.year} &middot;{" "}
                        {project.category}
                      </span>
                    </div>
                  </td>

                  <td className="px-4 py-3 align-middle">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleToggleStatus(project)}
                      className={cn(
                        "cursor-pointer rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.05em] transition-opacity hover:opacity-80",
                        STATUS_STYLE[project.status]
                      )}
                      title="Click to toggle Published / Draft"
                    >
                      {project.status}
                    </button>
                  </td>

                  <td className="px-4 py-3 text-center align-middle">
                    <button
                      type="button"
                      disabled={isPending}
                      onClick={() => handleToggleFeatured(project)}
                      aria-label={`Toggle featured for ${project.title_en}`}
                      className={cn(
                        "inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border transition-colors",
                        project.is_featured
                          ? "border-amber-300 bg-amber-50 text-amber-500"
                          : "border-[var(--border-hairline)] bg-[var(--bg-canvas)] text-[var(--ink-muted)] hover:text-amber-500"
                      )}
                    >
                      <Star
                        className="h-4 w-4"
                        fill={project.is_featured ? "currentColor" : "none"}
                        aria-hidden="true"
                      />
                    </button>
                  </td>

                  <td className="px-4 py-3 align-middle">
                    <div className="flex items-center justify-end gap-1.5">
                      {project.status === "published" && (
                        <Link
                          href={`/projects/${project.slug}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-secondary)] transition-colors hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)]"
                          title="View live case study"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </Link>
                      )}
                      <Link
                        href={`/admin/projects/${project.id}/edit`}
                        className="inline-flex h-8 items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)]"
                      >
                        <Pencil className="h-3 w-3" aria-hidden="true" />
                        <span>Edit</span>
                      </Link>
                      <button
                        type="button"
                        onClick={() => setDeleteTarget(project)}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[var(--border-hairline)] text-[var(--ink-muted)] transition-colors hover:border-red-300 hover:bg-red-50 hover:text-red-600"
                        aria-label={`Delete ${project.title_en}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6 shadow-2xl">
            <h2 className="font-sans text-lg font-bold text-[var(--ink-primary)]">
              Delete project?
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-secondary)]">
              This will permanently delete{" "}
              <strong>{deleteTarget.title_en}</strong> and remove its cover &amp;
              gallery files from Supabase Storage.
            </p>
            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="cursor-pointer rounded-full border border-[var(--border-hairline)] px-4 py-2 text-xs font-semibold text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)]"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={isPending}
                onClick={confirmDelete}
                className="cursor-pointer rounded-full bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
              >
                {isPending ? "Deleting..." : "Delete Forever"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
