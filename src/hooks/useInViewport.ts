"use client";

import { useEffect, useRef, useState } from "react";

export interface UseInViewportOptions {
  rootMargin?: string;
  threshold?: number | number[];
  once?: boolean;
  disabled?: boolean;
  initialVisible?: boolean;
}

/**
 * Shared IntersectionObserver hook for lazy-mounting heavy islands and
 * pausing off-screen animations without attaching global scroll listeners.
 */
export function useInViewport<T extends HTMLElement = HTMLDivElement>({
  rootMargin = "0px",
  threshold = 0,
  once = false,
  disabled = false,
  initialVisible = false,
}: UseInViewportOptions = {}) {
  const ref = useRef<T | null>(null);
  const [inView, setInView] = useState(initialVisible);

  useEffect(() => {
    if (disabled) return undefined;
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.some((entry) => entry.isIntersecting);
        if (intersecting) {
          setInView(true);
          if (once) observer.disconnect();
        } else if (!once) {
          setInView(false);
        }
      },
      { rootMargin, threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [rootMargin, threshold, once, disabled]);

  return [ref, disabled ? false : inView] as const;
}
