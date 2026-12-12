'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, Check, Plus, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  FORMAT_INR,
  LOOKBOOK_ENSEMBLES,
  type CartItem,
  type LookbookEnsemble,
  type StyledPiece,
} from '@/lib/boutique-data';

interface TryTheLookSectionProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

export default function TryTheLookSection({
  onAddToCart,
}: TryTheLookSectionProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [activePieceId, setActivePieceId] = useState<string | null>(null);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const selectedLook: LookbookEnsemble | null =
    selectedIndex !== null ? LOOKBOOK_ENSEMBLES[selectedIndex] : null;

  const handleSelectLook = (idx: number) => {
    setSelectedIndex(idx);
    setActivePieceId(LOOKBOOK_ENSEMBLES[idx].pieces[0]?.id ?? null);
  };

  const handleAddPiece = (look: LookbookEnsemble, piece: StyledPiece) => {
    onAddToCart({
      id: piece.id,
      name: piece.name,
      subtitle: `${look.name} · ${piece.detail}`,
      price: piece.price,
      category: piece.category,
      accentColor: piece.swatchColor,
      image: look.image,
    });
    setRecentlyAddedId(piece.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === piece.id ? null : curr));
    }, 1400);
  };

  const handleAddCompleteLook = (look: LookbookEnsemble) => {
    look.pieces.forEach((piece) => {
      onAddToCart({
        id: piece.id,
        name: piece.name,
        subtitle: `${look.name} · ${piece.detail}`,
        price: piece.price,
        category: piece.category,
        accentColor: piece.swatchColor,
        image: look.image,
      });
    });
    setRecentlyAddedId(look.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === look.id ? null : curr));
    }, 1500);
  };

  const totalLookPrice = selectedLook
    ? selectedLook.pieces.reduce((sum, p) => sum + p.price, 0)
    : 0;

  return (
    <section
      id="try-the-look"
      className="py-20 sm:py-28 bg-[#FBF5E6] border-b border-[#E4D3A9] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10"
        >
          <div>
            <p className="text-sm font-medium text-[#6B5D45] mb-2">
              Six Moods · Timeless Drapes
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#111111] tracking-tight">
              Try the <span className="italic text-[#9A721E]">Look.</span>
            </h2>
            <p className="mt-3 text-base text-[#524634] max-w-xl">
              Curated ensembles styled head to toe. Tap any silhouette to draw
              her into spotlight and inspect every piece.
            </p>
          </div>

          {selectedLook && (
            <button
              type="button"
              onClick={() => {
                setSelectedIndex(null);
                setActivePieceId(null);
              }}
              className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 text-sm font-medium text-[#111111] border border-[#D6BE88] hover:border-[#111111] hover:bg-[#111111] hover:text-[#F5E2B3] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>All Looks</span>
            </button>
          )}
        </motion.div>

        {/* Continuous Depth-of-Field Runway Stage (Exact 00:04–00:09 Video Transition) */}
        <div className="relative rounded-3xl bg-gradient-to-b from-[#F4E9CF] via-[#FBF5E6] to-[#EFE0BA] border border-[#E4D3A9] p-4 sm:p-8 min-h-[540px] flex flex-col lg:flex-row items-center gap-8 overflow-hidden">
          {/* Studio Floor Spotlight Halo */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#E4D1A1]/55 to-transparent"
          />

          {/* Runway Silhouette Stage */}
          <motion.div
            layout
            transition={{ type: 'spring', stiffness: 220, damping: 28 }}
            className={`relative z-10 flex items-center justify-center transition-all ${
              selectedLook ? 'w-full lg:w-[58%]' : 'w-full'
            }`}
          >
            <div
              className={`relative w-full flex items-end justify-center ${
                selectedLook
                  ? 'h-[470px] sm:h-[540px]'
                  : 'grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-5'
              }`}
            >
              {LOOKBOOK_ENSEMBLES.map((look, idx) => {
                const isSelected = selectedIndex === idx;
                const isOtherFocused = selectedIndex !== null && !isSelected;
                const relPos =
                  selectedIndex !== null ? idx - selectedIndex : 0;

                // When one look is focused, all neighboring silhouettes gracefully recede & blur behind her on the same seamless stage!
                if (selectedLook) {
                  const clampedOffset = Math.max(-2, Math.min(2, relPos));
                  const xPercent = isSelected
                    ? 0
                    : clampedOffset * 44 + (clampedOffset < 0 ? -18 : 18);

                  return (
                    <motion.div
                      key={look.id}
                      layoutId={`look-frame-${look.id}`}
                      onClick={() => {
                        if (!isSelected) handleSelectLook(idx);
                      }}
                      animate={{
                        x: `${xPercent}%`,
                        scale: isSelected
                          ? 1
                          : Math.abs(relPos) === 1
                            ? 0.82
                            : 0.68,
                        opacity: isSelected
                          ? 1
                          : Math.abs(relPos) === 1
                            ? 0.42
                            : 0.18,
                        filter: isSelected
                          ? 'blur(0px)'
                          : Math.abs(relPos) === 1
                            ? 'blur(5px)'
                            : 'blur(9px)',
                        zIndex: isSelected ? 30 : 20 - Math.abs(relPos),
                      }}
                      transition={{
                        type: 'spring',
                        stiffness: 230,
                        damping: 26,
                      }}
                      className={`absolute bottom-0 aspect-[3/4] h-[94%] rounded-2xl overflow-hidden border shadow-xl ${
                        isSelected
                          ? 'border-[#D9AF52]/70 shadow-[0_28px_70px_rgba(26,18,14,0.22)] cursor-default'
                          : 'border-[#E5DFD5] cursor-pointer hover:opacity-75'
                      }`}
                    >
                      <Image
                        src={look.image}
                        alt={`${look.name} styled silk saree`}
                        fill
                        sizes="(max-width: 1024px) 80vw, 420px"
                        referrerPolicy="no-referrer"
                        style={
                          look.imageFilter
                            ? { filter: look.imageFilter }
                            : undefined
                        }
                        className="object-cover object-top"
                      />

                      {/* Interactive Glowing Hotspot Pins on Focused Model */}
                      {isSelected &&
                        look.pieces.map((piece, pIdx) => {
                          const isHotspotActive = activePieceId === piece.id;
                          return (
                            <motion.button
                              key={piece.id}
                              type="button"
                              initial={{ scale: 0, opacity: 0 }}
                              animate={{ scale: 1, opacity: 1 }}
                              transition={{
                                delay: 0.14 + pIdx * 0.06,
                                type: 'spring',
                                stiffness: 320,
                                damping: 22,
                              }}
                              onClick={(e) => {
                                e.stopPropagation();
                                setActivePieceId(piece.id);
                              }}
                              aria-label={`Inspect ${piece.name}`}
                              style={{
                                left: `${piece.hotspotX}%`,
                                top: `${piece.hotspotY}%`,
                              }}
                              className={`absolute -translate-x-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold transition-transform duration-200 cursor-pointer ${
                                isHotspotActive
                                  ? 'bg-[#111111] text-[#F5E2B3] scale-115 shadow-lg ring-4 ring-[#F5E4B8]/90'
                                  : 'bg-[#FFFDF7]/92 text-[#111111] hover:scale-110 shadow-md ring-2 ring-[#D9AF52]/70'
                              }`}
                            >
                              {isHotspotActive && (
                                <motion.span
                                  aria-hidden="true"
                                  animate={{
                                    scale: [1, 1.55],
                                    opacity: [0.65, 0],
                                  }}
                                  transition={{
                                    repeat: Infinity,
                                    duration: 1.6,
                                    ease: 'easeOut',
                                  }}
                                  className="absolute inset-0 rounded-full border-2 border-[#C9A34E]"
                                />
                              )}
                              <span className="relative z-10">{pIdx + 1}</span>
                            </motion.button>
                          );
                        })}
                    </motion.div>
                  );
                }

                // Default Lineup: All 5 Silhouettes Standing Together on the Stage
                const ensembleSum = look.pieces.reduce(
                  (acc, p) => acc + p.price,
                  0
                );

                return (
                  <motion.button
                    key={look.id}
                    layoutId={`look-frame-${look.id}`}
                    type="button"
                    onClick={() => handleSelectLook(idx)}
                    whileHover={{ y: -8, scale: 1.02 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className={`group relative text-left bg-[#FFFDF7]/90 border border-[#E4D3A9] hover:border-[#C9A34E] rounded-2xl overflow-hidden shadow-xs hover:shadow-xl cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C9A34E] ${
                      isOtherFocused ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    <div className="relative aspect-[3/4.1] w-full overflow-hidden bg-[#EFE4C7]">
                      <Image
                        src={look.image}
                        alt={`${look.name} silk saree lookbook portrait`}
                        fill
                        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                        referrerPolicy="no-referrer"
                        style={
                          look.imageFilter
                            ? { filter: look.imageFilter }
                            : undefined
                        }
                        className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/55 via-black/15 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
                        <span className="text-xs font-medium text-white">
                          Tap to inspect {look.pieces.length} pieces
                        </span>
                      </div>
                    </div>
                    <div className="p-3.5 sm:p-4">
                      <p className="text-xs text-[#6B5D45] truncate">
                        {look.mood} · {look.pieces.length} pieces
                      </p>
                      <h3 className="mt-0.5 font-serif text-xl font-semibold text-[#111111] group-hover:text-[#9A721E] transition-colors truncate">
                        {look.name}
                      </h3>
                      <p className="mt-1 text-sm font-medium text-[#524634] tabular-nums">
                        {FORMAT_INR(ensembleSum)}
                      </p>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>

          {/* Right Styled Pieces Breakdown Panel Sliding Smoothly Into Place */}
          <AnimatePresence mode="wait">
            {selectedLook && (
              <motion.div
                key={selectedLook.id}
                initial={{ opacity: 0, x: 28 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 24 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-20 w-full lg:w-[42%] bg-[#FFFDF7] border border-[#E4D3A9] rounded-2xl p-6 sm:p-7 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="text-xs text-[#6B5D45] flex items-center gap-2">
                    <span>{selectedLook.mood}</span>
                    <span aria-hidden="true">·</span>
                    <span>{selectedLook.origin}</span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#111111]">
                    {selectedLook.name}
                  </h3>
                  <p className="mt-2 text-sm text-[#524634] leading-relaxed">
                    {selectedLook.description}
                  </p>

                  {/* Staggered Styled Pieces List */}
                  <div className="mt-5 divide-y divide-[#EFE4C7]">
                    {selectedLook.pieces.map((piece, idx) => {
                      const isActive = activePieceId === piece.id;
                      const isJustAdded = recentlyAddedId === piece.id;
                      return (
                        <motion.div
                          key={piece.id}
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.08 + idx * 0.05 }}
                          onMouseEnter={() => setActivePieceId(piece.id)}
                          className={`py-3.5 flex items-center justify-between gap-3 transition-colors rounded-lg px-2 -mx-2 ${
                            isActive ? 'bg-[#F5E9CC]/70' : ''
                          }`}
                        >
                          <div className="flex items-start gap-3 min-w-0">
                            <span
                              className={`mt-0.5 w-6 h-6 rounded-full text-xs font-semibold flex items-center justify-center shrink-0 transition-colors ${
                                isActive
                                  ? 'bg-[#111111] text-[#F5E2B3]'
                                  : 'bg-[#EFE0BA] text-[#524634]'
                              }`}
                            >
                              {idx + 1}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span
                                  className="w-3 h-3 rounded-full border border-black/15 shrink-0"
                                  style={{ backgroundColor: piece.swatchColor }}
                                  aria-hidden="true"
                                />
                                <p className="text-sm font-semibold text-[#111111] truncate">
                                  {piece.name}
                                </p>
                              </div>
                              <p className="mt-0.5 text-xs text-[#6B5D45]">
                                {piece.category} · {piece.detail}
                              </p>
                            </div>
                          </div>

                          <div className="flex items-center gap-2.5 shrink-0">
                            <span className="text-sm font-semibold text-[#111111] tabular-nums">
                              {FORMAT_INR(piece.price)}
                            </span>
                            <button
                              type="button"
                              onClick={() => handleAddPiece(selectedLook, piece)}
                              className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs font-medium rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                                isJustAdded
                                  ? 'bg-[#E8CC8A] text-[#111111]'
                                  : 'bg-[#F4E9CF] text-[#111111] hover:bg-[#111111] hover:text-[#F5E2B3]'
                              }`}
                            >
                              {isJustAdded ? (
                                <>
                                  <Check
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Added</span>
                                </>
                              ) : (
                                <>
                                  <Plus
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Add</span>
                                </>
                              )}
                            </button>
                          </div>
                        </motion.div>
                      );
                    })}
                  </div>
                </div>

                {/* Complete Look Total & CTA */}
                <div className="mt-6 pt-5 border-t border-[#E4D3A9] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#6B5D45]">Complete Styled Look</p>
                    <p className="text-xl font-semibold text-[#111111] tabular-nums">
                      {FORMAT_INR(totalLookPrice)}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleAddCompleteLook(selectedLook)}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium text-[#F5E2B3] bg-[#111111] hover:bg-[#262119] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {recentlyAddedId === selectedLook.id ? (
                      <>
                        <Check className="w-4 h-4" aria-hidden="true" />
                        <span>Look Added to Bag</span>
                      </>
                    ) : (
                      <>
                        <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                        <span>Add Complete Look</span>
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
