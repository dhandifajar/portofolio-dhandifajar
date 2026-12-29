"use client";

import { useRef, useState } from "react";
import { AlertCircle, Loader2, Upload } from "lucide-react";
import { createBrowserSupabaseClient } from "@/lib/supabase/client";
import { cn } from "@/lib/utils";

const MEDIA_BUCKET = "portfolio-media";
const MAX_FILE_BYTES = 5 * 1024 * 1024;

interface MediaUploaderProps {
  folder: "projects/covers" | "projects/gallery" | "cv";
  accept: "image" | "pdf";
  label: string;
  onUploaded: (result: { url: string; storagePath: string; fileName: string }) => void;
  className?: string;
  compact?: boolean;
}

const IMAGE_MIMES = new Set([
  "image/avif",
  "image/webp",
  "image/png",
  "image/jpeg",
]);

function sanitizeFilename(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9.-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

export function MediaUploader({
  folder,
  accept,
  label,
  onUploaded,
  className,
  compact = false,
}: MediaUploaderProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setError(null);

    if (file.size > MAX_FILE_BYTES) {
      setError("File must be 5 MB or smaller.");
      return;
    }

    if (accept === "pdf" && file.type !== "application/pdf") {
      setError("Please select a valid PDF file.");
      return;
    }

    if (accept === "image" && !IMAGE_MIMES.has(file.type)) {
      setError("Allowed formats: AVIF, WebP, PNG, or JPEG.");
      return;
    }

    setUploading(true);
    try {
      const supabase = createBrowserSupabaseClient();
      const safeName = sanitizeFilename(file.name) || (accept === "pdf" ? "cv.pdf" : "image.webp");
      const storagePath = `${folder}/${Date.now()}-${safeName}`;

      const { error: uploadError } = await supabase.storage
        .from(MEDIA_BUCKET)
        .upload(storagePath, file, {
          cacheControl: "31536000",
          upsert: false,
          contentType: file.type,
        });

      if (uploadError) {
        setError(uploadError.message || "Upload failed. Please check your session.");
        return;
      }

      const {
        data: { publicUrl },
      } = supabase.storage.from(MEDIA_BUCKET).getPublicUrl(storagePath);

      onUploaded({
        url: publicUrl,
        storagePath,
        fileName: file.name,
      });
    } catch {
      setError("Unexpected error while uploading file.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <input
        ref={inputRef}
        type="file"
        accept={
          accept === "pdf"
            ? "application/pdf"
            : "image/avif,image/webp,image/png,image/jpeg"
        }
        className="hidden"
        onChange={handleFileChange}
      />

      <button
        type="button"
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        className={cn(
          "inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-[var(--border-hairline)] bg-[var(--bg-canvas)] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent-crimson)] hover:bg-[var(--accent-soft)]/50 hover:text-[var(--accent-crimson)] disabled:cursor-wait disabled:opacity-60",
          compact ? "px-3 py-2 text-xs" : "px-4 py-3 text-sm"
        )}
      >
        {uploading ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Uploading...</span>
          </>
        ) : (
          <>
            <Upload className="h-4 w-4" aria-hidden="true" />
            <span>{label}</span>
          </>
        )}
      </button>

      {error && (
        <p role="alert" className="flex items-center gap-1.5 text-xs text-red-600">
          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{error}</span>
        </p>
      )}
    </div>
  );
}
