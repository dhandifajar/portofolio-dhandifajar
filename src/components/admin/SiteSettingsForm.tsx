"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  CheckCircle2,
  FileText,
  Loader2,
  Save,
  Trash2,
} from "lucide-react";
import { updateSiteSettingsAction } from "@/lib/actions/settings";
import type { SiteSettingsRow } from "@/types/database";
import { cn } from "@/lib/utils";
import { MediaUploader } from "./MediaUploader";

interface SiteSettingsFormProps {
  settings: SiteSettingsRow;
}

export function SiteSettingsForm({ settings }: SiteSettingsFormProps) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [isOpenToWork, setIsOpenToWork] = useState(settings.is_open_to_work);
  const [availabilityEn, setAvailabilityEn] = useState(settings.availability_en);
  const [availabilityId, setAvailabilityId] = useState(settings.availability_id);
  const [email, setEmail] = useState(settings.email);
  const [githubUrl, setGithubUrl] = useState(settings.github_url ?? "");
  const [linkedinUrl, setLinkedinUrl] = useState(settings.linkedin_url ?? "");
  const [cvUrlEn, setCvUrlEn] = useState(settings.cv_url_en ?? "");
  const [cvPathEn, setCvPathEn] = useState(settings.cv_storage_path_en ?? "");
  const [cvUrlId, setCvUrlId] = useState(settings.cv_url_id ?? "");
  const [cvPathId, setCvPathId] = useState(settings.cv_storage_path_id ?? "");

  const [feedback, setFeedback] = useState<{ type: "ok" | "err"; text: string } | null>(
    null
  );

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    setFeedback(null);

    startTransition(async () => {
      const res = await updateSiteSettingsAction({
        is_open_to_work: isOpenToWork,
        availability_en: availabilityEn,
        availability_id: availabilityId,
        email,
        github_url: githubUrl,
        linkedin_url: linkedinUrl,
        cv_url_en: cvUrlEn,
        cv_storage_path_en: cvPathEn,
        cv_url_id: cvUrlId,
        cv_storage_path_id: cvPathId,
      });

      if (!res.ok) {
        setFeedback({ type: "err", text: res.error });
        return;
      }

      setFeedback({
        type: "ok",
        text: "Settings saved & live portfolio cache updated!",
      });
      router.refresh();
    });
  };

  const inputCls =
    "w-full rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] focus:border-[var(--accent-crimson)] focus:bg-white focus:outline-none";

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="flex flex-col gap-1">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ CMS · SITE SETTINGS ]
          </span>
          <h1 className="font-sans text-3xl font-bold tracking-[-0.03em]">
            Profile{" "}
            <em className="font-serif text-[1.15em] font-normal italic text-[var(--accent-crimson)]">
              &amp; Resume
            </em>
          </h1>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#161413] px-5 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:bg-[var(--accent-crimson)] disabled:opacity-60"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          ) : (
            <Save className="h-4 w-4" aria-hidden="true" />
          )}
          <span>{isPending ? "Saving..." : "Save Settings"}</span>
        </button>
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

      {/* Availability */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
          [ AVAILABILITY ]
        </span>

        <label className="inline-flex w-fit cursor-pointer items-center gap-3">
          <input
            type="checkbox"
            checked={isOpenToWork}
            onChange={(e) => setIsOpenToWork(e.target.checked)}
            className="h-4 w-4 accent-[var(--accent-crimson)]"
          />
          <span className="text-sm font-semibold text-[var(--ink-primary)]">
            Open to Work (shows green live status dot across site)
          </span>
        </label>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
              LABEL (EN)
            </span>
            <input
              type="text"
              required
              value={availabilityEn}
              onChange={(e) => setAvailabilityEn(e.target.value)}
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
              LABEL (ID)
            </span>
            <input
              type="text"
              required
              value={availabilityId}
              onChange={(e) => setAvailabilityId(e.target.value)}
              className={inputCls}
            />
          </label>
        </div>
      </div>

      {/* Contact Links */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
        <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
          [ CONTACT &amp; SOCIAL LINKS ]
        </span>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
              PRIMARY EMAIL *
            </span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
              GITHUB URL
            </span>
            <input
              type="url"
              value={githubUrl}
              onChange={(e) => setGithubUrl(e.target.value)}
              placeholder="https://github.com/dhandifajar"
              className={inputCls}
            />
          </label>
          <label className="flex flex-col gap-1">
            <span className="font-mono text-[10px] font-semibold text-[var(--ink-muted)]">
              LINKEDIN URL
            </span>
            <input
              type="url"
              value={linkedinUrl}
              onChange={(e) => setLinkedinUrl(e.target.value)}
              placeholder="https://linkedin.com/in/..."
              className={inputCls}
            />
          </label>
        </div>
      </div>

      {/* CV PDF Uploaders */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ CV PDF — ENGLISH (EN) ]
          </span>
          {cvUrlEn && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs">
              <a
                href={cvUrlEn}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 items-center gap-2 font-mono font-medium text-[var(--accent-crimson)] hover:underline"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">View current EN CV</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setCvUrlEn("");
                  setCvPathEn("");
                }}
                className="cursor-pointer rounded p-1 text-[var(--ink-muted)] hover:text-red-600"
                aria-label="Remove EN CV"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
          <MediaUploader
            folder="cv"
            accept="pdf"
            label={cvUrlEn ? "Replace EN CV (PDF)" : "Upload EN CV (PDF)"}
            onUploaded={({ url, storagePath }) => {
              setCvUrlEn(url);
              setCvPathEn(storagePath);
            }}
          />
        </div>

        <div className="flex flex-col gap-3 rounded-2xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-6">
          <span className="font-mono text-[11px] font-semibold tracking-[0.06em] text-[var(--accent-crimson)]">
            [ CV PDF — INDONESIA (ID) ]
          </span>
          {cvUrlId && (
            <div className="flex items-center justify-between gap-2 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs">
              <a
                href={cvUrlId}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-w-0 items-center gap-2 font-mono font-medium text-[var(--accent-crimson)] hover:underline"
              >
                <FileText className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">View current ID CV</span>
              </a>
              <button
                type="button"
                onClick={() => {
                  setCvUrlId("");
                  setCvPathId("");
                }}
                className="cursor-pointer rounded p-1 text-[var(--ink-muted)] hover:text-red-600"
                aria-label="Remove ID CV"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
          <MediaUploader
            folder="cv"
            accept="pdf"
            label={cvUrlId ? "Replace ID CV (PDF)" : "Upload ID CV (PDF)"}
            onUploaded={({ url, storagePath }) => {
              setCvUrlId(url);
              setCvPathId(storagePath);
            }}
          />
        </div>
      </div>
    </form>
  );
}
