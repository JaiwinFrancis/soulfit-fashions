'use client';

import Image from 'next/image';
import { useMemo, useRef, useState } from 'react';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FORMAT_INR,
  RAIL_GARMENTS,
  type CartItem,
  type RailCategory,
  type RailGarment,
} from '@/lib/boutique-data';

interface GarmentRailSectionProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

const CATEGORIES: RailCategory[] = [
  'All pieces',
  'Silk Sarees',
  'Half Sarees',
  'Full-Sleeve Blouses',
  'Half-Sleeve Blouses',
  'Checked Sarees',
  'Zari & Brocade',
];

function getCategoryItems(cat: RailCategory): RailGarment[] {
  if (cat === 'All pieces') return RAIL_GARMENTS;
  if (cat === 'Checked Sarees' || cat === 'Zari & Brocade') {
    return RAIL_GARMENTS.filter((g) => g.tags?.includes(cat));
  }
  return RAIL_GARMENTS.filter((g) => g.category === cat);
}

/**
 * Renders an isolated studio product photograph hanging on its walnut hanger
 * with physical contact depth shadow against the cream atelier backdrop.
 */
function StudioHangingPhoto({
  garment,
  isFront,
  priority,
}: {
  garment: RailGarment;
  isFront: boolean;
  priority: boolean;
}) {
  return (
    <div className="relative w-full aspect-[3/4] select-none pointer-events-none">
      <Image
        src={garment.image}
        alt={garment.name}
        width={660}
        height={880}
        sizes="(max-width: 640px) 216px, 280px"
        priority={priority}
        draggable={false}
        className={`w-full h-full object-contain transition-all duration-300 ${
          isFront
            ? 'drop-shadow-[0_24px_30px_rgba(17,17,17,0.28)]'
            : 'drop-shadow-[0_12px_18px_rgba(17,17,17,0.16)]'
        }`}
      />
    </div>
  );
}

