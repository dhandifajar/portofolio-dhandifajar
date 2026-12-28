"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { cn } from "@/lib/utils";

interface HalftoneWaveTransitionProps {
  topColor?: string;
  bottomColor?: string;
  className?: string;
}

function clamp01(value: number) {
  return value < 0 ? 0 : value > 1 ? 1 : value;
}

function smoothstep(x: number) {
  const t = clamp01(x);
  return t * t * (3 - 2 * t);
}

/**
 * Scroll-reactive halftone dot wave bridging Cream (#FAF8F5) into Obsidian (#161413).
 * Follows ARCHITECTURE.md Section 11: DPR capped at 1.5, passive scroll listener
 * attached ONLY while intersecting, stops rAF once damped progress settles,
 * and renders a single static frame for `prefers-reduced-motion: reduce`.
 */
export function HalftoneWaveTransition({
  topColor = "#FAF8F5",
  bottomColor = "#161413",
  className,
}: HalftoneWaveTransitionProps) {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const wrapper = wrapperRef.current;
    const canvas = canvasRef.current;
    if (!wrapper || !canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let raf = 0;
    let visible = false;
    let scrollAttached = false;
    let targetP = 0.5;
    let currentP = reducedMotion ? 0.5 : 0.5;

    const draw = (progress: number) => {
      if (width <= 0 || height <= 0) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.fillStyle = topColor;
      ctx.fillRect(0, 0, width, height);

      const step = width < 640 ? 9 : 11;
      const cols = Math.ceil(width / step) + 1;
      const rows = Math.ceil(height / step) + 1;
      const phase = progress * Math.PI * 1.9;
      const baseY = 0.78 - progress * 0.46;
      const band = 0.36;

      ctx.fillStyle = bottomColor;

      // Batch all partial halftone circles into one path for 60 FPS rendering
      ctx.beginPath();
      for (let r = 0; r < rows; r++) {
        const cy = r * step + step * 0.5;
        const v = cy / height;

        for (let c = 0; c < cols; c++) {
          const cx = c * step + step * 0.5;
          const u = cx / width;

          const wave =
            Math.sin(u * Math.PI * 2.5 + phase) * 0.17 +
            Math.sin(u * Math.PI * 4.9 - phase * 0.65 + 0.9) * 0.065;
          const depth = (v - (baseY + wave)) / band;

          if (depth <= 0.02) continue;

          if (depth >= 0.98) {
            ctx.fillRect(cx - step * 0.52, cy - step * 0.52, step * 1.04, step * 1.04);
          } else {
            const radius = smoothstep(depth) * step * 0.72;
            if (radius > 0.35) {
              ctx.moveTo(cx + radius, cy);
              ctx.arc(cx, cy, radius, 0, Math.PI * 2);
            }
          }
        }
      }
      ctx.fill();

      // Solid 2px bottom edge seal prevents any sub-pixel gap into the next section
      ctx.fillRect(0, height - 2, width, 2);
    };

    const readProgress = () => {
      const rect = wrapper.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const total = vh + rect.height;
      return clamp01((vh - rect.top) / Math.max(1, total));
    };

    const tick = () => {
      raf = 0;
      if (!visible || document.hidden) return;
      currentP += (targetP - currentP) * 0.14;
      const done = Math.abs(targetP - currentP) < 0.001;
      if (done) currentP = targetP;
      draw(currentP);
      if (!done) {
        raf = window.requestAnimationFrame(tick);
      }
    };

    const schedule = () => {
      if (reducedMotion || !visible || document.hidden || raf) return;
      raf = window.requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetP = readProgress();
      schedule();
    };

    const setScrollListening = (active: boolean) => {
      if (reducedMotion) return;
      if (active && !scrollAttached) {
        scrollAttached = true;
        window.addEventListener("scroll", onScroll, { passive: true });
      } else if (!active && scrollAttached) {
        scrollAttached = false;
        window.removeEventListener("scroll", onScroll);
      }
    };

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      width = Math.max(1, Math.floor(rect.width));
      height = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.round(width * dpr));
      canvas.height = Math.max(1, Math.round(height * dpr));
      if (reducedMotion) {
        draw(0.5);
      } else {
        targetP = readProgress();
        currentP = targetP;
        draw(currentP);
      }
    };

    const onVisibility = () => {
      if (!document.hidden && visible && !reducedMotion) {
        targetP = readProgress();
        schedule();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrapper);

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries.some((entry) => entry.isIntersecting);
        setScrollListening(visible);
        if (visible && !reducedMotion) {
          targetP = readProgress();
          schedule();
        } else if (raf) {
          window.cancelAnimationFrame(raf);
          raf = 0;
        }
      },
      { rootMargin: "120px" }
    );
    io.observe(wrapper);

    document.addEventListener("visibilitychange", onVisibility);
    resize();

    return () => {
      if (raf) window.cancelAnimationFrame(raf);
      setScrollListening(false);
      io.disconnect();
      resizeObserver.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [bottomColor, reducedMotion, topColor]);

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      style={{ backgroundColor: topColor }}
      className={cn(
        "relative -mb-px h-[148px] w-full overflow-hidden sm:h-[192px]",
        className
      )}
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
