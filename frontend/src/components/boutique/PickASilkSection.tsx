'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, ShoppingBag, X, Check } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FORMAT_INR,
  PICK_A_SILK_CARDS,
  type CartItem,
  type PickSilkCard,
} from '@/lib/boutique-data';

interface PickASilkSectionProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

function InteractiveSilkPosterCard({
  silk,
  index,
  onSelect,
}: {
  silk: PickSilkCard;
  index: number;
  onSelect: (silk: PickSilkCard) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, glareX: 50, glareY: 50, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 11,
      ry: (px - 0.5) * 13,
      glareX: px * 100,
      glareY: py * 100,
      hovered: true,
    });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, glareX: 50, glareY: 50, hovered: false });
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.35) }}
      onClick={() => onSelect(silk)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        backgroundColor: silk.bgColor,
        transform: `perspective(950px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateY(${tilt.hovered ? -8 : 0}px)`,
        transition: tilt.hovered
          ? 'transform 0.08s ease-out, box-shadow 0.2s ease-out'
          : 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), box-shadow 0.3s ease-out',
      }}
      className="group relative snap-start shrink-0 w-[268px] sm:w-[300px] h-[460px] rounded-2xl overflow-hidden text-left shadow-md hover:shadow-[0_24px_55px_rgba(26,18,14,0.24)] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E172E] will-change-transform"
    >
      {/* Subtle Woven Zari Texture Backdrop inside Poster Card */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.09] pointer-events-none"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, #ffffff 0px, #ffffff 1px, transparent 1px, transparent 10px)',
        }}
      />

      {/* Dynamic Studio Sheen Following Pointer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-200"
        style={{
          opacity: tilt.hovered ? 0.24 : 0,
          background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(255,248,220,0.85) 0%, rgba(255,255,255,0) 60%)`,
        }}
      />

      {/* Bold Editorial Color-Blocked Headline Spanning Behind/Above Portrait */}
      <div className="relative z-10 p-5 pb-0">
        <p
          style={{ color: silk.textColor }}
          className="text-xs font-medium opacity-85 tracking-wide"
        >
          {silk.origin} · {silk.weight}
        </p>
        <h3
          style={{ color: silk.textColor }}
          className="mt-1 font-sans text-[34px] font-bold leading-[0.9] tracking-[-0.03em] uppercase"
        >
          {silk.titleTop}
          <br />
          {silk.titleBottom}
        </h3>
      </div>

      {/* Framed Saree Portrait Rising with Slight Depth Lift */}
      <div
        className="absolute inset-x-4 bottom-14 top-[116px] rounded-t-xl overflow-hidden shadow-[0_12px_28px_rgba(0,0,0,0.25)] transition-transform duration-300 group-hover:scale-[1.03]"
      >
        <Image
          src={silk.image}
          alt={silk.fullName}
          fill
          sizes="300px"
          referrerPolicy="no-referrer"
          style={silk.imageFilter ? { filter: silk.imageFilter } : undefined}
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 to-transparent" />
      </div>

      {/* Quiet Footer Strip inside Card */}
      <div
        style={{ color: silk.textColor }}
        className="absolute inset-x-0 bottom-0 h-14 px-5 flex items-center justify-between text-sm font-medium z-10"
      >
        <span className="truncate pr-2">{silk.zari}</span>
        <span className="tabular-nums font-semibold shrink-0">
          {FORMAT_INR(silk.price)}
        </span>
      </div>
    </motion.button>
  );
}

