'use client';

import React, {
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import {
  Check,
  FileText,
  Pencil,
  RotateCw,
  Search,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { useReducedMotion } from '@/hooks/useReducedMotion';

import './CallChip.css';

export type CallChipStatus = 'idle' | 'running' | 'done' | 'error';
export type CallChipIcon = 'terminal' | 'file' | 'search' | 'edit';

export interface CallChipProps {
  icon?: CallChipIcon | ReactNode;
  name?: string;
  argument?: string;
  status?: CallChipStatus;
  expectedMs?: number;
  size?: number;
  radius?: number;
  color?: string;
  surfaceColor?: string;
  progressColor?: string;
  progressOpacity?: number;
  doneColor?: string;
  errorColor?: string;
  washOpacity?: number;
  shake?: number;
  showTimer?: boolean;
  onRetry?: () => void;
  className?: string;
  style?: CSSProperties;
}

type Glyph = 'tool' | 'check' | 'retry';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

const HOLD_AT = 0.9;
const SHAKE = [0, -1, 1, -0.66, 0.66, -0.33, 0];
const ICONS: Record<CallChipIcon, LucideIcon> = {
  terminal: Terminal,
  file: FileText,
  search: Search,
  edit: Pencil,
};
const WORDS: Record<CallChipStatus, string> = {
  running: 'running',
  done: 'done',
  error: 'failed',
  idle: 'queued',
};

const fmt = (ms: number) => (ms < 10000 ? `${Math.round(ms)} ms` : `${(ms / 1000).toFixed(1)} s`);
const glyphOf = (s: CallChipStatus): Glyph =>
  s === 'done' ? 'check' : s === 'error' ? 'retry' : 'tool';

const CallChip: React.FC<CallChipProps> = ({
  icon = 'terminal',
  name = 'bash',
  argument = 'npm test',
  status = 'running',
  expectedMs = 2500,
  size = 34,
  radius = 10,
  color = 'currentColor',
  surfaceColor = '#1c1c1e',
  progressColor = 'currentColor',
  progressOpacity = 0.08,
  doneColor = '#22c55e',
  errorColor = '#ef4444',
  washOpacity = 0.14,
  shake = 6,
  showTimer = true,
  onRetry,
  className = '',
  style,
}) => {
  const reducedMotion = useReducedMotion();
  const reducedMotionRef = useRef(reducedMotion);
  const rootRef = useRef<HTMLSpanElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const timerRef = useRef<HTMLSpanElement>(null);
  const srRef = useRef<HTMLSpanElement>(null);
  const hasApplied = useRef(false);
  const fraction = useRef(0);
  const clock = useRef({ ms: 0 });
  const shakeAnim = useRef<Animation | null>(null);
  const [pressed, setPressed] = useState(false);

  const nextGlyph = glyphOf(status);
  const [glyphRoll, setGlyphRoll] = useState<{ cur: Glyph; prev: Glyph | null }>({
    cur: nextGlyph,
    prev: null,
  });
  if (nextGlyph !== glyphRoll.cur) {
    setGlyphRoll({ cur: nextGlyph, prev: glyphRoll.cur });
  }

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const root = rootRef.current;
    root?.setAttribute('data-mounted', '');
    return () => {
      shakeAnim.current?.cancel();
    };
  }, []);

  useIsomorphicLayoutEffect(() => {
    const setFraction = (f: number, instant: boolean) => {
      const fill = fillRef.current;
      if (!fill) return;
      fraction.current = f;
      if (instant) fill.style.transition = 'none';
      fill.style.transform = `scaleX(${f})`;
      if (instant) {
        void fill.getBoundingClientRect();
        fill.style.transition = '';
      }
    };

    const animate = hasApplied.current || status === 'running';
    if (status === 'running') {
      shakeAnim.current?.cancel();
      setFraction(0, true);
      if (animate) setFraction(HOLD_AT, false);
    } else if (status === 'done') {
      setFraction(1, !animate);
    } else if (status === 'error') {
      const fill = fillRef.current;
      const live =
        fill && typeof DOMMatrix !== 'undefined'
          ? new DOMMatrix(getComputedStyle(fill).transform).a
          : fraction.current;
      setFraction(Math.min(1, Math.max(0, Number.isFinite(live) ? live : fraction.current)), true);
      if (animate && shake > 0 && !reducedMotionRef.current && rootRef.current) {
        shakeAnim.current = rootRef.current.animate(
          SHAKE.map((k) => ({
            transform: `translateX(${k * shake}px)`,
            easing: 'cubic-bezier(0.77, 0, 0.175, 1)',
          })),
          { duration: 450, composite: 'add' }
        );
      }
    } else {
      setFraction(0, true);
    }

    hasApplied.current = true;
  }, [status, shake]);

  useEffect(() => {
    const write = (ms: number) => {
      clock.current.ms = ms;
      if (timerRef.current) timerRef.current.textContent = fmt(ms);
    };
    if (status !== 'running') {
      if ((status === 'idle' || !clock.current.ms) && timerRef.current) {
        timerRef.current.textContent = '—';
      }
      return undefined;
    }
    const startedAt = performance.now();
    write(0);
    const id = window.setInterval(
      () => {
        if (document.hidden) return;
        write(performance.now() - startedAt);
      },
      reducedMotion ? 200 : 50
    );
    return () => {
      window.clearInterval(id);
      write(performance.now() - startedAt);
    };
  }, [status, reducedMotion]);

  useEffect(() => {
    if (!srRef.current) return;
    const ms = showTimer && clock.current.ms ? Math.round(clock.current.ms) : 0;
    const when =
      status === 'done' && ms ? ` in ${ms} ms` : status === 'error' && ms ? ` after ${ms} ms` : '';
    srRef.current.textContent = `${name} ${argument}, ${WORDS[status] ?? status}${when}`;
  }, [status, name, argument, showTimer]);

  const font = Math.max(11, Math.round(size * 0.38));
  const glyphState = (g: Glyph) =>
    g === glyphRoll.cur ? 'in' : g === glyphRoll.prev ? 'out' : undefined;
  const ToolIcon = typeof icon === 'string' ? (ICONS[icon as CallChipIcon] ?? ICONS.terminal) : null;
  const iconSize = font + 2;

  return (
    <span
      ref={rootRef}
      role="status"
      aria-busy={status === 'running' || undefined}
      data-status={status}
      data-pressed={pressed ? '' : undefined}
      className={`call-chip${className ? ` ${className}` : ''}`}
      style={
        {
          '--cc-size': `${size}px`,
          '--cc-font': `${font}px`,
          '--cc-pad': `${Math.round(size * 0.35)}px`,
          '--cc-gap': `${Math.round(font * 0.55)}px`,
          '--cc-radius': `${radius}px`,
          '--cc-color': color,
          '--cc-surface': surfaceColor,
          '--cc-progress': progressColor,
          '--cc-progress-pct': `${progressOpacity * 100}%`,
          '--cc-done': doneColor,
          '--cc-error': errorColor,
          '--cc-wash-pct': `${washOpacity * 100}%`,
          '--cc-expected': `${expectedMs}ms`,
          ...style,
        } as CSSProperties
      }
    >
      <span ref={fillRef} className="call-chip__fill" aria-hidden="true" />
      <span className="call-chip__slot" aria-hidden="true">
        <span className="call-chip__glyph" data-state={glyphState('tool')}>
          {ToolIcon ? <ToolIcon size={iconSize} strokeWidth={1.85} /> : icon}
        </span>
        <span className="call-chip__glyph" data-state={glyphState('check')}>
          <Check size={iconSize} strokeWidth={2.25} />
        </span>
        <span className="call-chip__glyph" data-state={glyphState('retry')}>
          <RotateCw size={iconSize} strokeWidth={2} />
        </span>
      </span>
      <span className="call-chip__name" aria-hidden="true">
        {name}
      </span>
      <span className="call-chip__arg" aria-hidden="true">
        {argument}
      </span>
      <span hidden={!showTimer} ref={timerRef} className="call-chip__timer" aria-hidden="true">
        —
      </span>
      {status === 'error' && onRetry ? (
        <button
          type="button"
          className="call-chip__retry"
          aria-label={`Retry ${name} ${argument}`}
          onClick={() => onRetry()}
          onPointerDown={(e) => {
            e.currentTarget.setPointerCapture(e.pointerId);
            setPressed(true);
          }}
          onPointerUp={() => setPressed(false)}
          onPointerCancel={() => setPressed(false)}
        />
      ) : null}
      <span ref={srRef} className="call-chip__sr" />
    </span>
  );
};

export default CallChip;
