'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  ShoppingBag,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BRIDAL_ARCHES,
  DRAPE_SPOTLIGHTS,
  FORMAT_INR,
  MOTION_REELS,
  type CartItem,
} from '@/lib/boutique-data';

interface DrapeAndMotionSectionProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export default function DrapeAndMotionSection({
  onAddToCart,
}: DrapeAndMotionSectionProps) {
  const [activeDrapeIdx, setActiveDrapeIdx] = useState(0);
  const [drapePlaying, setDrapePlaying] = useState(true);
  const [activeReelIdx, setActiveReelIdx] = useState<number | null>(null);
  const [activeBridalIdx, setActiveBridalIdx] = useState(2);
  const [addedKey, setAddedKey] = useState<string | null>(null);

  const activeDrape = DRAPE_SPOTLIGHTS[activeDrapeIdx];
  const activeBridal = BRIDAL_ARCHES[activeBridalIdx];

  // Auto-advance Feel the Drape cinema stage gently when playing
  useEffect(() => {
    if (!drapePlaying) return;
    const timer = window.setInterval(() => {
      setActiveDrapeIdx((prev) => (prev + 1) % DRAPE_SPOTLIGHTS.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [drapePlaying]);

  // Keyboard navigation inside the Dark 3D Coverflow Modal
  useEffect(() => {
    if (activeReelIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveReelIdx(null);
      if (e.key === 'ArrowRight') {
        setActiveReelIdx((curr) =>
          curr === null ? 0 : (curr + 1) % MOTION_REELS.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveReelIdx((curr) =>
          curr === null
            ? 0
            : (curr - 1 + MOTION_REELS.length) % MOTION_REELS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReelIdx]);

  const triggerAdded = (key: string) => {
    setAddedKey(key);
    window.setTimeout(() => {
      setAddedKey((curr) => (curr === key ? null : curr));
    }, 1400);
  };

  const stepReel = (delta: number) => {
    setActiveReelIdx((curr) => {
      if (curr === null) return 0;
      return (curr + delta + MOTION_REELS.length) % MOTION_REELS.length;
    });
  };

  return (
    <>
      {/* EDITORIAL FILMSTRIP BAND (Video 00:20 — Ten Silks, Ten Muses) */}
      <section className="py-16 bg-[#F4E9CF] border-b border-[#E4D3A9] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-7 flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs font-medium tracking-[0.14em] text-[#9A721E] uppercase">
              Ten Silks · Ten Muses
            </p>
            <h2 className="mt-1 font-serif text-3xl sm:text-4xl font-medium text-[#111111]">
              Every thread an{' '}
              <span className="italic text-[#9A721E]">offering.</span>
            </h2>
          </div>
          <p className="text-sm text-[#6B5D45]">
            Woven by hand · Draped for heirloom moments
          </p>
        </div>

        <div className="overflow-hidden">
          <div className="animate-marquee gap-5 px-4">
            {[...MOTION_REELS, ...MOTION_REELS].map((item, idx) => (
              <button
                key={`${item.id}-strip-${idx}`}
                type="button"
                onClick={() => setActiveReelIdx(idx % MOTION_REELS.length)}
                className="group relative w-[240px] sm:w-[270px] aspect-[4/3] rounded-xl overflow-hidden bg-[#1A1311] shrink-0 mr-5 text-left shadow-sm hover:shadow-lg transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="270px"
                  referrerPolicy="no-referrer"
                  style={
                    item.imageFilter ? { filter: item.imageFilter } : undefined
                  }
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4">
                  <p className="font-serif text-lg font-medium text-white leading-snug">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-[#F2D488] tabular-nums">
                    {FORMAT_INR(item.price)} · {item.weave}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION A: Feel the Drape — Living Slow-Motion Cinema Stage */}
      <section className="py-20 sm:py-28 bg-[#FBF5E6] border-b border-[#E4D3A9]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-xl mx-auto mb-12">
            <p className="text-sm font-medium text-[#6B5D45] mb-2">
              Campaign Film Lookbook
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#111111] tracking-tight">
              Feel the <span className="italic text-[#9A721E]">drape</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            {/* Left Floating Editorial Side Cards */}
            <div className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-4">
              {DRAPE_SPOTLIGHTS.slice(0, 2).map((item, idx) => {
                const isSelected = activeDrapeIdx === idx;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ scale: 1.03, y: -3 }}
                    onClick={() => setActiveDrapeIdx(idx)}
                    className={`group relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[140px] rounded-2xl overflow-hidden border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-[#111111] ring-2 ring-[#C9A34E]/50 shadow-md'
                        : 'border-[#D6BE88] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="220px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white truncate">
                      {item.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>

            {/* Center Living Slow-Motion Drape Cinema Frame */}
            <div className="lg:col-span-8 flex flex-col">
              <div className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#1D1715] shadow-xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeDrape.id}
                    initial={{ opacity: 0.25, scale: 1.08 }}
                    animate={
                      drapePlaying
                        ? { opacity: 1, scale: [1.08, 1.01], x: ['0%', '-1.2%'] }
                        : { opacity: 1, scale: 1.02, x: '0%' }
                    }
                    exit={{ opacity: 0.2 }}
                    transition={{
                      opacity: { duration: 0.45 },
                      scale: { duration: 5.5, ease: 'linear' },
                      x: { duration: 5.5, ease: 'linear' },
                    }}
                    className="absolute inset-0 will-change-transform"
                  >
                    <Image
                      src={activeDrape.image}
                      alt={activeDrape.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 66vw"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top"
                    />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/25" />

                {/* Top Film Progress Bars + Play/Pause Affordance */}
                <div className="absolute top-4 inset-x-5 z-10 flex items-center gap-3">
                  <div className="flex-1 grid grid-cols-4 gap-1.5">
                    {DRAPE_SPOTLIGHTS.map((d, idx) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setActiveDrapeIdx(idx)}
                        aria-label={`View ${d.title}`}
                        className="h-1 rounded-full bg-white/25 overflow-hidden cursor-pointer"
                      >
                        {idx === activeDrapeIdx && (
                          <motion.div
                            key={`${d.id}-${drapePlaying}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: drapePlaying ? 1 : 0.45 }}
                            transition={{
                              duration: drapePlaying ? 5.5 : 0.3,
                              ease: 'linear',
                            }}
                            style={{ transformOrigin: 'left' }}
                            className="h-full w-full bg-[#F4D88C]"
                          />
                        )}
                        {idx < activeDrapeIdx && (
                          <div className="h-full w-full bg-white/80" />
                        )}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setDrapePlaying((p) => !p)}
                    aria-label={
                      drapePlaying ? 'Pause drape motion' : 'Play drape motion'
                    }
                    className="w-8 h-8 rounded-full bg-black/55 backdrop-blur-xs border border-[#E8CC8A]/35 text-[#F5E2B3] hover:bg-[#E8CC8A] hover:text-[#111111] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  >
                    {drapePlaying ? (
                      <Pause className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="max-w-lg">
                    <p className="text-xs text-[#F4D88C]">
                      {activeDrape.weave} · {activeDrape.weight} ·{' '}
                      {activeDrape.zariPurity}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-white">
                      {activeDrape.title}
                    </h3>
                    <p className="mt-1.5 text-sm text-white/85 line-clamp-2">
                      {activeDrape.caption}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-lg font-semibold text-white tabular-nums">
                      {FORMAT_INR(activeDrape.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart({
                          id: activeDrape.id,
                          name: activeDrape.title,
                          subtitle: `${activeDrape.weave} · ${activeDrape.zariPurity}`,
                          price: activeDrape.price,
                          category: 'Silk Saree',
                          accentColor: activeDrape.accentColor,
                          image: activeDrape.image,
                        });
                        triggerAdded(activeDrape.id);
                      }}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-[#111111] bg-[#F5E4B8] hover:bg-[#FCEEC8] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-md"
                    >
                      {addedKey === activeDrape.id ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                          <span>Shop this Drape</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Floating Editorial Side Cards */}
            <div className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-4">
              {DRAPE_SPOTLIGHTS.slice(2, 4).map((item, offsetIdx) => {
                const idx = offsetIdx + 2;
                const isSelected = activeDrapeIdx === idx;
                return (
                  <motion.button
                    key={item.id}
                    type="button"
                    whileHover={{ scale: 1.03, y: -3 }}
                    onClick={() => setActiveDrapeIdx(idx)}
                    className={`group relative aspect-[4/3] lg:aspect-auto lg:h-full min-h-[140px] rounded-2xl overflow-hidden border transition-all cursor-pointer text-left ${
                      isSelected
                        ? 'border-[#111111] ring-2 ring-[#C9A34E]/50 shadow-md'
                        : 'border-[#D6BE88] opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="220px"
                      referrerPolicy="no-referrer"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    <span className="absolute bottom-3 left-3 right-3 text-xs font-medium text-white truncate">
                      {item.title}
                    </span>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION B: Silk, in motion. — 3D Perspective Fanned Reels */}
      <section className="py-20 sm:py-24 bg-[#F4E9CF] border-b border-[#E4D3A9] overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-sm font-medium text-[#6B5D45] mb-2">
                The Muse Reels
              </p>
              <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#111111] tracking-tight">
                Silk, <span className="italic text-[#9A721E]">in motion.</span>
              </h2>
            </div>
            <p className="text-sm text-[#524634]">
              Tap any reel to enter the dark 3D coverflow showcase.
            </p>
          </div>

          <div
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-5"
            style={{ perspective: '1200px' }}
          >
            {MOTION_REELS.map((reel, idx) => {
              const offsetFromMid = idx - 2;
              return (
                <motion.button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReelIdx(idx)}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{
                    opacity: 1,
                    y: Math.abs(offsetFromMid) * 8,
                    rotateY: offsetFromMid * -6,
                  }}
                  viewport={{ once: true, amount: 0.2 }}
                  whileHover={{
                    y: -10,
                    rotateY: 0,
                    scale: 1.04,
                    zIndex: 20,
                  }}
                  transition={{ type: 'spring', stiffness: 240, damping: 24 }}
                  className="group relative aspect-[9/15] rounded-2xl overflow-hidden bg-[#111111] text-left shadow-md hover:shadow-2xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E] will-change-transform"
                >
                  <Image
                    src={reel.image}
                    alt={reel.title}
                    fill
                    sizes="(max-width: 640px) 50vw, 20vw"
                    referrerPolicy="no-referrer"
                    style={
                      reel.imageFilter ? { filter: reel.imageFilter } : undefined
                    }
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/20 to-black/15" />

                  <div className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-black/55 backdrop-blur-xs border border-[#E8CC8A]/40 text-[#F5E2B3] flex items-center justify-center group-hover:bg-[#E8CC8A] group-hover:text-[#111111] group-hover:scale-110 transition-all">
                    <Play
                      className="w-3.5 h-3.5 fill-current ml-0.5"
                      aria-hidden="true"
                    />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <p className="text-xs text-[#F4D88C] tabular-nums">
                      {reel.duration} · {FORMAT_INR(reel.price)}
                    </p>
                    <h3 className="mt-0.5 font-serif text-xl font-medium text-white">
                      {reel.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/75 line-clamp-2">
                      {reel.subtitle}
                    </p>
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION C: The Bridal Collection — Radiant Fanned Arch Semicircle */}
      <section
        id="bridal-collection"
        className="py-20 sm:py-28 bg-[#FBF5E6] border-b border-[#E4D3A9] overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-sm font-medium text-[#6B5D45] mb-2">
              Muhurtham · Sangeet · Reception
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#111111] tracking-tight">
              The <span className="italic text-[#9A721E]">Bridal</span>{' '}
              Collection
            </h2>
          </div>

          {/* Fanned Arch Semicircle with Golden Backlit Aura */}
          <div className="relative flex items-end justify-center gap-2 sm:gap-4 md:gap-5 max-w-5xl mx-auto px-2 py-4">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] rounded-full bg-radial from-[#E8CC8A]/40 via-[#111111]/8 to-transparent blur-2xl"
            />

            {BRIDAL_ARCHES.map((item, idx) => {
              const offset = idx - activeBridalIdx;
              const isCenter = idx === activeBridalIdx;
              const absOffset = Math.abs(offset);

              return (
                <motion.button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveBridalIdx(idx)}
                  aria-label={`Select ${item.title}`}
                  animate={{
                    y: absOffset * 18,
                    rotate: offset * 3.2,
                    scale: isCenter ? 1.04 : 0.92 - absOffset * 0.04,
                    opacity: isCenter ? 1 : 0.72,
                    zIndex: 20 - absOffset,
                  }}
                  whileHover={{
                    y: isCenter ? -4 : absOffset * 10,
                    opacity: 1,
                  }}
                  transition={{ type: 'spring', stiffness: 230, damping: 24 }}
                  className={`relative rounded-t-full overflow-hidden border-2 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E] will-change-transform ${
                    isCenter
                      ? 'w-[42%] sm:w-[245px] md:w-[276px] aspect-[3/4.2] border-[#D9AF52] shadow-[0_28px_65px_rgba(17,17,17,0.28)]'
                      : 'w-[18%] sm:w-[140px] md:w-[175px] aspect-[3/4.2] border-[#D6BE88] shadow-md'
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 640px) 45vw, 276px"
                    referrerPolicy="no-referrer"
                    style={
                      item.imageFilter ? { filter: item.imageFilter } : undefined
                    }
                    className="object-cover object-top"
                  />
                  <div
                    className={`absolute inset-0 transition-opacity ${
                      isCenter
                        ? 'bg-gradient-to-t from-black/65 via-transparent to-transparent'
                        : 'bg-black/22'
                    }`}
                  />
                </motion.button>
              );
            })}
          </div>

          {/* Active Bridal Arch Details */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeBridal.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.24 }}
              className="mt-12 text-center max-w-lg mx-auto"
            >
              <p className="text-xs text-[#6B5D45]">
                {activeBridal.ceremony} · {activeBridal.zariNote}
              </p>
              <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#111111]">
                {activeBridal.title}
              </h3>
              <p className="mt-1 text-lg font-semibold text-[#9A721E] tabular-nums">
                {FORMAT_INR(activeBridal.price)}
              </p>

              <div className="mt-5 flex items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onAddToCart({
                      id: activeBridal.id,
                      name: activeBridal.title,
                      subtitle: `${activeBridal.ceremony} · ${activeBridal.zariNote}`,
                      price: activeBridal.price,
                      category: 'Bridal Silk',
                      accentColor: activeBridal.accentColor,
                      image: activeBridal.image,
                    });
                    triggerAdded(activeBridal.id);
                  }}
                  className="inline-flex items-center gap-2 px-7 py-3 text-sm font-medium text-[#F5E2B3] bg-[#111111] hover:bg-[#262119] rounded-full transition-colors cursor-pointer shadow-md"
                >
                  {addedKey === activeBridal.id ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Added to Bag</span>
                    </>
                  ) : (
                    <>
                      <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                      <span>Add Bridal Saree</span>
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Dark 3D Perspective Coverflow Reel Modal (Exact Video 00:28–00:32) */}
      <AnimatePresence>
        {activeReelIdx !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0B0707]/96 backdrop-blur-lg flex flex-col items-center justify-center p-4 overflow-hidden"
            onClick={() => setActiveReelIdx(null)}
          >
            {/* Subtle Ambient Crimson/Gold Glow Behind Active Coverflow Reel */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full blur-3xl opacity-35"
              style={{
                background: `radial-gradient(circle, ${MOTION_REELS[activeReelIdx].accentColor} 0%, transparent 70%)`,
              }}
            />

            {/* Top Bar inside Dark Showcase */}
            <div
              className="relative z-20 w-full max-w-5xl flex items-center justify-between text-white/85 mb-6"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="font-serif text-lg tracking-[0.22em] text-white">
                  SOULFIT FASHIONS
                </p>
                <p className="text-xs text-white/60">
                  {MOTION_REELS[activeReelIdx].weave}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveReelIdx(null)}
                aria-label="Close motion showcase"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* 3D Perspective Coverflow Stage */}
            <div
              className="relative z-20 w-full max-w-5xl flex items-center justify-center gap-4 sm:gap-8"
              style={{ perspective: '1300px' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => stepReel(-1)}
                aria-label="Previous silk reel"
                className="z-30 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>

              <div className="flex items-center justify-center gap-4 sm:gap-8">
                {[-1, 0, 1].map((relOffset) => {
                  const idx =
                    (activeReelIdx + relOffset + MOTION_REELS.length) %
                    MOTION_REELS.length;
                  const reel = MOTION_REELS[idx];
                  const isCenter = relOffset === 0;

                  return (
                    <motion.div
                      key={`${reel.id}-${relOffset}`}
                      initial={{
                        opacity: 0,
                        scale: 0.85,
                        rotateY: relOffset * -28,
                      }}
                      animate={{
                        opacity: isCenter ? 1 : 0.42,
                        scale: isCenter ? 1 : 0.84,
                        rotateY: relOffset * -24,
                        filter: isCenter ? 'blur(0px)' : 'blur(2.5px)',
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 240,
                        damping: 26,
                      }}
                      onClick={() => {
                        if (!isCenter) setActiveReelIdx(idx);
                      }}
                      className={`relative rounded-2xl overflow-hidden will-change-transform ${
                        isCenter
                          ? 'w-[280px] sm:w-[345px] aspect-[9/14] shadow-[0_30px_90px_rgba(0,0,0,0.75)] ring-1 ring-[#F2D488]/35 z-20'
                          : 'hidden md:block w-[210px] aspect-[9/14] cursor-pointer hover:opacity-70 z-10'
                      }`}
                    >
                      <motion.div
                        key={isCenter ? `zoom-${reel.id}` : `static-${reel.id}`}
                        initial={{ scale: 1.08 }}
                        animate={{ scale: isCenter ? 1 : 1.04 }}
                        transition={{ duration: 6, ease: 'linear' }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={reel.image}
                          alt={reel.title}
                          fill
                          sizes={isCenter ? '345px' : '210px'}
                          referrerPolicy="no-referrer"
                          style={
                            reel.imageFilter
                              ? { filter: reel.imageFilter }
                              : undefined
                          }
                          className="object-cover object-top"
                        />
                      </motion.div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/25 to-black/20" />

                      {/* Animated Reel Story Bar */}
                      {isCenter && (
                        <div className="absolute top-3 inset-x-3.5 h-0.5 bg-white/25 rounded-full overflow-hidden">
                          <motion.div
                            key={`bar-${reel.id}`}
                            initial={{ scaleX: 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: 6, ease: 'linear' }}
                            style={{ transformOrigin: 'left' }}
                            className="h-full w-full bg-[#F4D88C]"
                          />
                        </div>
                      )}

                      {isCenter && (
                        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                          <h3 className="font-serif text-2xl sm:text-3xl font-medium text-white">
                            {reel.title}
                          </h3>
                          <p className="mt-1.5 text-xs sm:text-sm text-white/80 leading-relaxed">
                            {reel.story}
                          </p>
                          <div className="mt-4 flex items-center justify-between gap-3">
                            <span className="text-lg font-semibold text-[#F4D88C] tabular-nums">
                              {FORMAT_INR(reel.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => {
                                onAddToCart({
                                  id: reel.id,
                                  name: reel.title,
                                  subtitle: reel.weave,
                                  price: reel.price,
                                  category: 'Silk Saree',
                                  accentColor: reel.accentColor,
                                  image: reel.image,
                                });
                                triggerAdded(reel.id);
                              }}
                              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#111111] bg-[#E8CC8A] hover:bg-[#F5E2B3] rounded-full transition-colors cursor-pointer"
                            >
                              {addedKey === reel.id ? (
                                <>
                                  <Check
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <ShoppingBag
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Add to Bag</span>
                                </>
                              )}
                            </button>
                          </div>
                        </div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={() => stepReel(1)}
                aria-label="Next silk reel"
                className="z-30 w-11 h-11 rounded-full bg-white/12 hover:bg-white/25 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