export default function PickASilkSection({
  onAddToCart,
}: PickASilkSectionProps) {
  const railRef = useRef<HTMLDivElement>(null);
  const [activeSilk, setActiveSilk] = useState<PickSilkCard | null>(null);
  const [addedId, setAddedId] = useState<string | null>(null);

  const scrollCards = (direction: 'left' | 'right') => {
    if (!railRef.current) return;
    const distance = direction === 'left' ? -360 : 360;
    railRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleQuickAdd = (silk: PickSilkCard) => {
    onAddToCart({
      id: silk.id,
      name: silk.fullName,
      subtitle: `${silk.origin} · ${silk.zari}`,
      price: silk.price,
      category: 'Silk Saree',
      accentColor: silk.bgColor,
      image: silk.image,
    });
    setAddedId(silk.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === silk.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="pick-a-silk"
      className="py-20 sm:py-28 bg-[#F4F0E9] border-b border-[#E5DFD5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-sm font-medium text-[#6B625A] mb-2">
              Handloom Weave Archive
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1614] tracking-tight">
              Pick a <span className="italic text-[#8E172E]">Silk</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollCards('left')}
              aria-label="Scroll silks left"
              className="w-11 h-11 rounded-full border border-[#D4CCB8] bg-white text-[#1A1614] hover:border-[#8E172E] hover:text-[#8E172E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollCards('right')}
              aria-label="Scroll silks right"
              className="w-11 h-11 rounded-full border border-[#D4CCB8] bg-white text-[#1A1614] hover:border-[#8E172E] hover:text-[#8E172E] flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Vibrant Color-Blocked Editorial Silk Deck with 3D Tilt & Specular Glare */}
        <div
          ref={railRef}
          className="flex gap-5 overflow-x-auto pt-3 pb-6 snap-x snap-mandatory no-scrollbar"
        >
          {PICK_A_SILK_CARDS.map((silk, idx) => (
            <InteractiveSilkPosterCard
              key={silk.id}
              silk={silk}
              index={idx}
              onSelect={setActiveSilk}
            />
          ))}
        </div>
      </div>

      {/* Silk Quick-View Modal */}
      <AnimatePresence>
        {activeSilk && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setActiveSilk(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ type: 'spring', stiffness: 280, damping: 26 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-3xl bg-[#FAF8F5] rounded-2xl overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
            >
              <button
                type="button"
                onClick={() => setActiveSilk(null)}
                aria-label="Close silk preview"
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 text-[#1A1614] hover:bg-white flex items-center justify-center shadow-sm cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>

              <div
                style={{ backgroundColor: activeSilk.bgColor }}
                className="relative min-h-[340px] md:min-h-[460px] p-5 flex items-end"
              >
                <Image
                  src={activeSilk.image}
                  alt={activeSilk.fullName}
                  fill
                  sizes="(max-width: 768px) 100vw, 400px"
                  referrerPolicy="no-referrer"
                  style={
                    activeSilk.imageFilter
                      ? { filter: activeSilk.imageFilter }
                      : undefined
                  }
                  className="object-cover object-top"
                />
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-xs text-[#6B625A]">
                    {activeSilk.origin} · {activeSilk.zari} · {activeSilk.weight}
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1A1614]">
                    {activeSilk.fullName}
                  </h3>
                  <p className="mt-3 text-2xl font-semibold text-[#8E172E] tabular-nums">
                    {FORMAT_INR(activeSilk.price)}
                  </p>
                  <p className="mt-4 text-sm text-[#5E564F] leading-relaxed">
                    {activeSilk.story}
                  </p>

                  <dl className="mt-6 grid grid-cols-2 gap-4 pt-5 border-t border-[#E6E0D5] text-sm">
                    <div>
                      <dt className="text-xs text-[#6B625A]">Length</dt>
                      <dd className="font-medium text-[#1A1614] mt-0.5">
                        6.2m with blouse piece
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#6B625A]">Authenticity</dt>
                      <dd className="font-medium text-[#1A1614] mt-0.5">
                        Silk Mark Certified
                      </dd>
                    </div>
                  </dl>
                </div>

                <div className="mt-8 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleQuickAdd(activeSilk)}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#8E172E] hover:bg-[#731124] rounded-full transition-colors cursor-pointer"
                  >
                    {addedId === activeSilk.id ? (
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
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