export default function GarmentRailSection({
  onAddToCart,
}: GarmentRailSectionProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<RailCategory>('All pieces');
  const [focusedIndex, setFocusedIndex] = useState<number | null>(null);
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(0);
  const [zoomWeave, setZoomWeave] = useState(false);
  const [scrollWindow, setScrollWindow] = useState(0);
  const [addedId, setAddedId] = useState<string | null>(null);
  const [categoryKey, setCategoryKey] = useState(0);
  const [swingDir, setSwingDir] = useState<1 | -1>(1);
  const lastIndexRef = useRef(0);

  const filteredGarments = useMemo(
    () => getCategoryItems(selectedCategory),
    [selectedCategory]
  );

  const frontIndex =
    focusedIndex !== null
      ? focusedIndex
      : hoveredIndex !== null && hoveredIndex < filteredGarments.length
        ? hoveredIndex
        : 0;

  const activeGarment = filteredGarments[frontIndex] ?? filteredGarments[0];
  const isSpotlight = focusedIndex !== null;

  const updateActiveIndex = (nextIdx: number) => {
    const dir: 1 | -1 = nextIdx >= lastIndexRef.current ? 1 : -1;
    lastIndexRef.current = nextIdx;
    setSwingDir(dir);
  };

  const handleCategoryChange = (cat: RailCategory) => {
    setSelectedCategory(cat);
    setFocusedIndex(null);
    setZoomWeave(false);
    setHoveredIndex(0);
    lastIndexRef.current = 0;
    setSwingDir(1);
    setScrollWindow(0);
    setCategoryKey((k) => k + 1);
  };

  const handleStep = (delta: number) => {
    if (filteredGarments.length === 0) return;
    if (focusedIndex !== null) {
      const next =
        (focusedIndex + delta + filteredGarments.length) %
        filteredGarments.length;
      updateActiveIndex(next);
      setFocusedIndex(next);
      return;
    }
    const nextHover = Math.max(
      0,
      Math.min(filteredGarments.length - 1, frontIndex + delta)
    );
    updateActiveIndex(nextHover);
    setHoveredIndex(nextHover);
    if (filteredGarments.length > 9) {
      const maxPan = Math.max(0, filteredGarments.length - 9);
      const targetPan = Math.max(0, Math.min(maxPan, nextHover - 3));
      setScrollWindow(targetPan);
    }
  };

  const handleAdd = (garment: RailGarment) => {
    onAddToCart({
      id: garment.id,
      name: garment.name,
      subtitle: `${garment.origin} · ${garment.craftNote}`,
      price: garment.price,
      category: garment.category,
      accentColor: garment.bodyColor,
      image: garment.image,
    });
    setAddedId(garment.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === garment.id ? null : curr));
    }, 1400);
  };

  const isCrowded = filteredGarments.length >= 6;
  const useRackAngle = filteredGarments.length >= 4;
  const baseSpacing = isCrowded ? 86 : 158;
  const cardWidth = isCrowded ? 214 : 232;

  const panOffsetX = useMemo(() => {
    if (isSpotlight && focusedIndex !== null) {
      const mid = (filteredGarments.length - 1) / 2;
      return (mid - focusedIndex) * baseSpacing;
    }
    if (filteredGarments.length > 10) {
      const maxShift = (filteredGarments.length - 10) * baseSpacing;
      const desired = scrollWindow * baseSpacing;
      return Math.max(-maxShift, -desired) + maxShift * 0.42;
    }
    if (useRackAngle && filteredGarments.length >= 4) {
      const mid = (filteredGarments.length - 1) / 2;
      return (mid - frontIndex) * (baseSpacing * 0.32);
    }
    return 0;
  }, [
    isSpotlight,
    focusedIndex,
    filteredGarments.length,
    baseSpacing,
    scrollWindow,
    useRackAngle,
    frontIndex,
  ]);

  return (
    <section
      id="the-rail"
      className="py-20 sm:py-28 bg-[#FBF5E6] border-b border-[#E4D3A9] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#111111] tracking-tight">
            Every silk,{' '}
            <span className="italic text-[#9A721E]">on the rail.</span>
          </h2>
        </div>

        {/* Exact 7 Category Filter Tabs */}
        <div className="mt-7 flex items-center justify-center">
          <div
            role="tablist"
            aria-label="Filter garments on rail"
            className="flex flex-wrap items-center justify-center gap-2 sm:gap-3"
          >
            {CATEGORIES.map((cat) => {
              const count = getCategoryItems(cat).length;
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat)}
                  className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-full transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#111111] text-[#F5E2B3] shadow-sm'
                      : 'text-[#524634] hover:text-[#111111] hover:bg-[#F3E5C2]/80'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold tabular-nums ${
                      isActive ? 'bg-[#E8CC8A] text-[#111111]' : 'text-[#7D6E52]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sleek Burnished Gold Clothes Rack Stage */}
        <div
          style={{ perspective: '1050px', perspectiveOrigin: '50% 35%' }}
          className="relative mt-12 pt-4 pb-10 min-h-[395px] sm:min-h-[430px] flex items-start justify-center overflow-hidden"
        >
          {/* Subtle Studio Wall Lighting Behind Focused Garment */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[480px] h-[280px] rounded-full bg-radial from-[#FFFDF7] via-[#FBF5E6]/60 to-transparent"
          />

          {/* Slim Gold Cylindrical Rod + Wall Cast Shadow + Spherical Endcaps */}
          <div
            aria-hidden="true"
            className="absolute top-[24px] left-6 right-6 sm:left-12 sm:right-12 h-[4.5px] rounded-full bg-gradient-to-b from-[#FAF0D4] via-[#D8B66A] to-[#8F6D26] shadow-[0_4px_10px_rgba(17,17,17,0.18)] z-0"
          >
            <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFF8E1] via-[#D8B66A] to-[#8F6D26] shadow-xs" />
            <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFF8E1] via-[#D8B66A] to-[#8F6D26] shadow-xs" />
          </div>

          {/* Left & Right Circular Navigation Arrows */}
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous garment on rail"
            className="absolute left-2 sm:left-4 top-[156px] z-40 w-10 h-10 rounded-full bg-[#FFFDF7]/95 border border-[#D6BE88] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F5E2B3] flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next garment on rail"
            className="absolute right-2 sm:right-4 top-[156px] z-40 w-10 h-10 rounded-full bg-[#FFFDF7]/95 border border-[#D6BE88] text-[#111111] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F5E2B3] flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Tightly Stacked 3D Perspective Clothes Rack Track */}
          <motion.div
            animate={{ x: panOffsetX }}
            transition={{ type: 'spring', stiffness: 155, damping: 22, mass: 0.9 }}
            style={{
              transformStyle: 'preserve-3d',
              width: `${(filteredGarments.length - 1) * baseSpacing + cardWidth}px`,
            }}
            className="relative h-[355px] sm:h-[385px] shrink-0 mx-auto"
          >
            {filteredGarments.map((garment, idx) => {
              const isFront = idx === frontIndex;
              const isFocused = focusedIndex === idx;
              const isBlurredBySpotlight = isSpotlight && !isFocused;
              const distFromFront = idx - frontIndex;
              const absDist = Math.abs(distFromFront);

              let extraGapX = 0;
              if (useRackAngle) {
                const primaryPart = isSpotlight ? 114 : 78;
                if (distFromFront > 0) {
                  extraGapX = primaryPart - Math.min(absDist - 1, 5) * 4;
                } else if (distFromFront < 0) {
                  extraGapX = -(primaryPart - Math.min(absDist - 1, 5) * 4);
                }
              } else if (isSpotlight) {
                if (distFromFront > 0) extraGapX = 80;
                else if (distFromFront < 0) extraGapX = -80;
              }

              const targetRotateY = isFront
                ? 0
                : distFromFront > 0
                  ? useRackAngle
                    ? -38
                    : -16
                  : useRackAngle
                    ? 34
                    : 16;

              const leftPos = idx * baseSpacing;
              const targetScale = isFocused
                ? zoomWeave
                  ? 1.32
                  : 1.20
                : isFront
                  ? 1.12
                  : isBlurredBySpotlight
                    ? 0.88
                    : Math.max(0.88, 0.95 - Math.min(absDist, 4) * 0.012);

              const swayKeyframes = isFocused
                ? [0, -5.2, 2.5, -1.0, 0]
                : isFront
                  ? [0, swingDir * 3.6, -swingDir * 1.7, swingDir * 0.65, 0]
                  : absDist === 1
                    ? distFromFront > 0
                      ? [0, 2.2, -1.0, 0.4, 0]
                      : [0, -2.2, 1.0, -0.4, 0]
                    : 0;

              return (
                <motion.button
                  key={`${garment.id}-${categoryKey}`}
                  type="button"
                  onMouseEnter={() => {
                    if (!isSpotlight) {
                      updateActiveIndex(idx);
                      setHoveredIndex(idx);
                      if (filteredGarments.length > 10) {
                        const maxPan = Math.max(
                          0,
                          filteredGarments.length - 10
                        );
                        setScrollWindow(
                          Math.max(0, Math.min(maxPan, idx - 4))
                        );
                      }
                    }
                  }}
                  onClick={() => {
                    updateActiveIndex(idx);
                    setFocusedIndex((curr) => {
                      if (curr === idx) {
                        setZoomWeave(false);
                        return null;
                      }
                      return idx;
                    });
                  }}
                  aria-label={`${garment.name}, ${FORMAT_INR(garment.price)}`}
                  initial={{
                    opacity: 0,
                    x: extraGapX + 54,
                    rotate: -8.5,
                    rotateY: targetRotateY,
                    filter: 'blur(8px) brightness(0.95)',
                    scale: 0.92,
                  }}
                  animate={{
                    opacity: isBlurredBySpotlight ? 0.32 : 1,
                    x: extraGapX,
                    y: isFocused ? (zoomWeave ? 24 : 14) : isFront ? 8 : 0,
                    scale: targetScale,
                    rotate: swayKeyframes,
                    rotateY: targetRotateY,
                    filter: isBlurredBySpotlight
                      ? 'blur(6px) brightness(0.88)'
                      : isFront
                        ? 'blur(0px) brightness(1.03)'
                        : 'blur(0px) brightness(0.96)',
                    zIndex: isFocused
                      ? 45
                      : isFront
                        ? 35
                        : 24 - Math.min(20, absDist),
                  }}
                  transition={{
                    opacity: {
                      duration: 0.38,
                      delay: Math.min(idx * 0.055, 0.48),
                    },
                    filter: {
                      duration: 0.35,
                      delay: isSpotlight ? 0 : Math.min(idx * 0.055, 0.45),
                    },
                    x: { type: 'spring', stiffness: 185, damping: 22, mass: 0.85 },
                    y: { type: 'spring', stiffness: 200, damping: 20 },
                    scale: { type: 'spring', stiffness: 200, damping: 21 },
                    rotateY: { type: 'spring', stiffness: 175, damping: 20 },
                    rotate: {
                      duration: isFocused ? 0.85 : 0.72,
                      times: [0, 0.22, 0.52, 0.78, 1],
                      ease: 'easeInOut',
                    },
                  }}
                  style={{
                    left: `${leftPos}px`,
                    width: `${cardWidth}px`,
                    transformOrigin: '50% 6px',
                    transformStyle: 'preserve-3d',
                  }}
                  className="absolute top-[4px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C9A34E] will-change-transform"
                >
                  <StudioHangingPhoto
                    garment={garment}
                    isFront={isFront}
                    priority={idx < 4}
                  />
                </motion.button>
              );
            })}
          </motion.div>
        </div>

        {/* Atelier Weave Detail & Action Bar Below Rail */}
        <div className="mt-4 min-h-[124px] flex flex-col items-center justify-center">
          <AnimatePresence mode="wait">
            {activeGarment && (
              <motion.div
                key={`${activeGarment.id}-${isSpotlight}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.2 }}
                className="flex flex-col items-center text-center max-w-xl"
              >
                {/* Fabric Palette Loupe + Origin Metadata */}
                <div className="flex items-center justify-center gap-2.5 text-xs text-[#6B5D45]">
                  <span className="inline-flex items-center -space-x-1" aria-hidden="true">
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                      style={{ backgroundColor: activeGarment.bodyColor }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                      style={{ backgroundColor: activeGarment.borderColor }}
                    />
                    <span
                      className="w-3.5 h-3.5 rounded-full border border-white shadow-2xs"
                      style={{ backgroundColor: activeGarment.zariColor }}
                    />
                  </span>
                  <span>{activeGarment.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeGarment.origin}</span>
                </div>

                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#111111]">
                  {activeGarment.name}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-[#524634]">
                  {activeGarment.craftNote}
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#9A721E] tabular-nums">
                  {FORMAT_INR(activeGarment.price)}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAdd(activeGarment)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-medium text-[#F5E2B3] bg-[#111111] hover:bg-[#262119] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
                  >
                    {addedId === activeGarment.id ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        <span>Add to Bag</span>
                      </>
                    )}
                  </button>

                  {isSpotlight && (
                    <>
                      <button
                        type="button"
                        onClick={() => setZoomWeave((z) => !z)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#111111] hover:bg-[#111111] hover:text-[#F5E2B3] border border-[#D6BE88] bg-[#FFFDF7] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {zoomWeave ? (
                          <>
                            <ZoomOut className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Reset Zoom</span>
                          </>
                        ) : (
                          <>
                            <ZoomIn className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>Inspect Weave</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setFocusedIndex(null);
                          setZoomWeave(false);
                        }}
                        aria-label="Return to full rail"
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#524634] hover:text-[#111111] border border-[#D6BE88] bg-[#FFFDF7] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Show Rail</span>
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
