'use client';

import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import OptionWheel from './OptionWheel';

const useIsomorphicLayoutEffect = typeof window !== 'undefined' ? useLayoutEffect : useEffect;

export interface StaggeredMenuItem {
  label: string;
  ariaLabel: string;
  link: string;
}
export interface StaggeredMenuSocialItem {
  label: string;
  link: string;
}
export interface StaggeredMenuProps {
  position?: 'left' | 'right';
  colors?: string[];
  items?: StaggeredMenuItem[];
  socialItems?: StaggeredMenuSocialItem[];
  displaySocials?: boolean;
  displayItemNumbering?: boolean;
  className?: string;
  logoUrl?: string;
  logoSlot?: React.ReactNode;
  headerRightSlot?: React.ReactNode;
  menuLabel?: string;
  closeLabel?: string;
  navLabel?: string;
  socialsTitle?: string;
  wheelHint?: string;
  jumpLabel?: string;
  menuButtonColor?: string;
  openMenuButtonColor?: string;
  accentColor?: string;
  isFixed: boolean;
  changeMenuColorOnOpen?: boolean;
  closeOnClickAway?: boolean;
  onMenuOpen?: () => void;
  onMenuClose?: () => void;
  onNavigate?: (link: string) => void;
}

export const StaggeredMenu: React.FC<StaggeredMenuProps> = ({
  position = 'right',
  colors = ['#D9411E', '#A82414'],
  items = [],
  socialItems = [],
  displaySocials = true,
  displayItemNumbering = true,
  className,
  logoUrl = '',
  logoSlot,
  headerRightSlot,
  menuLabel = 'Menu',
  closeLabel = 'Close',
  navLabel = '[ NAVIGATION ]',
  socialsTitle = 'Connect',
  wheelHint = 'Scroll, drag, or ↑↓ to spin · Click or Enter to jump',
  jumpLabel = 'Go to',
  menuButtonColor = '#161413',
  openMenuButtonColor = '#161413',
  changeMenuColorOnOpen = true,
  accentColor = '#A82414',
  isFixed = false,
  closeOnClickAway = true,
  onMenuOpen,
  onMenuClose,
  onNavigate
}: StaggeredMenuProps) => {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const openRef = useRef(false);

  const panelRef = useRef<HTMLDivElement | null>(null);
  const preLayersRef = useRef<HTMLDivElement | null>(null);
  const preLayerElsRef = useRef<HTMLElement[]>([]);

  const plusHRef = useRef<HTMLSpanElement | null>(null);
  const plusVRef = useRef<HTMLSpanElement | null>(null);
  const iconRef = useRef<HTMLSpanElement | null>(null);

  const textInnerRef = useRef<HTMLSpanElement | null>(null);
  const textWrapRef = useRef<HTMLSpanElement | null>(null);
  const [textLines, setTextLines] = useState<string[]>([menuLabel, closeLabel]);

  const openTlRef = useRef<gsap.core.Timeline | null>(null);
  const closeTweenRef = useRef<gsap.core.Tween | null>(null);
  const spinTweenRef = useRef<gsap.core.Timeline | null>(null);
  const textCycleAnimRef = useRef<gsap.core.Tween | null>(null);
  const colorTweenRef = useRef<gsap.core.Tween | null>(null);

  const toggleBtnRef = useRef<HTMLButtonElement | null>(null);
  const busyRef = useRef(false);

  const itemEntranceTweenRef = useRef<gsap.core.Tween | null>(null);

  useIsomorphicLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const panel = panelRef.current;
      const preContainer = preLayersRef.current;

      const plusH = plusHRef.current;
      const plusV = plusVRef.current;
      const icon = iconRef.current;
      const textInner = textInnerRef.current;

      if (!panel || !plusH || !plusV || !icon || !textInner) return;

      let preLayers: HTMLElement[] = [];
      if (preContainer) {
        preLayers = Array.from(preContainer.querySelectorAll('.sm-prelayer')) as HTMLElement[];
      }
      preLayerElsRef.current = preLayers;

      const offscreen = position === 'left' ? -100 : 100;
      gsap.set([panel, ...preLayers], { xPercent: offscreen, opacity: 1 });
      if (preContainer) {
        gsap.set(preContainer, { xPercent: 0, opacity: 1 });
      }

      gsap.set(plusH, { transformOrigin: '50% 50%', rotate: 0 });
      gsap.set(plusV, { transformOrigin: '50% 50%', rotate: 90 });
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });

      gsap.set(textInner, { yPercent: 0 });

      if (toggleBtnRef.current) gsap.set(toggleBtnRef.current, { color: menuButtonColor });
    });
    return () => ctx.revert();
  }, [menuButtonColor, position]);

  const buildOpenTimeline = useCallback(() => {
    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return null;

    openTlRef.current?.kill();
    if (closeTweenRef.current) {
      closeTweenRef.current.kill();
      closeTweenRef.current = null;
    }
    itemEntranceTweenRef.current?.kill();

    const wheelStage = panel.querySelector('.sm-wheel-stage') as HTMLElement | null;
    const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
    const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];

    const offscreen = position === 'left' ? -100 : 100;
    const layerStates = layers.map(el => ({ el, start: offscreen }));
    const panelStart = offscreen;

    if (wheelStage) gsap.set(wheelStage, { y: 18, opacity: 0 });
    if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
    if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

    const tl = gsap.timeline({ paused: true });

    layerStates.forEach((ls, i) => {
      tl.fromTo(ls.el, { xPercent: ls.start }, { xPercent: 0, duration: 0.5, ease: 'power4.out' }, i * 0.07);
    });

    const lastTime = layerStates.length ? (layerStates.length - 1) * 0.07 : 0;
    const panelInsertTime = lastTime + (layerStates.length ? 0.08 : 0);
    const panelDuration = 0.65;

    tl.fromTo(
      panel,
      { xPercent: panelStart },
      { xPercent: 0, duration: panelDuration, ease: 'power4.out' },
      panelInsertTime
    );

    if (wheelStage) {
      tl.to(
        wheelStage,
        { y: 0, opacity: 1, duration: 0.6, ease: 'power3.out', clearProps: 'transform' },
        panelInsertTime + panelDuration * 0.18
      );
    }

    if (socialTitle || socialLinks.length) {
      const socialsStart = panelInsertTime + panelDuration * 0.4;

      if (socialTitle) tl.to(socialTitle, { opacity: 1, duration: 0.5, ease: 'power2.out' }, socialsStart);
      if (socialLinks.length) {
        tl.to(
          socialLinks,
          {
            y: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            stagger: { each: 0.08, from: 'start' },
            onComplete: () => {
              gsap.set(socialLinks, { clearProps: 'opacity' });
            }
          },
          socialsStart + 0.04
        );
      }
    }

    openTlRef.current = tl;
    return tl;
  }, [position]);

  const playOpen = useCallback(() => {
    if (busyRef.current) return;
    busyRef.current = true;
    const tl = buildOpenTimeline();
    if (tl) {
      tl.eventCallback('onComplete', () => {
        busyRef.current = false;
      });
      tl.play(0);
    } else {
      busyRef.current = false;
    }
  }, [buildOpenTimeline]);

  const playClose = useCallback(() => {
    openTlRef.current?.kill();
    openTlRef.current = null;
    itemEntranceTweenRef.current?.kill();

    const panel = panelRef.current;
    const layers = preLayerElsRef.current;
    if (!panel) return;

    const all: HTMLElement[] = [...layers, panel];
    closeTweenRef.current?.kill();

    const offscreen = position === 'left' ? -100 : 100;

    closeTweenRef.current = gsap.to(all, {
      xPercent: offscreen,
      duration: 0.32,
      ease: 'power3.in',
      overwrite: 'auto',
      onComplete: () => {
        const wheelStage = panel.querySelector('.sm-wheel-stage') as HTMLElement | null;
        if (wheelStage) gsap.set(wheelStage, { y: 18, opacity: 0 });

        const socialTitle = panel.querySelector('.sm-socials-title') as HTMLElement | null;
        const socialLinks = Array.from(panel.querySelectorAll('.sm-socials-link')) as HTMLElement[];
        if (socialTitle) gsap.set(socialTitle, { opacity: 0 });
        if (socialLinks.length) gsap.set(socialLinks, { y: 25, opacity: 0 });

        busyRef.current = false;
      }
    });
  }, [position]);

  const animateIcon = useCallback((opening: boolean) => {
    const icon = iconRef.current;
    const h = plusHRef.current;
    const v = plusVRef.current;
    if (!icon || !h || !v) return;

    spinTweenRef.current?.kill();

    if (opening) {
      // ensure container never rotates
      gsap.set(icon, { rotate: 0, transformOrigin: '50% 50%' });
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power4.out' } })
        .to(h, { rotate: 45, duration: 0.5 }, 0)
        .to(v, { rotate: -45, duration: 0.5 }, 0);
    } else {
      spinTweenRef.current = gsap
        .timeline({ defaults: { ease: 'power3.inOut' } })
        .to(h, { rotate: 0, duration: 0.35 }, 0)
        .to(v, { rotate: 90, duration: 0.35 }, 0)
        .to(icon, { rotate: 0, duration: 0.001 }, 0);
    }
  }, []);

  const animateColor = useCallback(
    (opening: boolean) => {
      const btn = toggleBtnRef.current;
      if (!btn) return;
      colorTweenRef.current?.kill();
      if (changeMenuColorOnOpen) {
        const targetColor = opening ? openMenuButtonColor : menuButtonColor;
        colorTweenRef.current = gsap.to(btn, { color: targetColor, delay: 0.18, duration: 0.3, ease: 'power2.out' });
      } else {
        gsap.set(btn, { color: menuButtonColor });
      }
    },
    [openMenuButtonColor, menuButtonColor, changeMenuColorOnOpen]
  );

  React.useEffect(() => {
    if (toggleBtnRef.current) {
      if (changeMenuColorOnOpen) {
        const targetColor = openRef.current ? openMenuButtonColor : menuButtonColor;
        gsap.set(toggleBtnRef.current, { color: targetColor });
      } else {
        gsap.set(toggleBtnRef.current, { color: menuButtonColor });
      }
    }
  }, [changeMenuColorOnOpen, menuButtonColor, openMenuButtonColor]);

  const animateText = useCallback(
    (opening: boolean) => {
      const inner = textInnerRef.current;
      if (!inner) return;

      textCycleAnimRef.current?.kill();

      const currentLabel = opening ? menuLabel : closeLabel;
      const targetLabel = opening ? closeLabel : menuLabel;
      const cycles = 2;

      const seq: string[] = [currentLabel];
      let last = currentLabel;
      for (let i = 0; i < cycles; i++) {
        last = last === menuLabel ? closeLabel : menuLabel;
        seq.push(last);
      }
      if (last !== targetLabel) seq.push(targetLabel);
      seq.push(targetLabel);

      setTextLines(seq);
      gsap.set(inner, { yPercent: 0 });

      const lineCount = seq.length;
      const finalShift = ((lineCount - 1) / lineCount) * 100;

      textCycleAnimRef.current = gsap.to(inner, {
        yPercent: -finalShift,
        duration: 0.42 + lineCount * 0.06,
        ease: 'power4.out'
      });
    },
    [menuLabel, closeLabel]
  );

  const toggleMenu = useCallback(() => {
    const target = !openRef.current;
    openRef.current = target;
    setOpen(target);

    if (target) {
      onMenuOpen?.();
      playOpen();
    } else {
      onMenuClose?.();
      playClose();
    }

    animateIcon(target);
    animateColor(target);
    animateText(target);
  }, [playOpen, playClose, animateIcon, animateColor, animateText, onMenuOpen, onMenuClose]);

  const closeMenu = useCallback(() => {
    if (openRef.current) {
      openRef.current = false;
      setOpen(false);
      onMenuClose?.();
      playClose();
      animateIcon(false);
      animateColor(false);
      animateText(false);
    }
  }, [playClose, animateIcon, animateColor, animateText, onMenuClose]);

  const handleActivateItem = useCallback(
    (item?: StaggeredMenuItem) => {
      if (!item) return;
      closeMenu();
      if (onNavigate) {
        onNavigate(item.link);
      } else if (typeof window !== 'undefined') {
        window.location.assign(item.link);
      }
    },
    [closeMenu, onNavigate]
  );

  const safeActiveIndex = items.length ? Math.min(activeIndex, items.length - 1) : 0;
  const activeItem = items[safeActiveIndex];

  React.useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        closeOnClickAway &&
        panelRef.current &&
        !panelRef.current.contains(event.target as Node) &&
        toggleBtnRef.current &&
        !toggleBtnRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [closeOnClickAway, open, closeMenu]);

  return (
    <div
      className={`sm-scope z-50 pointer-events-none ${isFixed ? 'fixed top-0 left-0 w-full h-screen overflow-hidden' : 'w-full h-full'}`}
    >
      <div
        className={
          (className ? className + ' ' : '') + 'staggered-menu-wrapper pointer-events-none relative w-full h-full z-40'
        }
        style={accentColor ? ({ ['--sm-accent' as string]: accentColor } as React.CSSProperties) : undefined}
        data-position={position}
        data-open={open || undefined}
      >
        {open && (
          <div
            className="fixed inset-0 z-[4] bg-[#161413]/35 backdrop-blur-[2px] pointer-events-auto transition-opacity duration-300"
            onClick={closeMenu}
            aria-hidden="true"
          />
        )}

        <div
          ref={preLayersRef}
          className="sm-prelayers absolute top-0 right-0 bottom-0 pointer-events-none z-[5]"
          aria-hidden="true"
        >
          {(() => {
            const raw = colors && colors.length ? colors.slice(0, 4) : ['#D9411E', '#A82414'];
            const arr = [...raw];
            if (arr.length >= 3) {
              const mid = Math.floor(arr.length / 2);
              arr.splice(mid, 1);
            }
            return arr.map((c, i) => (
              <div
                key={i}
                className="sm-prelayer absolute top-0 right-0 h-full w-full translate-x-0"
                style={{ background: c }}
              />
            ));
          })()}
        </div>

        <header
          className="staggered-menu-header fixed top-0 left-0 w-full h-[72px] flex items-center justify-between px-5 sm:px-8 lg:px-20 bg-[#FAF8F5]/90 backdrop-blur-[10px] border-b border-[#E6E0D8] pointer-events-auto z-20"
          aria-label="Main navigation header"
        >
          <div className="sm-logo flex items-center select-none pointer-events-auto" aria-label="Logo">
            {logoSlot ? (
              logoSlot
            ) : logoUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={logoUrl}
                alt="Logo"
                className="sm-logo-img block h-8 w-auto object-contain"
                draggable={false}
                width={110}
                height={24}
              />
            ) : null}
          </div>

          <div className="flex items-center gap-2 sm:gap-3 pointer-events-auto">
            {headerRightSlot}
            <button
              ref={toggleBtnRef}
              className="sm-toggle relative inline-flex items-center gap-2 bg-[#161413] hover:bg-[#292524] border-0 rounded-full px-4 py-2.5 text-[13px] font-semibold cursor-pointer leading-none overflow-visible pointer-events-auto transition-colors"
              style={{ color: '#FFFFFF' }}
              aria-label={open ? `${closeLabel} menu` : `Open ${menuLabel.toLowerCase()}`}
              aria-expanded={open}
              aria-controls="staggered-menu-panel"
              onClick={toggleMenu}
              type="button"
            >
              <span
                ref={textWrapRef}
                className="sm-toggle-textWrap relative inline-block h-[1em] overflow-hidden whitespace-nowrap"
                aria-hidden="true"
                style={{ marginRight: '0.1em' }}
              >
                <span ref={textInnerRef} className="sm-toggle-textInner flex flex-col leading-none text-white">
                  {textLines.map((l, i) => (
                    <span className="sm-toggle-line block h-[1em] leading-none text-white" key={i}>
                      {l}
                    </span>
                  ))}
                </span>
              </span>

              <span
                ref={iconRef}
                className="sm-icon relative w-[12px] h-[12px] shrink-0 inline-flex items-center justify-center text-white [will-change:transform]"
                aria-hidden="true"
              >
                <span
                  ref={plusHRef}
                  className="sm-icon-line absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
                <span
                  ref={plusVRef}
                  className="sm-icon-line sm-icon-line-v absolute left-1/2 top-1/2 w-full h-[2px] bg-current rounded-[2px] -translate-x-1/2 -translate-y-1/2 [will-change:transform]"
                />
              </span>
            </button>
          </div>
        </header>

        <aside
          id="staggered-menu-panel"
          ref={panelRef}
          className="staggered-menu-panel absolute top-0 right-0 h-full bg-white flex flex-col pt-24 pb-10 px-8 sm:px-12 overflow-y-auto z-10 pointer-events-auto shadow-2xl"
          aria-hidden={!open}
        >
          <div className="sm-panel-inner flex-1 flex flex-col gap-5">
            <div className="flex items-center justify-between gap-4 border-b border-[#E6E0D8] pb-3">
              <p className="font-mono text-[11px] font-medium tracking-[0.08em] text-[#78716C] uppercase">
                {navLabel}
              </p>
              {items.length > 0 && (
                <span className="font-mono text-[11px] font-semibold text-[#A82414]">
                  {String(safeActiveIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                </span>
              )}
            </div>

            {items.length > 0 && (
              <div className="sm-wheel-stage flex flex-1 flex-col justify-between gap-4">
                <div className="relative flex flex-1 min-h-[300px] sm:min-h-[340px] items-center">
                  {/* Focal guide bar aligned with the centered curved option */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-1/2 z-0 flex -translate-y-1/2 items-center gap-2"
                  >
                    <span className="h-2 w-2 rotate-45 bg-[#A82414] shrink-0" />
                    <span className="h-px flex-1 bg-gradient-to-r from-[#A82414]/45 via-[#A82414]/15 to-transparent" />
                  </div>

                  {open && (
                    <OptionWheel
                      items={items.map(it => it.label)}
                      defaultSelected={safeActiveIndex}
                      onChange={idx => setActiveIndex(idx)}
                      onActivate={idx => handleActivateItem(items[idx])}
                      textColor="#A8A29E"
                      activeColor="#161413"
                      side="left"
                      fontSize={2.15}
                      spacing={1.65}
                      curve={1.15}
                      tilt={9}
                      blur={1.25}
                      fade={0.28}
                      minOpacity={0.14}
                      smoothing={160}
                      inset={28}
                      loop={true}
                      draggable={true}
                      showNumbers={displayItemNumbering}
                      ariaLabel={navLabel}
                      className="relative z-10 h-[300px] sm:h-[340px] w-full"
                    />
                  )}
                </div>

                <div className="flex flex-col gap-2.5">
                  {activeItem && (
                    <button
                      type="button"
                      onClick={() => handleActivateItem(activeItem)}
                      className="inline-flex w-fit cursor-pointer items-center gap-2 rounded-full bg-[#A82414] px-5 py-2.5 text-[13px] font-semibold text-white transition-colors hover:bg-[#8F1D10] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A82414]"
                    >
                      <span>
                        {jumpLabel} {activeItem.label}
                      </span>
                      <span aria-hidden="true">&rarr;</span>
                    </button>
                  )}
                  <p className="font-mono text-[10.5px] leading-relaxed text-[#78716C]">
                    {wheelHint}
                  </p>
                </div>
              </div>
            )}

            {displaySocials && socialItems && socialItems.length > 0 && (
              <div className="sm-socials mt-auto pt-6 border-t border-[#E6E0D8] flex flex-col gap-3" aria-label="Social links">
                <h3 className="sm-socials-title m-0 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-[#A82414]">
                  {socialsTitle}
                </h3>
                <ul
                  className="sm-socials-list list-none m-0 p-0 flex flex-row items-center gap-5 flex-wrap"
                  role="list"
                >
                  {socialItems.map((s, i) => (
                    <li key={s.label + i} className="sm-socials-item">
                      <a
                        href={s.link}
                        target={s.link.startsWith('http') ? '_blank' : undefined}
                        rel={s.link.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className="sm-socials-link font-mono text-[13px] font-medium text-[#161413] no-underline py-[2px] transition-colors duration-200 hover:text-[#A82414]"
                        onClick={() => {
                          if (!s.link.startsWith('http')) closeMenu();
                        }}
                      >
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </aside>
      </div>

      <style>{`
.sm-scope .staggered-menu-panel { width: clamp(290px, 40vw, 520px); }
.sm-scope .sm-prelayers { width: clamp(290px, 40vw, 520px); }
@media (max-width: 768px) {
  .sm-scope .staggered-menu-panel { width: 100%; }
  .sm-scope .sm-prelayers { width: 100%; }
}
      `}</style>
    </div>
  );
};

export default StaggeredMenu;
