"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

export type MascotGaze = "left" | "center" | "right";

export interface UseMascotBehaviorOptions {
  rootMargin?: string;
  maxCenterWidth?: number;
  blinkBaseMs?: number;
  initialVisible?: boolean;
}

/**
 * Consolidates viewport-gated gaze tracking and randomized blinking for
 * ASCII companions. Attaches the passive `pointermove` listener ONLY while
 * the mascot is visible on screen and the tab is active.
 */
export function useMascotBehavior<T extends HTMLElement = HTMLDivElement>({
  rootMargin = "80px",
  maxCenterWidth,
  blinkBaseMs = 3200,
  initialVisible = false,
}: UseMascotBehaviorOptions = {}) {
  const reducedMotion = useReducedMotion();
  const wrapperRef = useRef<T | null>(null);
  const isVisibleRef = useRef(initialVisible);
  const blinkTimerRef = useRef<number | null>(null);
  const blinkResetRef = useRef<number | null>(null);
  const rafRef = useRef<number>(0);

  const [gaze, setGaze] = useState<MascotGaze>("center");
  const [isBlinking, setIsBlinking] = useState(false);

  useEffect(() => {
    const el = wrapperRef.current;
    if (!el || reducedMotion) return undefined;

    let pointerAttached = false;

    const clearBlinkTimers = () => {
      if (blinkTimerRef.current !== null) {
        window.clearTimeout(blinkTimerRef.current);
        blinkTimerRef.current = null;
      }
      if (blinkResetRef.current !== null) {
        window.clearTimeout(blinkResetRef.current);
        blinkResetRef.current = null;
      }
    };

    const scheduleBlink = () => {
      clearBlinkTimers();
      if (!isVisibleRef.current || document.hidden) return;
      const delay = blinkBaseMs + Math.random() * 2000;
      blinkTimerRef.current = window.setTimeout(() => {
        if (!isVisibleRef.current || document.hidden) return;
        setIsBlinking(true);
        blinkResetRef.current = window.setTimeout(() => {
          setIsBlinking(false);
          scheduleBlink();
        }, 140);
      }, delay);
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (!isVisibleRef.current || document.hidden || rafRef.current) return;
      rafRef.current = window.requestAnimationFrame(() => {
        rafRef.current = 0;
        const target = wrapperRef.current;
        if (!target) return;
        const rect = target.getBoundingClientRect();
        const centerSpan =
          typeof maxCenterWidth === "number"
            ? Math.min(rect.width, maxCenterWidth)
            : rect.width;
        const centerX = rect.left + centerSpan / 2;
        const dx = e.clientX - centerX;
        const next: MascotGaze = dx < -80 ? "left" : dx > 80 ? "right" : "center";
        setGaze((prev) => (prev === next ? prev : next));
      });
    };

    const setListening = (active: boolean) => {
      if (active && !pointerAttached) {
        pointerAttached = true;
        window.addEventListener("pointermove", handlePointerMove, {
          passive: true,
        });
      } else if (!active && pointerAttached) {
        pointerAttached = false;
        window.removeEventListener("pointermove", handlePointerMove);
      }
    };

    const syncActivity = () => {
      const active = isVisibleRef.current && !document.hidden;
      setListening(active);
      if (active) {
        scheduleBlink();
      } else {
        clearBlinkTimers();
      }
    };

    const io = new IntersectionObserver(
      (entries) => {
        isVisibleRef.current = entries.some((entry) => entry.isIntersecting);
        syncActivity();
      },
      { rootMargin }
    );
    io.observe(el);

    if (initialVisible) {
      syncActivity();
    }

    document.addEventListener("visibilitychange", syncActivity);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", syncActivity);
      setListening(false);
      clearBlinkTimers();
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [reducedMotion, rootMargin, maxCenterWidth, blinkBaseMs, initialVisible]);

  return {
    wrapperRef,
    gaze: reducedMotion ? "center" : gaze,
    isBlinking: reducedMotion ? false : isBlinking,
    isVisibleRef,
  };
}
