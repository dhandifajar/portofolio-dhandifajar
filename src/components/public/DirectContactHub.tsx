"use client";

import { useRef, useState, type FormEvent } from "react";
import { AlertCircle, ArrowDown, CheckCircle2, Loader2, Send } from "lucide-react";
import type { Dictionary } from "@/data/i18n";
import type { Locale } from "@/types/i18n";
import { cn } from "@/lib/utils";
import { CopyEmailButton } from "./CopyEmailButton";
import {
  ThermalReceiptPrinter,
  type ThermalReceiptPrinterHandle,
} from "./ThermalReceiptPrinter";

interface DirectContactHubProps {
  locale: Locale;
  copy: Dictionary["cta"];
  heroCopy: Dictionary["hero"];
  receiptCopy: Dictionary["receipt"];
  email: string;
  isOpenToWork: boolean;
  cvUrl: string | null;
  linkedinUrl: string | null;
  githubUrl: string | null;
}

type TopicId = Dictionary["cta"]["topics"][number]["id"];

export function DirectContactHub({
  locale,
  copy,
  heroCopy,
  receiptCopy,
  email,
  isOpenToWork,
  cvUrl,
  linkedinUrl,
  githubUrl,
}: DirectContactHubProps) {
  const printerRef = useRef<ThermalReceiptPrinterHandle>(null);

  const [topic, setTopic] = useState<TopicId>("fulltime");
  const [name, setName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [company, setCompany] = useState("");
  const [message, setMessage] = useState("");
  const [website, setWebsite] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [sentCode, setSentCode] = useState<string | null>(null);

  const resetForm = () => {
    setName("");
    setSenderEmail("");
    setCompany("");
    setMessage("");
    setWebsite("");
    setErrorMsg(null);
    setSentCode(null);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;
    setErrorMsg(null);
    setSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email: senderEmail,
          company,
          topic,
          message,
          locale,
          website,
        }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        receiptCode?: string;
        createdAt?: string;
        error?: string;
      };

      if (!response.ok || !payload.ok || !payload.receiptCode) {
        setErrorMsg(payload.error || copy.genericError);
        return;
      }

      const topicLabel =
        copy.topics.find((t) => t.id === topic)?.label ?? topic;
      const sentAt = new Intl.DateTimeFormat(
        locale === "id" ? "id-ID" : "en-US",
        {
          day: "2-digit",
          month: "short",
          hour: "2-digit",
          minute: "2-digit",
        }
      ).format(new Date(payload.createdAt || Date.now()));

      setSentCode(payload.receiptCode);
      printerRef.current?.printConfirmation({
        receiptCode: payload.receiptCode,
        senderName: name.trim(),
        senderEmail: senderEmail.trim(),
        company: company.trim() || undefined,
        topicLabel,
        messageSnippet: message.trim(),
        sentAt,
      });
    } catch {
      setErrorMsg(copy.genericError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
      {/* Left: Editorial Headline + Sleek Frosted-Obsidian Dispatch Form */}
      <div className="flex flex-col gap-5 lg:col-span-7">
        <div className="flex flex-col gap-2.5">
          <span className="font-mono text-xs font-medium tracking-[0.06em] text-[#F27A5E]">
            {copy.tag}
          </span>

          <h2 className="flex flex-wrap items-baseline gap-x-3 font-sans text-[2rem] leading-[1.08] font-bold tracking-[-0.03em] sm:text-[2.65rem]">
            <span>{copy.titleSans}</span>
            <span className="font-serif text-[1.18em] font-normal italic text-[#F27A5E]">
              {copy.titleSerif}
            </span>
          </h2>

          <p className="max-w-[56ch] text-sm leading-[1.62] text-[#D6D3D1] sm:text-[15px]">
            {copy.subtitle}
          </p>
        </div>

        {/* Interactive Dispatch Console Card */}
        <div className="rounded-2xl border border-white/12 bg-[#1A1715]/88 p-5 shadow-[0_20px_48px_-20px_rgba(0,0,0,0.6)] backdrop-blur-md sm:p-6">
          {sentCode ? (
            <div className="flex flex-col items-start gap-4 py-4">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3.5 py-1.5 font-mono text-[11px] font-semibold text-emerald-300">
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>
                  {copy.successTitle} · #{sentCode}
                </span>
              </div>

              <p className="text-sm leading-relaxed text-[#D6D3D1]">
                {copy.successSub}
              </p>

              <button
                type="button"
                onClick={resetForm}
                className="cursor-pointer rounded-full border border-white/18 bg-white/[0.06] px-4 py-2 font-mono text-[11px] font-medium text-[#FAF8F5] transition-colors hover:border-[#F5CC65] hover:text-[#F5CC65]"
              >
                {copy.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3.5" noValidate>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] font-medium tracking-[0.07em] text-[#A8A29E]">
                  {copy.formTag}
                </span>
                <span className="font-mono text-[10px] text-[#78716C]">
                  {message.length}/2000
                </span>
              </div>

              {/* Topic Selector Pills */}
              <div
                role="radiogroup"
                aria-label={copy.topicLabel}
                className="flex flex-wrap gap-1.5"
              >
                {copy.topics.map((item) => {
                  const active = item.id === topic;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="radio"
                      aria-checked={active}
                      onClick={() => setTopic(item.id)}
                      className={cn(
                        "cursor-pointer rounded-full border px-3 py-1.5 font-mono text-[10.5px] font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CC65]/70",
                        active
                          ? "border-[#F5CC65] bg-[#F5CC65] text-[#161413] font-semibold"
                          : "border-white/12 bg-white/[0.04] text-[#D6D3D1] hover:border-white/30 hover:text-white"
                      )}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Name & Email Row */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <label className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] font-medium tracking-[0.05em] text-[#A8A29E]">
                    {copy.nameLabel} *
                  </span>
                  <input
                    type="text"
                    required
                    minLength={2}
                    maxLength={120}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={copy.namePlaceholder}
                    className="rounded-xl border border-white/12 bg-[#110F0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#78716C] transition-colors focus:border-[#F27A5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F27A5E]/40"
                  />
                </label>

                <label className="flex flex-col gap-1">
                  <span className="font-mono text-[10px] font-medium tracking-[0.05em] text-[#A8A29E]">
                    {copy.emailLabel} *
                  </span>
                  <input
                    type="email"
                    required
                    maxLength={200}
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder={copy.emailPlaceholder}
                    className="rounded-xl border border-white/12 bg-[#110F0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#78716C] transition-colors focus:border-[#F27A5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F27A5E]/40"
                  />
                </label>
              </div>

              {/* Optional Company / Role */}
              <label className="flex flex-col gap-1">
                <span className="font-mono text-[10px] font-medium tracking-[0.05em] text-[#A8A29E]">
                  {copy.companyLabel}
                </span>
                <input
                  type="text"
                  maxLength={120}
                  value={company}
                  onChange={(e) => setCompany(e.target.value)}
                  placeholder={copy.companyPlaceholder}
                  className="rounded-xl border border-white/12 bg-[#110F0E] px-3.5 py-2.5 text-sm text-[#FAF8F5] placeholder:text-[#78716C] transition-colors focus:border-[#F27A5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F27A5E]/40"
                />
              </label>

              {/* Message Textarea */}
              <label className="flex flex-col gap-1">
                <span className="font-mono text-[10px] font-medium tracking-[0.05em] text-[#A8A29E]">
                  {copy.messageLabel} *
                </span>
                <textarea
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={copy.messagePlaceholder}
                  className="resize-none rounded-xl border border-white/12 bg-[#110F0E] px-3.5 py-2.5 text-sm leading-relaxed text-[#FAF8F5] placeholder:text-[#78716C] transition-colors focus:border-[#F27A5E] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F27A5E]/40"
                />
              </label>

              {/* Honeypot field hidden from real users */}
              <div className="hidden" aria-hidden="true">
                <label>
                  Website
                  <input
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </label>
              </div>

              {errorMsg && (
                <div
                  role="alert"
                  className="flex items-center gap-2 rounded-xl border border-red-400/35 bg-red-500/15 px-3.5 py-2 text-xs text-red-200"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{errorMsg}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#D9411E] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_12px_26px_-8px_rgba(217,65,30,0.55)] transition-all hover:-translate-y-0.5 hover:bg-[#B83214] disabled:cursor-wait disabled:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5CC65]/70"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>{copy.submittingLabel}</span>
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>{copy.submitLabel}</span>
                    </>
                  )}
                </button>

                <span className="font-mono text-[10.5px] text-[#A8A29E]">
                  {copy.emailNote}{" "}
                  <a
                    href={`mailto:${email}`}
                    className="text-[#FAF8F5] underline decoration-white/30 underline-offset-2 transition-colors hover:text-[#F5CC65]"
                  >
                    {email}
                  </a>
                </span>
              </div>
            </form>
          )}
        </div>

        {/* Quick Shortcuts Row */}
        <div className="flex flex-wrap items-center gap-3 pt-0.5">
          <CopyEmailButton
            email={email}
            label={heroCopy.copyEmail}
            copiedLabel={heroCopy.emailCopied}
            variant="dark"
            className="bg-white/10 text-[#FAF8F5] border border-white/15 hover:bg-white/20"
          />

          {cvUrl && (
            <a
              href={cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#44403C] bg-[#292524] px-4 py-2.5 text-sm font-semibold text-[#FAF8F5] transition-colors hover:border-[#78716C]"
            >
              <span>{heroCopy.downloadCv}</span>
              <ArrowDown className="h-4 w-4" />
            </a>
          )}

          {linkedinUrl && (
            <a
              href={linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 font-mono text-[12.5px] text-[#D6D3D1] transition-colors hover:text-white"
            >
              LinkedIn ↗
            </a>
          )}

          {githubUrl && (
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-2 font-mono text-[12.5px] text-[#D6D3D1] transition-colors hover:text-white"
            >
              GitHub ↗
            </a>
          )}
        </div>
      </div>

      {/* Right: Thermal Receipt Printer (auto-prints confirmation on send) */}
      <div className="flex justify-center lg:col-span-5 lg:justify-end">
        <ThermalReceiptPrinter
          ref={printerRef}
          email={email}
          isOpenToWork={isOpenToWork}
          copy={receiptCopy}
        />
      </div>
    </div>
  );
}
