"use client";

import Image from "next/image";
import { useRef, type PointerEvent } from "react";
import AnimatedContent from "@/components/reactbits/AnimatedContent";
import type { Dictionary } from "@/data/i18n";

interface AtmosphericCtaBannerProps {
  copy: Dictionary["bannerCta"];
}

export function AtmosphericCtaBanner({ copy }: AtmosphericCtaBannerProps) {
  const bannerRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const el = bannerRef.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const px = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    const py = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    el.style.setProperty("--px", `${px.toFixed(3)}px`);
    el.style.setProperty("--py", `${py.toFixed(3)}px`);
  };

  const handlePointerLeave = () => {
    const el = bannerRef.current;
    if (!el) return;
    el.style.setProperty("--px", "0px");
    el.style.setProperty("--py", "0px");
  };

  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8">
        <AnimatedContent
          distance={30}
          duration={0.75}
          scale={0.98}
          threshold={0.12}
        >
          <div
            ref={bannerRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
            className="relative isolate flex min-h-[410px] w-full flex-col items-center justify-center overflow-hidden rounded-[24px] border border-[var(--border-hairline)] bg-gradient-to-b from-[#459EE2] via-[#6EB7EE] to-[#A4D3F6] px-6 py-16 shadow-[0_24px_64px_-28px_rgba(22,20,19,0.22)] sm:min-h-[480px] sm:rounded-[28px] sm:py-20 lg:min-h-[530px]"
          >
            <Image
              src="/images/cta-sky-clouds.jpg"
              alt=""
              fill
              sizes="(max-width: 1200px) 100vw, 1200px"
              quality={78}
              className="pointer-events-none select-none object-cover object-center"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(25,95,165,0.24)_0%,rgba(25,95,165,0.06)_58%,transparent_100%)]"
            />

            {/* Floating Retro Brushed-Silver Compact Camera (Upper Left) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-4 left-3 z-20 w-[104px] transition-transform duration-300 ease-out sm:top-8 sm:left-[6%] sm:w-[164px] lg:left-[12%] lg:w-[200px]"
              style={{
                transform:
                  "translate3d(calc(var(--px, 0px) * -10), calc(var(--py, 0px) * -10), 0)",
              }}
            >
              <div className="cta-float-camera drop-shadow-[0_22px_28px_rgba(18,52,92,0.32)]">
                <svg
                  viewBox="0 0 240 165"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full"
                >
                  <defs>
                    <linearGradient
                      id="camBodyGrad"
                      x1="0"
                      y1="0"
                      x2="240"
                      y2="165"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#F3F5F8" />
                      <stop offset="28%" stopColor="#D6DCE3" />
                      <stop offset="68%" stopColor="#B8C1CB" />
                      <stop offset="100%" stopColor="#8994A1" />
                    </linearGradient>
                    <linearGradient
                      id="camTopBevel"
                      x1="0"
                      y1="22"
                      x2="240"
                      y2="46"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
                      <stop offset="100%" stopColor="#C4CCD6" stopOpacity="0.4" />
                    </linearGradient>
                    <linearGradient
                      id="camGripGrad"
                      x1="0"
                      y1="28"
                      x2="42"
                      y2="152"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#A9B3BE" />
                      <stop offset="100%" stopColor="#6D7784" />
                    </linearGradient>
                    <linearGradient
                      id="lensOuterRing"
                      x1="96"
                      y1="44"
                      x2="196"
                      y2="144"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="35%" stopColor="#AEB7C2" />
                      <stop offset="70%" stopColor="#E6EBF0" />
                      <stop offset="100%" stopColor="#5D6672" />
                    </linearGradient>
                    <radialGradient
                      id="lensGlassGrad"
                      cx="42%"
                      cy="38%"
                      r="60%"
                    >
                      <stop offset="0%" stopColor="#35557B" />
                      <stop offset="35%" stopColor="#122132" />
                      <stop offset="78%" stopColor="#080D14" />
                      <stop offset="100%" stopColor="#182230" />
                    </radialGradient>
                    <linearGradient
                      id="flashGrad"
                      x1="158"
                      y1="42"
                      x2="206"
                      y2="62"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#E8F1FA" />
                      <stop offset="50%" stopColor="#B8C8D9" />
                      <stop offset="100%" stopColor="#7C8FA3" />
                    </linearGradient>
                  </defs>

                  {/* Top shutter button & mode dial */}
                  <rect
                    x="44"
                    y="15"
                    width="34"
                    height="14"
                    rx="5"
                    fill="#D4DBE3"
                    stroke="#8E99A6"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="51"
                    y="12"
                    width="20"
                    height="6"
                    rx="3"
                    fill="#F4F6F9"
                  />
                  <rect
                    x="92"
                    y="18"
                    width="28"
                    height="10"
                    rx="3"
                    fill="#8C97A4"
                  />

                  {/* Main camera body */}
                  <rect
                    x="14"
                    y="24"
                    width="212"
                    height="128"
                    rx="22"
                    fill="url(#camBodyGrad)"
                    stroke="#7D8794"
                    strokeWidth="1.5"
                  />
                  {/* Top specular bevel */}
                  <rect
                    x="20"
                    y="28"
                    width="200"
                    height="18"
                    rx="10"
                    fill="url(#camTopBevel)"
                  />
                  {/* Left sculpted grip strip */}
                  <path
                    d="M36 28H48V148H36C24.9543 148 16 139.046 16 128V48C16 36.9543 24.9543 28 36 28Z"
                    fill="url(#camGripGrad)"
                    opacity="0.35"
                  />
                  <line
                    x1="54"
                    y1="30"
                    x2="54"
                    y2="146"
                    stroke="#8C97A4"
                    strokeWidth="1.2"
                    opacity="0.45"
                  />
                  {/* Grip micro ridges */}
                  <rect x="28" y="64" width="14" height="3.5" rx="1.75" fill="#7D8794" opacity="0.55" />
                  <rect x="28" y="76" width="14" height="3.5" rx="1.75" fill="#7D8794" opacity="0.55" />
                  <rect x="28" y="88" width="14" height="3.5" rx="1.75" fill="#7D8794" opacity="0.55" />
                  <rect x="28" y="100" width="14" height="3.5" rx="1.75" fill="#7D8794" opacity="0.55" />

                  {/* Flash window */}
                  <rect
                    x="156"
                    y="40"
                    width="48"
                    height="20"
                    rx="5"
                    fill="url(#flashGrad)"
                    stroke="#6E7B89"
                    strokeWidth="1.5"
                  />
                  <line x1="168" y1="42" x2="168" y2="58" stroke="white" strokeWidth="1" opacity="0.45" />
                  <line x1="180" y1="42" x2="180" y2="58" stroke="white" strokeWidth="1" opacity="0.45" />
                  <line x1="192" y1="42" x2="192" y2="58" stroke="white" strokeWidth="1" opacity="0.45" />

                  {/* Optical viewfinder */}
                  <rect
                    x="120"
                    y="42"
                    width="24"
                    height="16"
                    rx="4"
                    fill="#1D2631"
                    stroke="#7E8996"
                    strokeWidth="1.5"
                  />
                  <rect
                    x="124"
                    y="45"
                    width="16"
                    height="10"
                    rx="2"
                    fill="#344B63"
                  />
                  <circle cx="129" cy="48" r="2" fill="#9FD3FF" opacity="0.7" />

                  {/* Self-timer LED */}
                  <circle cx="84" cy="54" r="4" fill="#A82414" />
                  <circle cx="83" cy="53" r="1.4" fill="#FF9A8B" opacity="0.85" />

                  {/* Multi-ring protruding chrome lens barrel */}
                  <circle cx="144" cy="100" r="44" fill="#5D6672" opacity="0.4" />
                  <circle
                    cx="141"
                    cy="97"
                    r="44"
                    fill="url(#lensOuterRing)"
                    stroke="#697380"
                    strokeWidth="1.5"
                  />
                  <circle
                    cx="141"
                    cy="97"
                    r="35"
                    fill="#252C35"
                    stroke="#AEB8C4"
                    strokeWidth="2.5"
                  />
                  <circle
                    cx="141"
                    cy="97"
                    r="28"
                    fill="#161C24"
                    stroke="#5B6572"
                    strokeWidth="1.5"
                  />
                  <circle cx="141" cy="97" r="22" fill="url(#lensGlassGrad)" />

                  {/* Lens optical reflections */}
                  <ellipse
                    cx="133"
                    cy="88"
                    rx="8"
                    ry="4.5"
                    transform="rotate(-32 133 88)"
                    fill="#7CC8FF"
                    opacity="0.42"
                  />
                  <circle cx="149" cy="106" r="3" fill="#B5E0FF" opacity="0.35" />
                  <circle cx="141" cy="97" r="6" fill="#05080D" opacity="0.8" />
                </svg>
              </div>
            </div>

            {/* Floating Glossy Crimson Retro Pager (Lower Right) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-3 bottom-5 z-20 w-[112px] transition-transform duration-300 ease-out sm:right-[6%] sm:bottom-10 sm:w-[174px] lg:right-[11%] lg:w-[214px]"
              style={{
                transform:
                  "translate3d(calc(var(--px, 0px) * 12), calc(var(--py, 0px) * 12), 0)",
              }}
            >
              <div className="cta-float-pager drop-shadow-[0_24px_30px_rgba(32,20,18,0.35)]">
                <svg
                  viewBox="0 0 260 176"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-auto w-full"
                >
                  <defs>
                    <linearGradient
                      id="pagerShellGrad"
                      x1="18"
                      y1="14"
                      x2="242"
                      y2="162"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#EC402B" />
                      <stop offset="32%" stopColor="#D12A19" />
                      <stop offset="72%" stopColor="#A82414" />
                      <stop offset="100%" stopColor="#6B1008" />
                    </linearGradient>
                    <linearGradient
                      id="pagerSheen"
                      x1="34"
                      y1="20"
                      x2="220"
                      y2="60"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.52" />
                      <stop offset="55%" stopColor="#FFD2C9" stopOpacity="0.16" />
                      <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="pagerLcdGrad"
                      x1="44"
                      y1="44"
                      x2="210"
                      y2="104"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#9DAA8B" />
                      <stop offset="100%" stopColor="#707E5F" />
                    </linearGradient>
                  </defs>

                  {/* 3D molded depth base */}
                  <rect
                    x="18"
                    y="22"
                    width="226"
                    height="140"
                    rx="32"
                    fill="#5B0C06"
                  />
                  {/* Side clip / power lug */}
                  <rect
                    x="234"
                    y="56"
                    width="14"
                    height="56"
                    rx="7"
                    fill="#341916"
                  />
                  {/* Top glossy shell */}
                  <rect
                    x="14"
                    y="14"
                    width="226"
                    height="138"
                    rx="32"
                    fill="url(#pagerShellGrad)"
                    stroke="#7D140B"
                    strokeWidth="2"
                  />
                  {/* Specular top edge highlight */}
                  <rect
                    x="26"
                    y="20"
                    width="202"
                    height="24"
                    rx="12"
                    fill="url(#pagerSheen)"
                  />

                  {/* Dark recessed screen bezel */}
                  <rect
                    x="34"
                    y="38"
                    width="186"
                    height="72"
                    rx="14"
                    fill="#1B1918"
                    stroke="#7D140B"
                    strokeWidth="2"
                  />
                  {/* Classic backlit olive-sage LCD */}
                  <rect
                    x="44"
                    y="47"
                    width="166"
                    height="54"
                    rx="8"
                    fill="url(#pagerLcdGrad)"
                    stroke="#363B2F"
                    strokeWidth="1.5"
                  />
                  {/* Faint LCD inner shadow line */}
                  <line
                    x1="48"
                    y1="51"
                    x2="206"
                    y2="51"
                    stroke="#48523D"
                    strokeWidth="1"
                    opacity="0.35"
                  />

                  {/* Monospace pager message */}
                  <text
                    x="56"
                    y="71"
                    fill="#1D2418"
                    fontSize="14.5"
                    fontWeight="700"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    letterSpacing="0.8"
                  >
                    {copy.pagerLine1}
                  </text>
                  <text
                    x="56"
                    y="91"
                    fill="#2A3323"
                    fontSize="12.5"
                    fontWeight="600"
                    fontFamily="ui-monospace, SFMono-Regular, Menlo, monospace"
                    letterSpacing="0.6"
                  >
                    {copy.pagerLine2}
                  </text>

                  {/* Three tactile dark rubber buttons */}
                  <rect x="44" y="121" width="38" height="17" rx="8.5" fill="#1F1C1B" />
                  <circle cx="63" cy="129.5" r="3" fill="#A82414" />

                  <rect x="108" y="121" width="44" height="17" rx="8.5" fill="#1F1C1B" />
                  <path d="M133 125.5L125 129.5L133 133.5V125.5Z" fill="#78716C" />

                  <rect x="166" y="121" width="44" height="17" rx="8.5" fill="#1F1C1B" />
                  <path d="M185 125.5L193 129.5L185 133.5V125.5Z" fill="#78716C" />
                </svg>
              </div>
            </div>

            {/* Centerpiece Stacked Headline */}
            <h2 className="relative z-10 text-center font-sans text-[clamp(2.65rem,7.2vw,5.5rem)] font-extrabold leading-[0.92] tracking-[-0.045em] text-white drop-shadow-[0_6px_26px_rgba(22,78,136,0.28)]">
              {copy.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </h2>

            {/* Warm-Yellow Tactile CTA Button */}
            <a
              href="#contact"
              className="group relative z-10 mt-8 inline-flex items-center gap-3 rounded-[10px] bg-[#FFD84D] px-5 py-3 text-[15px] font-bold tracking-[-0.015em] text-[#161413] shadow-[0_14px_30px_-8px_rgba(22,20,19,0.32)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#FFCE26] active:translate-y-0 sm:mt-10 sm:text-base"
            >
              <span
                aria-hidden="true"
                className="h-4 w-4 rounded-[4px] bg-[#161413] transition-transform duration-200 group-hover:rotate-90"
              />
              <span>{copy.button}</span>
            </a>
          </div>
        </AnimatedContent>
      </div>
    </section>
  );
}
