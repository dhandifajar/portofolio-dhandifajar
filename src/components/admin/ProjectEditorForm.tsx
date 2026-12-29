"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  Loader2,
  Plus,
  Save,
  Trash2,
  X,
} from "lucide-react";
import {
  renderMarkdownPreviewAction,
  saveProjectAction,
} from "@/lib/actions/projects";
import type {
  ImpactMetric,
  ProjectCategory,
  ProjectStatus,
  ProjectWithImages,
} from "@/types/database";
import { cn } from "@/lib/utils";
import { MediaUploader } from "./MediaUploader";

interface GalleryDraft {
  id?: string;
  url: string;
  storage_path: string;
  alt_en: string;
  alt_id: string;
  caption_en: string;
  caption_id: string;
  sort_order: number;
}

interface ProjectEditorFormProps {
  initialProject?: ProjectWithImages | null;
}

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]+/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 120);
}

export function ProjectEditorForm({ initialProject }: ProjectEditorFormProps) {
  const router = useRouter();
  const isEditing = Boolean(initialProject?.id);
  const [isPending, startTransition] = useTransition();

  const [langTab, setLangTab] = useState<"en" | "id">("en");
  const [slugLocked, setSlugLocked] = useState(Boolean(initialProject?.slug));

  const [slug, setSlug] = useState(initialProject?.slug ?? "");
  const [status, setStatus] = useState<ProjectStatus>(
    initialProject?.status ?? "draft"
  );
  const [category, setCategory] = useState<ProjectCategory>(
    initialProject?.category ?? "fullstack"
  );
  const [year, setYear] = useState(
    initialProject?.year ?? new Date().getFullYear()
  );
  const [sortOrder, setSortOrder] = useState(initialProject?.sort_order ?? 0);
  const [isFeatured, setIsFeatured] = useState(
    initialProject?.is_featured ?? false
  );

  const [titleEn, setTitleEn] = useState(initialProject?.title_en ?? "");
  const [titleId, setTitleId] = useState(initialProject?.title_id ?? "");
  const [summaryEn, setSummaryEn] = useState(initialProject?.summary_en ?? "");
  const [summaryId, setSummaryId] = useState(initialProject?.summary_id ?? "");
  const [roleEn, setRoleEn] = useState(
    initialProject?.role_en ?? "Fullstack Software Engineer"
  );
  const [roleId, setRoleId] = useState(
    initialProject?.role_id ?? "Fullstack Software Engineer"
  );
  const [problemEn, setProblemEn] = useState(initialProject?.problem_en ?? "");
  const [problemId, setProblemId] = useState(initialProject?.problem_id ?? "");
  const [solutionEn, setSolutionEn] = useState(initialProject?.solution_en ?? "");
  const [solutionId, setSolutionId] = useState(initialProject?.solution_id ?? "");
  const [contentEn, setContentEn] = useState(initialProject?.content_md_en ?? "");
  const [contentId, setContentId] = useState(initialProject?.content_md_id ?? "");
  const [seoTitleEn, setSeoTitleEn] = useState(initialProject?.seo_title_en ?? "");
  const [seoTitleId, setSeoTitleId] = useState(initialProject?.seo_title_id ?? "");
  const [seoDescEn, setSeoDescEn] = useState(
    initialProject?.seo_description_en ?? ""
  );
  const [seoDescId, setSeoDescId] = useState(
    initialProject?.seo_description_id ?? ""
  );

  const [metrics, setMetrics] = useState<ImpactMetric[]>(
    initialProject?.impact_metrics ?? []
  );
  const [techStack, setTechStack] = useState<string[]>(
    initialProject?.tech_stack ?? []
  );
  const [techInput, setTechInput] = useState("");

  const [coverUrl, setCoverUrl] = useState(initialProject?.cover_url ?? "");
  const [coverPath, setCoverPath] = useState(
    initialProject?.cover_storage_path ?? ""
  );
  const [coverAltEn, setCoverAltEn] = useState(
    initialProject?.cover_alt_en ?? ""
  );
  const [coverAltId, setCoverAltId] = useState(
    initialProject?.cover_alt_id ?? ""
  );
  const [liveUrl, setLiveUrl] = useState(initialProject?.live_url ?? "");
  const [repoUrl, setRepoUrl] = useState(initialProject?.repo_url ?? "");

  const [gallery, setGallery] = useState<GalleryDraft[]>(
    (initialProject?.project_images ?? []).map((img, i) => ({
      id: img.id,
      url: img.url,
      storage_path: img.storage_path,
      alt_en: img.alt_en,
      alt_id: img.alt_id,
      caption_en: img.caption_en ?? "",
      caption_id: img.caption_id ?? "",
      sort_order: i,
    }))
  );

  const [previewMode, setPreviewMode] = useState(false);
  const [previewHtml, setPreviewHtml] = useState("");
  const [previewLoading, setPreviewLoading] = useState(false);

  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const handleTitleEnChange = (val: string) => {
    setTitleEn(val);
    if (!slugLocked && !isEditing) {
      setSlug(slugify(val));
    }
  };

  const addTechTag = () => {
    const trimmed = techInput.trim();
    if (!trimmed || techStack.includes(trimmed) || techStack.length >= 16) return;
    setTechStack([...techStack, trimmed]);
    setTechInput("");
  };

  const handleTogglePreview = async () => {
    if (previewMode) {
      setPreviewMode(false);
      return;
    }
    setPreviewLoading(true);
    const md = langTab === "en" ? contentEn : contentId;
    const res = await renderMarkdownPreviewAction(md);
    setPreviewLoading(false);
    if (res.ok) {
      setPreviewHtml(res.html);
      setPreviewMode(true);
    } else {
      setFeedback({ type: "err", text: res.error });
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    startTransition(async () => {
      const res = await saveProjectAction(initialProject?.id ?? null, {
        slug,
        status,
        category,
        year,
        sort_order: sortOrder,
        is_featured: isFeatured,
        title_en: titleEn,
        title_id: titleId,
        summary_en: summaryEn,
        summary_id: summaryId,
        role_en: roleEn,
        role_id: roleId,
        problem_en: problemEn,
        problem_id: problemId,
        solution_en: solutionEn,
        solution_id: solutionId,
        content_md_en: contentEn,
        content_md_id: contentId,
        impact_metrics: metrics.filter(
          (m) => m.value.trim() && m.label_en.trim() && m.label_id.trim()
        ),
        tech_stack: techStack,
        cover_url: coverUrl,
        cover_storage_path: coverPath,
        cover_alt_en: coverAltEn,
        cover_alt_id: coverAltId,
        live_url: liveUrl,
        repo_url: repoUrl,
        seo_title_en: seoTitleEn,
        seo_title_id: seoTitleId,
        seo_description_en: seoDescEn,
        seo_description_id: seoDescId,
        gallery: gallery.map((g, i) => ({
          id: g.id,
          url: g.url,
          storage_path: g.storage_path,
          alt_en: g.alt_en,
          alt_id: g.alt_id,
          caption_en: g.caption_en || null,
          caption_id: g.caption_id || null,
          sort_order: i,
        })),
      });

      if (!res.ok) {
        setFeedback({ type: "err", text: res.error });
        return;
      }

      setFeedback({
        type: "ok",
        text: isEditing
          ? "Saved & revalidated live cache!"
          : "Project created & revalidated!",
      });

      if (!isEditing) {
        router.push(`/admin/projects/${res.id}/edit`);
      } else {
        router.refresh();
      }
    });
  };

  const enComplete = Boolean(titleEn.trim() && summaryEn.trim());
  const idComplete = Boolean(titleId.trim() && summaryId.trim());

  const inputCls =
    "w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] transition-colors focus:border-[var(--accent-crimson)] focus:bg-white focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 pb-20">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="flex flex-col gap-1">
          <Link
            href="/admin"
            className="inline-flex w-fit items-center gap-1.5 font-mono text-xs text-[var(--ink-muted)] hover:text-[var(--accent-crimson)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to Projects</span>
          </Link>
          <h1 className="font-sans text-2xl font-bold tracking-[-0.03em] sm:text-3xl">
            {isEditing ? "Edit Project" : "New Project"}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {isEditing && status === "published" && slug && (
            <Link
              href={`/projects/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-crimson)] hover:text-[var(--accent-crimson)]"
            >
              View Live &nearr;
            </Link>
          )}
          <button
            type="submit"
            disabled={isPending}
            className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#161413] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)] disabled:opacity-60"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            ) : (
              <Save className="h-4 w-4" aria-hidden="true" />
            )}
            <span>{isPending ? "Saving..." : "Save Project"}</span>
          </button>
        </div>
      </div>

      {feedback && (
        <div
          role={feedback.type === "err" ? "alert" : "status"}
          className={cn(
            "flex items-center gap-2 rounded-xl border px-4 py-3 text-sm font-medium",
            feedback.type === "ok"
              ? "border-[#BBF7D0] bg-[#ECFDF3] text-[#15803D]"
              : "border-red-200 bg-red-50 text-red-700"
          )}
        >
          {feedback.type === "ok" ? (
            <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
          )}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Core Metadata */}
      <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:grid-cols-2 lg:grid-cols-5">
        <label className="flex flex-col gap-1 lg:col-span-2">
          <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
            SLUG (URL) *
          </span>
          <input
            type="text"
            required
            value={slug}
            onChange={(e) => {
              setSlugLocked(true);
              setSlug(e.target.value);
            }}
            placeholder="portfolio-headless-cms"
            className={cn(inputCls, "font-mono text-xs")}
          />
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
            STATUS
          </span>
          <select
            value={status}
            onChange={(e) => setStatus(e.target.value as ProjectStatus)}
            className={inputCls}
          >
            <option value="draft">Draft</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </select>
        </label>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
            CATEGORY
          </span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ProjectCategory)}
            className={inputCls}
          >
            <option value="fullstack">Fullstack</option>
            <option value="backend">Backend</option>
            <option value="frontend">Frontend</option>
            <option value="mobile">Mobile</option>
            <option value="opensource">Open Source</option>
          </select>
        </label>

        <div className="grid grid-cols-2 gap-2">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
              YEAR
            </span>
            <input
              type="number"
              min={2015}
              max={2035}
              value={year}
              onChange={(e) => setYear(Number(e.target.value))}
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
              ORDER
            </span>
            <input
              type="number"
              min={0}
              max={9999}
              value={sortOrder}
              onChange={(e) => setSortOrder(Number(e.target.value))}
              className={inputCls}
            />
          </label>
        </div>

        <label className="inline-flex cursor-pointer items-center gap-2.5 sm:col-span-2 lg:col-span-5">
          <input
            type="checkbox"
            checked={isFeatured}
            onChange={(e) => setIsFeatured(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-crimson)]"
          />
          <span className="text-xs font-semibold text-[var(--ink-primary)]">
            Pin to Selected Works (Featured on homepage)
          </span>
        </label>
      </div>

      {/* Bilingual Content Card */}
      <div className="flex flex-col gap-5 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="inline-flex rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] p-1">
            {(["en", "id"] as const).map((lang) => {
              const complete = lang === "en" ? enComplete : idComplete;
              const active = langTab === lang;
              return (
                <button
                  key={lang}
                  type="button"
                  onClick={() => {
                    setLangTab(lang);
                    setPreviewMode(false);
                  }}
                  className={cn(
                    "inline-flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-xs font-semibold transition-colors",
                    active
                      ? "bg-[#161413] text-[#FAF8F5]"
                      : "text-[var(--ink-secondary)] hover:text-[#161413]"
                  )}
                >
                  <span>{lang === "en" ? "English (EN)" : "Indonesia (ID)"}</span>
                  <span
                    className={cn(
                      "h-1.5 w-1.5 rounded-full",
                      complete ? "bg-emerald-400" : "bg-amber-400"
                    )}
                    title={complete ? "Core fields complete" : "Title & summary required"}
                  />
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={handleTogglePreview}
            disabled={previewLoading}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-1.5 font-mono text-xs font-semibold text-[var(--ink-primary)] hover:border-[var(--accent-crimson)]"
          >
            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              {previewLoading
                ? "Rendering..."
                : previewMode
                  ? "Edit Markdown"
                  : "Preview Markdown"}
            </span>
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
              TITLE ({langTab.toUpperCase()}) *
            </span>
            <input
              type="text"
              required
              value={langTab === "en" ? titleEn : titleId}
              onChange={(e) =>
                langTab === "en"
                  ? handleTitleEnChange(e.target.value)
                  : setTitleId(e.target.value)
              }
              className={inputCls}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
              ROLE ({langTab.toUpperCase()})
            </span>
            <input
              type="text"
              value={langTab === "en" ? roleEn : roleId}
              onChange={(e) =>
                langTab === "en"
                  ? setRoleEn(e.target.value)
                  : setRoleId(e.target.value)
              }
              className={inputCls}
            />
          </label>
        </div>

        <label className="flex flex-col gap-1">
          <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
            SUMMARY ({langTab.toUpperCase()}) *
          </span>
          <textarea
            required
            rows={2}
            value={langTab === "en" ? summaryEn : summaryId}
            onChange={(e) =>
              langTab === "en"
                ? setSummaryEn(e.target.value)
                : setSummaryId(e.target.value)
            }
            className={inputCls}
          />
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
              HR TL;DR — PROBLEM ({langTab.toUpperCase()})
            </span>
            <textarea
              rows={2}
              value={langTab === "en" ? problemEn : problemId}
              onChange={(e) =>
                langTab === "en"
                  ? setProblemEn(e.target.value)
                  : setProblemId(e.target.value)
              }
              className={inputCls}
            />
          </label>

          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
              HR TL;DR — SOLUTION ({langTab.toUpperCase()})
            </span>
            <textarea
              rows={2}
              value={langTab === "en" ? solutionEn : solutionId}
              onChange={(e) =>
                langTab === "en"
                  ? setSolutionEn(e.target.value)
                  : setSolutionId(e.target.value)
              }
              className={inputCls}
            />
          </label>
        </div>

        <div className="flex flex-col gap-1">
          <span className="font-mono text-[10px] font-semibold tracking-[0.06em] text-[var(--ink-muted)]">
            CASE STUDY BODY — MARKDOWN ({langTab.toUpperCase()})
          </span>
          {previewMode ? (
            <div
              className="case-prose min-h-[240px] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-5"
              dangerouslySetInnerHTML={{ __html: previewHtml }}
            />
          ) : (
            <textarea
              rows={10}
              value={langTab === "en" ? contentEn : contentId}
              onChange={(e) =>
                langTab === "en"
                  ? setContentEn(e.target.value)
                  : setContentId(e.target.value)
              }
              placeholder="## Architecture Overview..."
              className={cn(inputCls, "font-mono text-xs leading-relaxed")}
            />
          )}
        </div>

        {/* Collapsible SEO Overrides */}
        <details className="rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-4">
          <summary className="cursor-pointer font-mono text-[11px] font-semibold tracking-[0.05em] text-[var(--ink-secondary)]">
            Optional SEO Overrides ({langTab.toUpperCase()})
          </summary>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                SEO TITLE
              </span>
              <input
                type="text"
                value={langTab === "en" ? seoTitleEn : seoTitleId}
                onChange={(e) =>
                  langTab === "en"
                    ? setSeoTitleEn(e.target.value)
                    : setSeoTitleId(e.target.value)
                }
                className={inputCls}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                SEO DESCRIPTION
              </span>
              <input
                type="text"
                value={langTab === "en" ? seoDescEn : seoDescId}
                onChange={(e) =>
                  langTab === "en"
                    ? setSeoDescEn(e.target.value)
                    : setSeoDescId(e.target.value)
                }
                className={inputCls}
              />
            </label>
          </div>
        </details>
      </div>

      {/* Impact Metrics & Tech Stack */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
              [ IMPACT METRICS (MAX 4) ]
            </span>
            {metrics.length < 4 && (
              <button
                type="button"
                onClick={() =>
                  setMetrics([...metrics, { value: "", label_en: "", label_id: "" }])
                }
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[var(--border-hairline)] px-3 py-1 text-xs font-semibold hover:border-[var(--accent-crimson)]"
              >
                <Plus className="h-3 w-3" aria-hidden="true" />
                <span>Add</span>
              </button>
            )}
          </div>

          {metrics.length === 0 ? (
            <p className="text-xs text-[var(--ink-muted)]">
              Optional measurable highlights shown in Selected Works &amp; Case Study TL;DR.
            </p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {metrics.map((m, idx) => (
                <div
                  key={idx}
                  className="grid grid-cols-[80px_1fr_1fr_auto] items-center gap-2"
                >
                  <input
                    type="text"
                    placeholder="99+"
                    value={m.value}
                    onChange={(e) => {
                      const next = [...metrics];
                      next[idx] = { ...next[idx], value: e.target.value };
                      setMetrics(next);
                    }}
                    className={cn(inputCls, "px-2.5 py-2 text-xs font-mono")}
                  />
                  <input
                    type="text"
                    placeholder="Label EN"
                    value={m.label_en}
                    onChange={(e) => {
                      const next = [...metrics];
                      next[idx] = { ...next[idx], label_en: e.target.value };
                      setMetrics(next);
                    }}
                    className={cn(inputCls, "px-2.5 py-2 text-xs")}
                  />
                  <input
                    type="text"
                    placeholder="Label ID"
                    value={m.label_id}
                    onChange={(e) => {
                      const next = [...metrics];
                      next[idx] = { ...next[idx], label_id: e.target.value };
                      setMetrics(next);
                    }}
                    className={cn(inputCls, "px-2.5 py-2 text-xs")}
                  />
                  <button
                    type="button"
                    onClick={() => setMetrics(metrics.filter((_, i) => i !== idx))}
                    className="cursor-pointer rounded-lg p-1.5 text-[var(--ink-muted)] hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove metric"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ TECH STACK &amp; LINKS ]
          </span>

          <div className="flex gap-2">
            <input
              type="text"
              value={techInput}
              onChange={(e) => setTechInput(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addTechTag();
                }
              }}
              placeholder="Type a tool (e.g. Next.js) and press Enter"
              className={inputCls}
            />
            <button
              type="button"
              onClick={addTechTag}
              className="cursor-pointer rounded-xl bg-[#161413] px-4 text-xs font-semibold text-white hover:bg-[var(--accent-crimson)]"
            >
              Add
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center gap-1 rounded-full border border-[var(--border-hairline)] bg-[var(--bg-subtle)] px-2.5 py-1 font-mono text-[11px]"
              >
                {tech}
                <button
                  type="button"
                  onClick={() => setTechStack(techStack.filter((t) => t !== tech))}
                  className="cursor-pointer text-[var(--ink-muted)] hover:text-red-600"
                  aria-label={`Remove ${tech}`}
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              </span>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                LIVE DEMO URL
              </span>
              <input
                type="url"
                value={liveUrl}
                onChange={(e) => setLiveUrl(e.target.value)}
                placeholder="https://..."
                className={inputCls}
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                GITHUB REPO URL
              </span>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/..."
                className={inputCls}
              />
            </label>
          </div>
        </div>
      </div>

      {/* Cover & Gallery Media Uploaders */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ COVER IMAGE (16:10) ]
          </span>

          {coverUrl && (
            <div className="relative overflow-hidden rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-subtle)]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverUrl}
                alt={coverAltEn || "Cover preview"}
                className="aspect-[16/10] w-full object-cover"
              />
              <button
                type="button"
                onClick={() => {
                  setCoverUrl("");
                  setCoverPath("");
                }}
                className="absolute top-2 right-2 cursor-pointer rounded-full bg-[#161413]/80 p-1.5 text-white hover:bg-red-600"
                aria-label="Remove cover image"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}

          <MediaUploader
            folder="projects/covers"
            accept="image"
            label={coverUrl ? "Replace Cover Image" : "Upload Cover Image"}
            onUploaded={({ url, storagePath }) => {
              setCoverUrl(url);
              setCoverPath(storagePath);
            }}
          />

          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input
              type="text"
              placeholder="Alt text (EN)"
              value={coverAltEn}
              onChange={(e) => setCoverAltEn(e.target.value)}
              className={cn(inputCls, "py-2 text-xs")}
            />
            <input
              type="text"
              placeholder="Alt text (ID)"
              value={coverAltId}
              onChange={(e) => setCoverAltId(e.target.value)}
              className={cn(inputCls, "py-2 text-xs")}
            />
          </div>
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-5">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ GALLERY SCREENSHOTS ({gallery.length}/12) ]
          </span>

          <MediaUploader
            folder="projects/gallery"
            accept="image"
            label="Add Gallery Image"
            compact
            onUploaded={({ url, storagePath }) => {
              setGallery((prev) => [
                ...prev,
                {
                  url,
                  storage_path: storagePath,
                  alt_en: "",
                  alt_id: "",
                  caption_en: "",
                  caption_id: "",
                  sort_order: prev.length,
                },
              ]);
            }}
          />

          {gallery.length > 0 && (
            <div className="flex flex-col gap-2.5">
              {gallery.map((img, idx) => (
                <div
                  key={`${img.storage_path}-${idx}`}
                  className="flex items-start gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] p-2.5"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={img.url}
                    alt={img.alt_en || `Gallery ${idx + 1}`}
                    className="h-14 w-20 shrink-0 rounded-lg object-cover"
                  />
                  <div className="grid flex-1 grid-cols-1 gap-1.5 sm:grid-cols-2">
                    <input
                      type="text"
                      placeholder="Alt EN"
                      value={img.alt_en}
                      onChange={(e) => {
                        const next = [...gallery];
                        next[idx] = { ...next[idx], alt_en: e.target.value };
                        setGallery(next);
                      }}
                      className={cn(inputCls, "py-1.5 text-xs")}
                    />
                    <input
                      type="text"
                      placeholder="Alt ID"
                      value={img.alt_id}
                      onChange={(e) => {
                        const next = [...gallery];
                        next[idx] = { ...next[idx], alt_id: e.target.value };
                        setGallery(next);
                      }}
                      className={cn(inputCls, "py-1.5 text-xs")}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setGallery(gallery.filter((_, i) => i !== idx))}
                    className="cursor-pointer rounded-lg p-1.5 text-[var(--ink-muted)] hover:bg-red-50 hover:text-red-600"
                    aria-label="Remove gallery image"
                  >
                    <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
