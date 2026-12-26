"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { Component, useEffect, useRef, useState } from "react";
import type { ReactNode } from "react";

const DynamicLanyard = dynamic(
  () => import("@/components/reactbits/Lanyard"),
  { ssr: false }
);

interface LanyardShowcaseProps {
  badgeTag: string;
  hint: string;
  portraitSrc: string;
  name: string;
  role: string;
}

class WebGLErrorBoundary extends Component<
  { children: ReactNode; fallback: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    // Fallback gracefully to static badge
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function createBackBadgeDataUrl(): string {
  const w = 720;
  const h = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#161413";
  ctx.fillRect(0, 0, w, h);

  const grad = ctx.createLinearGradient(0, 0, w, 120);
  grad.addColorStop(0, "#D9411E");
  grad.addColorStop(1, "#8A1B0E");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, w, 14);

  ctx.strokeStyle = "rgba(255,255,255,0.08)";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, 42, 48, w - 84, h - 96, 36);
  ctx.stroke();

  ctx.fillStyle = "#F27A5E";
  ctx.font = "600 22px monospace";
  ctx.fillText("[ ENGINEER PASS · ID-2026 ]", 76, 178);

  ctx.fillStyle = "#FAF8F5";
  ctx.font = "700 66px sans-serif";
  ctx.fillText("dhandi", 76, 290);
  ctx.fillStyle = "#F27A5E";
  ctx.font = "italic 74px Georgia, serif";
  ctx.fillText("fajar.", 310, 292);

  ctx.strokeStyle = "rgba(255,255,255,0.12)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(76, 344);
  ctx.lineTo(w - 76, 344);
  ctx.stroke();

  const specs = [
    ["ROLE", "Fullstack Software Engineer"],
    ["STACK", "TypeScript · Next.js · PostgreSQL"],
    ["FOCUS", "Performance · Clean Architecture"],
    ["BASE", "Indonesia (WIB / UTC+7)"],
  ];

  specs.forEach(([k, v], i) => {
    const y = 430 + i * 102;
    ctx.fillStyle = "#A8A29E";
    ctx.font = "600 18px monospace";
    ctx.fillText(k, 76, y);
    ctx.fillStyle = "#FAF8F5";
    ctx.font = "600 30px sans-serif";
    ctx.fillText(v, 76, y + 40);
  });

  ctx.fillStyle = "rgba(255,255,255,0.16)";
  for (let i = 0; i < 42; i++) {
    const barW = i % 5 === 0 ? 7 : i % 3 === 0 ? 5 : 2;
    const x = 76 + i * 13.4;
    if (x < w - 76) {
      ctx.fillRect(x, 895, barW, 56);
    }
  }

  ctx.fillStyle = "#A8A29E";
  ctx.font = "500 18px monospace";
  ctx.fillText("PORT-2026-DF-SWE", 76, 986);
  ctx.fillStyle = "#F27A5E";
  ctx.fillText("OPEN TO WORK", w - 210, 986);

  return canvas.toDataURL("image/png");
}

function createFrontBadgeDataUrl(img: HTMLImageElement, name: string, role: string): string {
  const w = 720;
  const h = 1080;
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d");
  if (!ctx) return "";

  ctx.fillStyle = "#FAF8F5";
  ctx.fillRect(0, 0, w, h);

  const stripe = ctx.createLinearGradient(0, 0, w, 0);
  stripe.addColorStop(0, "#A82414");
  stripe.addColorStop(1, "#D9411E");
  ctx.fillStyle = stripe;
  ctx.fillRect(0, 0, w, 16);

  ctx.fillStyle = "#161413";
  ctx.font = "700 28px sans-serif";
  ctx.fillText("dhandi", 54, 134);
  ctx.fillStyle = "#A82414";
  ctx.font = "italic 34px Georgia, serif";
  ctx.fillText("fajar", 156, 135);

  ctx.fillStyle = "#78716C";
  ctx.font = "600 20px monospace";
  ctx.fillText("[ ID-2026 ]", w - 186, 133);

  const px = 54;
  const py = 172;
  const pw = w - 108;
  const ph = 650;

  ctx.save();
  drawRoundedRect(ctx, px, py, pw, ph, 28);
  ctx.clip();

  const imgRatio = img.naturalWidth / img.naturalHeight;
  const boxRatio = pw / ph;
  let drawW = pw;
  let drawH = ph;
  let drawX = px;
  let drawY = py;

  if (imgRatio > boxRatio) {
    drawH = ph * 1.12;
    drawW = drawH * imgRatio;
    drawX = px - (drawW - pw) / 2;
    drawY = py - (drawH - ph) * 0.14;
  } else {
    drawW = pw * 1.18;
    drawH = drawW / imgRatio;
    drawX = px - (drawW - pw) / 2;
    drawY = py - (drawH - ph) * 0.22;
  }

  ctx.drawImage(img, drawX, drawY, drawW, drawH);

  const fade = ctx.createLinearGradient(0, py + ph - 120, 0, py + ph);
  fade.addColorStop(0, "rgba(22,20,19,0)");
  fade.addColorStop(1, "rgba(22,20,19,0.25)");
  ctx.fillStyle = fade;
  ctx.fillRect(px, py + ph - 120, pw, 120);
  ctx.restore();

  ctx.strokeStyle = "#E6E0D8";
  ctx.lineWidth = 2;
  drawRoundedRect(ctx, px, py, pw, ph, 28);
  ctx.stroke();

  ctx.fillStyle = "#161413";
  ctx.font = "700 48px sans-serif";
  ctx.fillText(name, 54, 898);

  ctx.fillStyle = "#A82414";
  ctx.font = "600 22px monospace";
  ctx.fillText(role.toUpperCase(), 54, 940);

  ctx.strokeStyle = "#E6E0D8";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(54, 976);
  ctx.lineTo(w - 54, 976);
  ctx.stroke();

  ctx.fillStyle = "#ECFDF3";
  drawRoundedRect(ctx, 54, 998, 224, 42, 21);
  ctx.fill();
  ctx.fillStyle = "#15803D";
  ctx.beginPath();
  ctx.arc(82, 1019, 7, 0, Math.PI * 2);
  ctx.fill();
  ctx.font = "700 18px sans-serif";
  ctx.fillText("Open to Work", 102, 1026);

  ctx.fillStyle = "#78716C";
  ctx.font = "500 19px monospace";
  ctx.fillText("INDONESIA · WIB", w - 230, 1026);

  return canvas.toDataURL("image/png");
}

