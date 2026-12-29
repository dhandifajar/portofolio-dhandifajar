import { randomBytes } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { createPublicSupabaseClient } from "@/lib/supabase/public";
import { getSiteSettings } from "@/lib/queries/projects";
import { contactMessageSchema } from "@/lib/validation/contact";
import type { Database } from "@/types/database";

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipHits = new Map<string, number[]>();

function getClientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0]?.trim() || "unknown";
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const recent = (ipHits.get(ip) ?? []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (recent.length >= RATE_LIMIT_MAX) {
    ipHits.set(ip, recent);
    return true;
  }
  recent.push(now);
  ipHits.set(ip, recent);
  return false;
}

const TOPIC_LABELS: Record<string, string> = {
  fulltime: "Full-Time Role",
  project: "Project / MVP",
  consulting: "Technical Chat",
  general: "General Inquiry",
};

async function sendEmailNotification(params: {
  to: string;
  receiptCode: string;
  senderName: string;
  senderEmail: string;
  company: string;
  topic: string;
  message: string;
  locale: "en" | "id";
}): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const from =
    process.env.CONTACT_FROM_EMAIL || "Portfolio Inbox <onboarding@resend.dev>";
  const topicLabel = TOPIC_LABELS[params.topic] ?? params.topic;
  const companyLine = params.company ? ` (${params.company})` : "";

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [params.to],
        reply_to: params.senderEmail,
        subject: `[${params.receiptCode}] ${topicLabel} — ${params.senderName}${companyLine}`,
        text: [
          `New message from your portfolio (${params.locale.toUpperCase()})`,
          `Receipt: ${params.receiptCode}`,
          `From: ${params.senderName} <${params.senderEmail}>`,
          params.company ? `Company / Role: ${params.company}` : null,
          `Topic: ${topicLabel}`,
          "",
          params.message,
        ]
          .filter((line): line is string => line !== null)
          .join("\n"),
      }),
      signal: controller.signal,
    });
    return res.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

export async function POST(request: NextRequest) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  const parsed = contactMessageSchema.safeParse(body);
  if (!parsed.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = String(issue.path[0] ?? "form");
      if (!fieldErrors[key]) {
        fieldErrors[key] = issue.message;
      }
    }
    return NextResponse.json(
      {
        ok: false,
        error: parsed.error.issues[0]?.message || "Please check your inputs.",
        fieldErrors,
      },
      { status: 400 }
    );
  }

  const data = parsed.data;

  // Silently accept honeypot submissions without persisting to Supabase
  if (data.website && data.website.trim().length > 0) {
    return NextResponse.json(
      {
        ok: true,
        receiptCode: "MSG-0000",
        createdAt: new Date().toISOString(),
        emailNotified: false,
      },
      { status: 200 }
    );
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return NextResponse.json(
      {
        ok: false,
        error:
          data.locale === "id"
            ? "Terlalu banyak percobaan. Silakan tunggu beberapa menit."
            : "Too many messages sent. Please wait a few minutes and try again.",
      },
      { status: 429 }
    );
  }

  const supabase = createPublicSupabaseClient();
  if (!supabase) {
    return NextResponse.json(
      {
        ok: false,
        error:
          data.locale === "id"
            ? "Layanan pengiriman sementara belum tersedia."
            : "Messaging service is temporarily unavailable.",
      },
      { status: 503 }
    );
  }

  const receiptCode = `MSG-${randomBytes(2).toString("hex").toUpperCase()}`;
  const createdAt = new Date().toISOString();

  // Do NOT chain .select(): anon has INSERT-only access under strict RLS
  const row: Database["public"]["Tables"]["contact_messages"]["Insert"] = {
    receipt_code: receiptCode,
    sender_name: data.name,
    sender_email: data.email,
    company: data.company || null,
    topic: data.topic,
    message: data.message,
    locale: data.locale,
    status: "unread",
    email_delivered: false,
  };
  const { error: insertError } = await supabase
    .from("contact_messages")
    .insert(row as never);

  if (insertError) {
    return NextResponse.json(
      {
        ok: false,
        error:
          data.locale === "id"
            ? "Gagal menyimpan pesan. Silakan coba lagi atau kirim email langsung."
            : "Could not save your message. Please try again or email directly.",
      },
      { status: 503 }
    );
  }

  const settings = await getSiteSettings();
  const emailNotified = await sendEmailNotification({
    to: settings.email,
    receiptCode,
    senderName: data.name,
    senderEmail: data.email,
    company: data.company,
    topic: data.topic,
    message: data.message,
    locale: data.locale,
  });

  return NextResponse.json(
    {
      ok: true,
      receiptCode,
      createdAt,
      emailNotified,
    },
    { status: 201 }
  );
}
