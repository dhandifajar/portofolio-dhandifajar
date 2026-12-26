"use client";

import { useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";

interface CopyEmailButtonProps {
  email: string;
  label: string;
  copiedLabel: string;
  variant?: "light" | "dark" | "link";
  className?: string;
}

export function CopyEmailButton({
  email,
  label,
  copiedLabel,
  variant = "light",
  className,
}: CopyEmailButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = email;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  if (variant === "link") {
    return (
      <button
        type="button"
        onClick={handleCopy}
        className={cn(
          "inline-flex items-center gap-1.5 font-mono text-xs text-[var(--ink-secondary)] hover:text-[var(--accent-crimson)] transition-colors cursor-pointer",
          className
        )}
      >
        {copied ? (
          <Check className="h-3.5 w-3.5 text-[var(--status-open)]" />
        ) : (
          <Copy className="h-3.5 w-3.5" />
        )}
        <span>{copied ? copiedLabel : label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-all duration-200 cursor-pointer",
        variant === "dark"
          ? "bg-[var(--accent-crimson)] text-white hover:bg-[var(--accent-crimson-hover)]"
          : "border border-[var(--border-hairline)] bg-[var(--bg-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]",
        className
      )}
    >
      {copied ? (
        <Check
          className={cn(
            "h-4 w-4",
            variant === "dark" ? "text-white" : "text-[var(--status-open)]"
          )}
        />
      ) : (
        <Copy className="h-4 w-4" />
      )}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
