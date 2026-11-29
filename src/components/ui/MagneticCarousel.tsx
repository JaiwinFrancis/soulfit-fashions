"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export interface CarouselItem {
  id?: string;
  src: string;
  title?: string;
  category?: string;
  price?: number;
  salePrice?: number | null;
  href?: string;
}

interface MagneticCarouselProps {
  items: CarouselItem[];
  collapsedWidth?: number;
  hoverWidth?: number;
  collapsedHeight?: number;
  hoverHeight?: number;
  openSize?: number;
  gap?: number;
  influence?: number;
  blur?: number;
  className?: string;
}

export default function MagneticCarousel({
  items,
  collapsedWidth = 100,
  hoverWidth = 200,
  collapsedHeight = 360,
  hoverHeight = 420,
  openSize = 520,
  gap = 14,
  influence = 200,
  blur = 3,
  className = "",
}: MagneticCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [factors, setFactors] = useState<number[]>(() => items.map(() => 0));
  const [open, setOpen] = useState<number | null>(null);
  const [closing, setClosing] = useState(false);

  const targetRef = useRef<number[]>(items.map(() => 0));
  const curRef = useRef<number[]>(items.map(() => 0));
  const loopRef = useRef(0);
  const closeTimer = useRef<any>(0);

  useEffect(() => {
    targetRef.current = items.map(() => 0);
    curRef.current = items.map(() => 0);
    setFactors(items.map(() => 0));
  }, [items.length]);

  useEffect(() => {
    return () => {
      cancelAnimationFrame(loopRef.current);
      clearTimeout(closeTimer.current);
    };
  }, []);

  const startLoop = () => {
    if (loopRef.current) return;
    const step = () => {
      const tgt = targetRef.current;
      const cur = curRef.current;
      let moving = false;
      for (let i = 0; i < cur.length; i++) {
        const d = (tgt[i] ?? 0) - cur[i];
        if (Math.abs(d) > 0.001) {
          cur[i] += d * 0.2; // smooth lerp
          moving = true;
        } else {
          cur[i] = tgt[i] ?? 0;
        }
      }
      setFactors([...cur]);
      loopRef.current = moving ? requestAnimationFrame(step) : 0;
    };
    loopRef.current = requestAnimationFrame(step);
  };

  const setTargetFromCursor = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const cx = clientX - rect.left;
    const n = items.length;
    const totalBase = n * collapsedWidth + (n - 1) * gap;
    const startX = (rect.width - totalBase) / 2;
    targetRef.current = items.map((_, i) => {
      const center = startX + i * (collapsedWidth + gap) + collapsedWidth / 2;
      const dist = Math.abs(cx - center);
      const f = Math.max(0, 1 - dist / influence);
      return f * f * (3 - 2 * f); // smoothstep falloff
    });
    startLoop();
  };

  const onMove = (e: React.MouseEvent) => {
    if (open !== null) return;
    setTargetFromCursor(e.clientX);
  };

  const onLeave = () => {
    if (open !== null) return;
    targetRef.current = items.map(() => 0);
    startLoop();
  };

  const close = () => {
    targetRef.current = items.map(() => 0);
    curRef.current = items.map(() => 0);
    setFactors(items.map(() => 0));
    setClosing(true);
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setClosing(false), 300);
    setOpen(null);
  };

  const sizeFor = (i: number) => {
    if (open !== null) {
      return i === open
        ? { width: openSize, height: openSize }
        : { width: collapsedWidth, height: collapsedHeight };
    }
    const f = factors[i] ?? 0;
    return {
      width: collapsedWidth + (hoverWidth - collapsedWidth) * f,
      height: collapsedHeight,
    };
  };

  const openEase = `width 0.35s cubic-bezier(0.44, 0, 0.56, 1), height 0.35s cubic-bezier(0.44, 0, 0.56, 1), filter 0.35s cubic-bezier(0.44, 0, 0.56, 1), opacity 0.35s cubic-bezier(0.44, 0, 0.56, 1)`;
  const barTransition = open !== null || closing ? openEase : "none";

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-x-auto no-scrollbar flex items-center justify-start lg:justify-center ${className}`}
      style={{
        gap,
        minHeight: open !== null ? openSize : collapsedHeight,
        height: open !== null ? openSize : collapsedHeight,
      }}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
    >
      {/* Backdrop to close modal when clicking outside open card */}
      <div
        className="absolute inset-0 z-10"
        style={{
          pointerEvents: open !== null ? "auto" : "none",
        }}
        onClick={close}
      />

      {items.map((item, i) => {
        const { width, height } = sizeFor(i);
        const isOpen = open === i;
        const blurred = open !== null && !isOpen;
        const f = factors[i] ?? 0;

        return (
          <div
            key={item.id || i}
            onClick={(e) => {
              e.stopPropagation();
              if (isOpen) close();
              else setOpen(i);
            }}
            className="group relative flex-none rounded-xl overflow-hidden cursor-pointer shadow-lg select-none border border-[#D6B46A]/20 transition-all"
            style={{
              width,
              height,
              transition: barTransition,
              willChange: "width, height",
              zIndex: isOpen ? 30 : 20,
              filter: blurred ? `blur(${blur}px)` : "none",
              opacity: blurred ? 0.45 : 1,
              backgroundColor: "#161616",
              backgroundImage: `url(${item.src})`,
              backgroundSize: "cover",
              backgroundPosition: "center top",
              backgroundRepeat: "no-repeat",
            }}
          >
            {/* Dark gradient overlay for readability */}
            <div className={`absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent transition-opacity duration-300 ${isOpen || f > 0.3 ? "opacity-95" : "opacity-60"}`} />

            {/* Accent Border Sheen */}
            <div className={`absolute inset-0 border rounded-xl pointer-events-none transition-colors duration-300 ${isOpen ? "border-[#D6B46A] shadow-[0_0_25px_rgba(214,180,106,0.3)]" : "border-[#D6B46A]/10 group-hover:border-[#D6B46A]/40"}`} />

            {/* Product Details Tag on Hover / Magnify */}
            <div
              className={`absolute bottom-0 inset-x-0 p-4 flex flex-col justify-end transition-opacity duration-300 ${
                isOpen || f > 0.35 ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2 pointer-events-none"
              }`}
            >
              {item.category && (
                <span className="text-[10px] font-body uppercase tracking-[0.2em] text-[#D6B46A] font-medium line-clamp-1">
                  {item.category}
                </span>
              )}
              {item.title && (
                <h4 className="font-heading text-sm sm:text-base text-[#F8F5EF] line-clamp-1 font-semibold mt-0.5">
                  {item.title}
                </h4>
              )}

              {item.price !== undefined && (
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-medium text-xs sm:text-sm text-[#D6B46A]">
                    {formatPrice(item.salePrice ?? item.price)}
                  </span>
                  {item.salePrice && (
                    <span className="text-[11px] text-[#A09080] line-through">
                      {formatPrice(item.price)}
                    </span>
                  )}
                </div>
              )}

              {/* View product link when card is opened */}
              {isOpen && item.href && (
                <div className="mt-3 pt-3 border-t border-[#D6B46A]/20 flex items-center justify-between">
                  <Link
                    href={item.href}
                    onClick={(e) => e.stopPropagation()}
                    className="btn-gold px-4 py-2 rounded-full text-xs font-medium inline-flex items-center gap-1.5 shadow-[0_2px_12px_rgba(214,180,106,0.3)] hover:scale-105 transition-transform"
                  >
                    View Product <ArrowUpRight size={14} />
                  </Link>
                  <span className="text-[11px] text-[#A09080]">Click to close</span>
                </div>
              )}
            </div>

            {/* Collapsed subtle tag */}
            {!isOpen && f <= 0.35 && item.title && (
              <div className="absolute bottom-3 inset-x-2 text-center pointer-events-none">
                <span className="text-[10px] font-heading text-[#F8F5EF]/80 line-clamp-1 px-1 bg-black/40 rounded backdrop-blur-xs">
                  {item.title}
                </span>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
