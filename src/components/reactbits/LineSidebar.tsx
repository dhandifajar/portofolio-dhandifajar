'use client';

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type PointerEvent as ReactPointerEvent
} from 'react';
import { useReducedMotion } from '@/hooks/useReducedMotion';
import { cn } from '@/lib/utils';

type Falloff = 'linear' | 'smooth' | 'sharp';
type Side = 'left' | 'right';

export interface LineSidebarProps {
  items: string[];
  accentColor?: string;
  textColor?: string;
  markerColor?: string;
  showIndex?: boolean;
  showMarker?: boolean;
  proximityRadius?: number;
  maxShift?: number;
  falloff?: Falloff;
  markerLength?: number;
  markerGap?: number;
  tickScale?: number;
  scaleTick?: boolean;
  itemGap?: number;
  fontSize?: number;
  smoothing?: number;
  defaultActive?: number | null;
  activeIndex?: number | null;
  side?: Side;
  ariaLabel?: string;
  onItemClick?: (index: number, label: string) => void;
  className?: string;
}

const FALLOFF_CURVES: Record<Falloff, (p: number) => number> = {
  linear: p => p,
  smooth: p => p * p * (3 - 2 * p),
  sharp: p => p * p * p
};

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const LineSidebar = ({
  items,
  accentColor = '#F27A5E',
  textColor = '#D6D3D1',
  markerColor = '#57534E',
  showIndex = true,
  showMarker = true,
  proximityRadius = 100,
  maxShift = 20,
  falloff = 'smooth',
  markerLength = 34,
  markerGap = 12,
  tickScale = 0.5,
  scaleTick = true,
  itemGap = 16,
  fontSize = 0.95,
  smoothing = 95,
  defaultActive = null,
  activeIndex: controlledActive,
  side = 'left',
  ariaLabel = 'Section navigation',
  onItemClick,
  className = ''
}: LineSidebarProps) => {
  const reducedMotion = useReducedMotion();
  const isControlled = controlledActive !== undefined;
  const [internalActive, setInternalActive] = useState<number | null>(defaultActive);
  const currentActive = isControlled ? controlledActive : internalActive;

  const listRef = useRef<HTMLUListElement>(null);
  const itemRefs = useRef<(HTMLLIElement | null)[]>([]);
  const targetsRef = useRef<number[]>([]);
  const currentRef = useRef<number[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(0);
  const activeRef = useRef<number | null>(currentActive);
  const smoothingRef = useRef(smoothing);
  const reducedRef = useRef(reducedMotion);

  const applyImmediate = useCallback(() => {
    const els = itemRefs.current;
    for (let i = 0; i < els.length; i++) {
      const el = els[i];
      if (!el) continue;
      const value = Math.max(targetsRef.current[i] || 0, activeRef.current === i ? 1 : 0);
      currentRef.current[i] = value;
      el.style.setProperty('--effect', value.toFixed(4));
    }
  }, []);

  const startLoop = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }

    if (reducedRef.current) {
      applyImmediate();
      return;
    }

    lastRef.current = performance.now();
    const tick = (now: number) => {
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      const tau = Math.max(smoothingRef.current, 1) / 1000;
      const k = 1 - Math.exp(-dt / tau);

      let moving = false;
      const els = itemRefs.current;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) continue;
        const target = Math.max(targetsRef.current[i] || 0, activeRef.current === i ? 1 : 0);
        const cur = currentRef.current[i] || 0;
        const next = cur + (target - cur) * k;
        const settled = Math.abs(target - next) < 0.0015;
        const value = settled ? target : next;
        currentRef.current[i] = value;
        el.style.setProperty('--effect', value.toFixed(4));
        if (!settled) moving = true;
      }

      rafRef.current = moving ? requestAnimationFrame(tick) : null;
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [applyImmediate]);

  useIsomorphicLayoutEffect(() => {
    activeRef.current = currentActive;
    smoothingRef.current = smoothing;
    reducedRef.current = reducedMotion;
    startLoop();
  }, [currentActive, smoothing, reducedMotion, items.length, startLoop]);

  const handlePointerMove = useCallback(
    (e: ReactPointerEvent<HTMLUListElement>) => {
      const list = listRef.current;
      if (!list) return;
      const rect = list.getBoundingClientRect();
      const pointerY = e.clientY - rect.top;
      const ease = FALLOFF_CURVES[falloff] ?? FALLOFF_CURVES.linear;
      const els = itemRefs.current;
      for (let i = 0; i < els.length; i++) {
        const el = els[i];
        if (!el) continue;
        const center = el.offsetTop + el.offsetHeight / 2;
        const distance = Math.abs(pointerY - center);
        targetsRef.current[i] = ease(Math.max(0, 1 - distance / proximityRadius));
      }
      startLoop();
    },
    [falloff, proximityRadius, startLoop]
  );

  const handlePointerLeave = useCallback(() => {
    targetsRef.current = targetsRef.current.map(() => 0);
    startLoop();
  }, [startLoop]);

  const handleClick = useCallback(
    (index: number, label: string) => {
      if (!isControlled) {
        setInternalActive(index);
      }
      onItemClick?.(index, label);
    },
    [isControlled, onItemClick]
  );

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    },
    []
  );

  const isRight = side === 'right';

  const tickClass = showMarker
    ? cn(
        "after:absolute after:top-[calc(100%+var(--item-gap)/2)] after:h-px after:opacity-45 after:content-[''] last:after:content-none after:[background-color:var(--marker-color)] after:[width:calc(var(--marker-length)*var(--tick-scale))]",
        isRight
          ? 'after:right-[calc(-1*var(--marker-length)-var(--marker-gap))]'
          : 'after:left-[calc(-1*var(--marker-length)-var(--marker-gap))]',
        scaleTick
          ? isRight
            ? 'after:origin-right after:[transform:translateY(-50%)_scaleX(calc(0.7+var(--effect,0)*0.6))]'
            : 'after:origin-left after:[transform:translateY(-50%)_scaleX(calc(0.7+var(--effect,0)*0.6))]'
          : 'after:-translate-y-1/2'
      )
    : '';

  return (
    <nav
      aria-label={ariaLabel}
      className={cn(
        'relative flex',
        isRight ? 'justify-end' : 'justify-start',
        showMarker &&
          (isRight
            ? '[padding-right:calc(var(--marker-length)+var(--marker-gap))]'
            : '[padding-left:calc(var(--marker-length)+var(--marker-gap))]'),
        className
      )}
      style={
        {
          '--accent-color': accentColor,
          '--text-color': textColor,
          '--marker-color': markerColor,
          '--marker-length': `${markerLength}px`,
          '--marker-gap': `${markerGap}px`,
          '--tick-scale': tickScale,
          '--max-shift': `${maxShift}px`,
          '--item-gap': `${itemGap}px`,
          '--font-size': `${fontSize}rem`,
          '--smoothing': `${smoothing}ms`
        } as CSSProperties
      }
    >
      <ul
        ref={listRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        className="m-0 flex list-none flex-col py-2 [gap:var(--item-gap)]"
      >
        {items.map((label, index) => {
          const isActive = currentActive === index;
          return (
            <li
              key={`${label}-${index}`}
              ref={el => {
                itemRefs.current[index] = el;
              }}
              className={cn(
                "relative before:absolute before:-inset-x-6 before:-inset-y-[4px] before:content-['']",
                tickClass
              )}
            >
              {showMarker && (
                <span
                  aria-hidden="true"
                  className={cn(
                    'pointer-events-none absolute top-1/2 h-px w-[length:var(--marker-length)] [background-color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--marker-color))] [transform:translateY(-50%)_scaleX(calc(0.65+var(--effect,0)*0.55))]',
                    isRight
                      ? 'right-[calc(-1*var(--marker-length)-var(--marker-gap))] origin-right'
                      : 'left-[calc(-1*var(--marker-length)-var(--marker-gap))] origin-left'
                  )}
                />
              )}

              <button
                type="button"
                aria-current={isActive ? 'location' : undefined}
                onClick={() => handleClick(index, label)}
                className={cn(
                  'relative inline-flex w-full cursor-pointer items-baseline whitespace-nowrap bg-transparent p-0 leading-[1.2] outline-none [font-size:var(--font-size)] [color:color-mix(in_srgb,var(--accent-color)_calc(var(--effect,0)*100%),var(--text-color))] focus-visible:underline focus-visible:underline-offset-4',
                  isRight
                    ? 'justify-end text-right [transform:translateX(calc(var(--effect,0)*var(--max-shift)*-1))]'
                    : 'justify-start text-left [transform:translateX(calc(var(--effect,0)*var(--max-shift)))]',
                  isActive ? 'font-semibold' : 'font-normal'
                )}
              >
                {showIndex && !isRight && (
                  <span className="mr-2.5 font-mono text-[0.78em] [opacity:calc(0.55+var(--effect,0)*0.45)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
                <span>{label}</span>
                {showIndex && isRight && (
                  <span className="ml-2.5 font-mono text-[0.78em] [opacity:calc(0.55+var(--effect,0)*0.45)]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                )}
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default LineSidebar;
