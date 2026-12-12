'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowDownRight } from 'lucide-react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
} from 'motion/react';
import { BOUTIQUE_IMAGES } from '@/lib/boutique-data';

const MARQUEE_ITEMS = [
  'Kanjivaram Mulberry',
  'Pure 2G Gold Zari',
  'Three-Shuttle Korvai',
  'Handwoven Temple Borders',
  'Varanasi Kadwa Brocade',
  'Heirloom Bridal Looms',
];

function SilkCurtainPanel({ side }: { side: 'left' | 'right' }) {
  const isLeft = side === 'left';
  const uid = isLeft ? 'curtainL' : 'curtainR';

  return (
    <div
      className={`relative w-full h-full overflow-hidden bg-[#111111] ${
        isLeft
          ? 'border-r-[3px] border-[#E7C268]'
          : 'border-l-[3px] border-[#E7C268]'
      }`}
    >
      {/* Rich Pleated Obsidian Black Silk Satin Folds (SVG high-craft lighting) */}
      <svg
        viewBox="0 0 600 900"
        preserveAspectRatio="none"
        className="absolute inset-0 w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-folds`} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#070706" />
            <stop offset="10%" stopColor="#1B1813" />
            <stop offset="18%" stopColor="#2A241C" />
            <stop offset="25%" stopColor="#0E0D0B" />
            <stop offset="36%" stopColor="#201C16" />
            <stop offset="44%" stopColor="#2F281F" />
            <stop offset="53%" stopColor="#0A0908" />
            <stop offset="65%" stopColor="#1D1A14" />
            <stop offset="73%" stopColor="#2B251C" />
            <stop offset="82%" stopColor="#0D0C0A" />
            <stop offset="92%" stopColor="#221E17" />
            <stop offset="100%" stopColor="#080807" />
          </linearGradient>

          <radialGradient id={`${uid}-glow`} cx="50%" cy="32%" r="65%">
            <stop offset="0%" stopColor="#E8CC8A" stopOpacity="0.22" />
            <stop offset="55%" stopColor="#C9A34E" stopOpacity="0.06" />
            <stop offset="100%" stopColor="#050504" stopOpacity="0.72" />
          </radialGradient>

          <linearGradient id={`${uid}-zari`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FCE7A2" />
            <stop offset="35%" stopColor="#D7A742" />
            <stop offset="70%" stopColor="#9C6F1E" />
            <stop offset="100%" stopColor="#F5D782" />
          </linearGradient>

          {/* Woven Zari Paisley / Diamond Lattice Pattern */}
          <pattern
            id={`${uid}-brocade`}
            width="44"
            height="44"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M22 4 L38 22 L22 40 L6 22 Z"
              fill="none"
              stroke="#F3D27A"
              strokeOpacity="0.3"
              strokeWidth="1.2"
            />
            <circle cx="22" cy="22" r="3.5" fill="#F3D27A" fillOpacity="0.28" />
            <circle cx="4" cy="4" r="1.5" fill="#F3D27A" fillOpacity="0.22" />
            <circle cx="40" cy="40" r="1.5" fill="#F3D27A" fillOpacity="0.22" />
          </pattern>
        </defs>

        {/* Draped Silk Base */}
        <rect width="600" height="900" fill={`url(#${uid}-folds)`} />
        {/* Woven Zari Brocade Texture */}
        <rect width="600" height="900" fill={`url(#${uid}-brocade)`} />
        {/* Warm Chandelier Spotlight Falloff */}
        <rect width="600" height="900" fill={`url(#${uid}-glow)`} />

        {/* Grand Temple Zari Scalloped Valance Border Along Top */}
        <path
          d={
            isLeft
              ? 'M0 0 H600 V155 Q480 185 360 155 Q240 125 120 165 Q50 185 0 150 Z'
              : 'M0 0 H600 V150 Q550 185 480 165 Q360 125 240 155 Q120 185 0 155 Z'
          }
          fill="#14110D"
          fillOpacity="0.94"
        />
        <path
          d={
            isLeft
              ? 'M0 132 Q50 167 120 147 Q240 107 360 137 Q480 167 600 137 L600 158 Q480 188 360 158 Q240 128 120 168 Q50 188 0 153 Z'
              : 'M0 137 Q120 167 240 137 Q360 107 480 147 Q550 167 600 132 L600 153 Q550 188 480 168 Q360 128 240 158 Q120 188 0 158 Z'
          }
          fill={`url(#${uid}-zari)`}
        />

        {/* Temple Gopuram Zari Edge along Center Split */}
        <rect
          x={isLeft ? 568 : 0}
          y="0"
          width="32"
          height="900"
          fill={`url(#${uid}-zari)`}
          fillOpacity="0.88"
        />
        <rect
          x={isLeft ? 556 : 36}
          y="0"
          width="6"
          height="900"
          fill="#F5D782"
          fillOpacity="0.65"
        />

        {/* Subtle Woven Paisley Medallions along Lower Drape */}
        <g
          stroke={`url(#${uid}-zari)`}
          strokeWidth="1.6"
          fill="none"
          opacity="0.45"
        >
          {[140, 300, 460].map((cx) => (
            <g key={cx} transform={`translate(${cx}, 690)`}>
              <path d="M0 -42 C26 -24, 30 14, 0 42 C-30 14, -26 -24, 0 -42 Z" />
              <path d="M0 -24 C14 -12, 16 8, 0 24 C-16 8, -14 -12, 0 -24 Z" />
              <circle cx="0" cy="0" r="5" fill="#F5D782" />
            </g>
          ))}
        </g>
      </svg>
    </div>
  );
}

export default function HeroBoutique() {
  const sectionRef = useRef<HTMLElement>(null);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [curtainDone, setCurtainDone] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const bgScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.15]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '26%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const openTimer = window.setTimeout(
      () => setCurtainOpen(true),
      prefersReduced ? 0 : 420
    );
    const doneTimer = window.setTimeout(
      () => setCurtainDone(true),
      prefersReduced ? 0 : 1950
    );
    return () => {
      window.clearTimeout(openTimer);
      window.clearTimeout(doneTimer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="top"
      className="relative w-full min-h-[94vh] lg:min-h-[98vh] flex flex-col justify-end overflow-hidden bg-[#0C0B09]"
    >
      {/* Heavy Kanjivaram Silk Curtain Reveal (Exact 00:00 Drama) */}
      <AnimatePresence>
        {!curtainDone && (
          <div
            onClick={() => {
              setCurtainOpen(true);
              setCurtainDone(true);
            }}
            role="presentation"
            className="fixed inset-0 z-50 pointer-events-auto flex overflow-hidden cursor-pointer"
          >
            {/* Left Billowing Silk Drape */}
            <motion.div
              initial={{ x: '0%', skewX: 0, scaleX: 1 }}
              animate={
                curtainOpen
                  ? { x: '-106%', skewX: 5, scaleX: 0.88 }
                  : { x: '0%', skewX: 0, scaleX: 1 }
              }
              transition={{ duration: 1.42, ease: [0.76, 0, 0.22, 1] }}
              style={{ transformOrigin: 'top left' }}
              className="w-1/2 h-full shadow-[20px_0_60px_rgba(0,0,0,0.65)]"
            >
              <SilkCurtainPanel side="left" />
            </motion.div>

            {/* Right Billowing Silk Drape */}
            <motion.div
              initial={{ x: '0%', skewX: 0, scaleX: 1 }}
              animate={
                curtainOpen
                  ? { x: '106%', skewX: -5, scaleX: 0.88 }
                  : { x: '0%', skewX: 0, scaleX: 1 }
              }
              transition={{ duration: 1.42, ease: [0.76, 0, 0.22, 1] }}
              style={{ transformOrigin: 'top right' }}
              className="w-1/2 h-full shadow-[-20px_0_60px_rgba(0,0,0,0.65)]"
            >
              <SilkCurtainPanel side="right" />
            </motion.div>

            {/* Center Gold Zari Crest */}
            <motion.div
              initial={{ opacity: 1, scale: 1 }}
              animate={{
                opacity: curtainOpen ? 0 : 1,
                scale: curtainOpen ? 1.08 : 1,
              }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
            >
              <div className="px-10 py-7 border border-[#F2D27C]/70 bg-[#111111]/90 backdrop-blur-md text-center shadow-[0_20px_70px_rgba(0,0,0,0.6)] flex flex-col items-center">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 mb-3">
                  <Image
                    src="/hero-logo.png"
                    alt="Soulfit Fashions Logo"
                    fill
                    sizes="96px"
                    className="object-contain drop-shadow-[0_0_24px_rgba(242,210,124,0.55)]"
                  />
                </div>
                <p className="font-serif text-4xl sm:text-6xl tracking-[0.24em] text-[#FCE7A8]">
                  SOULFIT
                </p>
                <p className="mt-1.5 text-xs tracking-[0.32em] text-[#E6C167] uppercase">
                  Fashions · Heritage Silk Boutique
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Scroll-Driven Parallax Heritage Boutique Interior */}
      <motion.div
        style={{ scale: bgScale, y: bgY }}
        className="absolute inset-0 will-change-transform"
      >
        <Image
          src={BOUTIQUE_IMAGES.hero}
          alt="Soulfit Fashions heritage silk saree boutique interior with teakwood shelves stacked with handwoven Kanjivaram sarees"
          fill
          priority
          sizes="100vw"
          referrerPolicy="no-referrer"
          className="object-cover object-center"
        />
        {/* Warm Chandelier Golden Vignette & Measured Contrast Scrim */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 68% 28%, rgba(232,204,138,0.18) 0%, rgba(12,11,9,0.34) 55%, rgba(8,7,6,0.90) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0908]/92 via-[#0A0908]/32 to-[#0A0908]/48" />
      </motion.div>

      {/* Hero Editorial Copy with Staggered Entrance & Scroll Parallax */}
      <motion.div
        style={{ y: textY, opacity: textOpacity }}
        className="relative z-10 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 sm:pb-16 will-change-transform"
      >
        <div className="max-w-2xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm font-medium tracking-[0.18em] text-[#F4D88C] mb-3"
          >
            Kanchipuram · Varanasi · Arni Handlooms
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.68, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-5xl sm:text-6xl lg:text-[78px] font-medium text-white leading-[1.02] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Woven for the Divine.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.82, ease: [0.16, 1, 0.3, 1] }}
            className="mt-5 text-base sm:text-lg text-white/85 leading-relaxed max-w-xl"
          >
            Pure three-ply mulberry silks, hand-interlocked korvai borders, and
            pure gold zari drapes curated from fourth-generation master weavers.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.94, ease: [0.16, 1, 0.3, 1] }}
            className="mt-8 flex flex-wrap items-center gap-6"
          >
            <a
              href="#try-the-look"
              className="inline-flex items-center gap-2.5 px-6 py-3 text-sm font-medium text-[#111111] bg-[#F5E4B8] hover:bg-[#FCEEC8] rounded-full transition-transform duration-200 hover:-translate-y-0.5 shadow-lg whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C169]"
            >
              <span>Explore the Collection</span>
              <ArrowDownRight
                className="w-4 h-4 text-[#111111]"
                aria-hidden="true"
              />
            </a>
            <a
              href="#the-loom"
              className="text-sm font-medium text-white/90 hover:text-[#F4D88C] underline underline-offset-4 decoration-white/40 hover:decoration-[#F4D88C] transition-colors whitespace-nowrap shrink-0"
            >
              Compose a Custom Weave
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Heritage Loom Ticker Ribbon */}
      <div className="relative z-10 w-full bg-[#111111]/95 border-t border-[#E8CC8A]/40 py-3.5 overflow-hidden">
        <div className="animate-marquee">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (label, idx) => (
              <div
                key={`${label}-${idx}`}
                className="flex items-center gap-6 pr-6 text-xs sm:text-sm tracking-[0.2em] text-[#F7E0A3] whitespace-nowrap"
              >
                <span>{label}</span>
                <span aria-hidden="true" className="text-[#E4BE67]/60">
                  ·
                </span>
              </div>
            )
          )}
        </div>
      </div>
    </section>
  );
}