function StaticBadgeFallback({
  portraitSrc,
  name,
  role,
}: {
  portraitSrc: string;
  name: string;
  role: string;
}) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center px-6">
      <div className="h-14 w-6 rounded-t-sm bg-gradient-to-b from-[#681107] to-[#A82414] shadow-sm" />
      <div className="h-3 w-8 rounded-sm bg-[#D6D3D1] shadow-sm" />
      <div className="w-[248px] overflow-hidden rounded-[20px] border border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[0_24px_48px_rgba(22,20,19,0.14)]">
        <div className="h-1.5 w-full bg-gradient-to-r from-[#A82414] to-[#D9411E]" />
        <div className="p-3.5">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-bold tracking-tight text-[var(--ink-primary)]">
              dhandi{" "}
              <span className="font-serif text-sm italic font-normal text-[var(--accent-crimson)]">
                fajar
              </span>
            </span>
            <span className="font-mono text-[9px] text-[var(--ink-muted)]">[ ID-2026 ]</span>
          </div>
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[var(--bg-subtle)]">
            <Image
              src={portraitSrc}
              alt={`${name} — ${role}`}
              fill
              sizes="248px"
              className="object-cover object-[center_20%]"
            />
          </div>
          <div className="mt-3">
            <p className="font-sans text-lg font-bold leading-tight text-[var(--ink-primary)]">
              {name}
            </p>
            <p className="mt-0.5 font-mono text-[10px] font-medium uppercase tracking-wider text-[var(--accent-crimson)]">
              {role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function LanyardShowcase({
  badgeTag,
  hint,
  portraitSrc,
  name,
  role,
}: LanyardShowcaseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [shouldLoad3D, setShouldLoad3D] = useState(false);
  const [textures, setTextures] = useState<{ front: string; back: string } | null>(
    null
  );

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShouldLoad3D(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!shouldLoad3D) return;
    let cancelled = false;
    const img = new window.Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (cancelled) return;
      const front = createFrontBadgeDataUrl(img, name, role);
      const back = createBackBadgeDataUrl();
      if (front && back) {
        setTextures({ front, back });
      }
    };
    img.src = portraitSrc;
    return () => {
      cancelled = true;
    };
  }, [shouldLoad3D, portraitSrc, name, role]);

  const fallback = (
    <StaticBadgeFallback portraitSrc={portraitSrc} name={name} role={role} />
  );

  return (
    <div
      ref={containerRef}
      className="relative flex h-[480px] sm:h-[520px] w-full flex-col overflow-hidden rounded-[22px] border border-[var(--border-hairline)] bg-[var(--bg-subtle)] dossier-dot-grid"
    >
      <div className="pointer-events-none relative z-10 flex items-center justify-between px-5 pt-4">
        <span className="rounded-md bg-[var(--bg-surface)]/90 px-2.5 py-1 font-mono text-[10px] font-medium tracking-[0.06em] text-[var(--accent-crimson)] border border-[var(--border-hairline)]">
          {badgeTag}
        </span>
      </div>

      <div className="relative flex-1 w-full -mt-6">
        {textures ? (
          <WebGLErrorBoundary fallback={fallback}>
            <DynamicLanyard
              frontImage={textures.front}
              backImage={textures.back}
              imageFit="cover"
              cardColor="#FAF8F5"
              orientation="portrait"
              finish="matte"
              cornerRadius={0.07}
              size={1.0}
              anchor="center"
              strapLength={0.95}
              strapColor="#A82414"
              strapWidth={1.05}
              metal="silver"
              breeze={0.35}
              gravity={1.0}
              damping={0.45}
              elasticity={0.35}
              interactive={true}
              intro={true}
              className="h-full w-full"
            />
          </WebGLErrorBoundary>
        ) : (
          fallback
        )}
      </div>

      <div className="pointer-events-none relative z-10 pb-4 text-center">
        <span className="rounded-full border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 px-3 py-1 font-mono text-[10px] text-[var(--ink-secondary)]">
          {hint}
        </span>
      </div>
    </div>
  );
}
