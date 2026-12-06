'use client';

import { useEffect, useRef, useState } from 'react';
import { Check, RotateCcw, ShoppingBag, X } from 'lucide-react';
import {
  FORMAT_INR,
  LOOM_SILK_OPTIONS,
  type CartItem,
  type LoomSilkOption,
} from '@/lib/boutique-data';

interface ThreeSilksLoomSectionProps {
  onAddToCart: (item: Omit<CartItem, 'quantity'>) => void;
}

interface ZariMote {
  phase: number;
  speed: number;
  offsetY: number;
  size: number;
  alpha: number;
}

// Color interpolation helper for realistic 3D silk twist lighting
function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const n = parseInt(clean, 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
}

function blendColor(
  c1: [number, number, number],
  c2: [number, number, number],
  t: number
): string {
  const clamped = Math.max(0, Math.min(1, t));
  const r = Math.round(c1[0] + (c2[0] - c1[0]) * clamped);
  const g = Math.round(c1[1] + (c2[1] - c1[1]) * clamped);
  const b = Math.round(c1[2] + (c2[2] - c1[2]) * clamped);
  return `rgb(${r}, ${g}, ${b})`;
}

export default function ThreeSilksLoomSection({
  onAddToCart,
}: ThreeSilksLoomSectionProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [hoveredOption, setHoveredOption] = useState<LoomSilkOption | null>(
    null
  );
  const [addedCustom, setAddedCustom] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const selectedSilksRef = useRef<(LoomSilkOption | null)[]>([
    null,
    null,
    null,
  ]);
  const shuttleRef = useRef<number[]>([0, 0, 0]);
  const braidProgressRef = useRef<number>(0);

  const selectedSilks: (LoomSilkOption | null)[] = [0, 1, 2].map((slot) => {
    const id = selectedIds[slot];
    return LOOM_SILK_OPTIONS.find((opt) => opt.id === id) ?? null;
  });

  const selectedKey = selectedIds.join('|');

  useEffect(() => {
    const ids = selectedKey ? selectedKey.split('|') : [];
    const prev = selectedSilksRef.current;
    const next = [0, 1, 2].map((slot) => {
      const id = ids[slot];
      return LOOM_SILK_OPTIONS.find((opt) => opt.id === id) ?? null;
    });
    // Reset shuttle sweep whenever a slot gets a brand new silk
    for (let i = 0; i < 3; i++) {
      if (next[i] && prev[i]?.id !== next[i]?.id) {
        shuttleRef.current[i] = 0.04;
      } else if (!next[i]) {
        shuttleRef.current[i] = 0;
      }
    }
    selectedSilksRef.current = next;
  }, [selectedKey]);

  const totalPrice = selectedSilks.reduce(
    (sum, silk) => sum + (silk ? silk.price : 0),
    0
  );
  const isComplete = selectedIds.length === 3;

  const handleToggleSwatch = (option: LoomSilkOption) => {
    setSelectedIds((prev) => {
      if (prev.includes(option.id)) {
        return prev.filter((id) => id !== option.id);
      }
      if (prev.length >= 3) {
        return [prev[0], prev[1], option.id];
      }
      return [...prev, option.id];
    });
  };

  const handleRemoveSlot = (slotIdx: number) => {
    setSelectedIds((prev) => prev.filter((_, idx) => idx !== slotIdx));
  };

  const handleReset = () => {
    setSelectedIds([]);
  };

  const handleAddCustomWeave = () => {
    if (!isComplete) return;
    const names = selectedSilks
      .filter((s): s is LoomSilkOption => Boolean(s))
      .map((s) => s.name);
    const firstSilk = selectedSilks[0];

    onAddToCart({
      id: `custom-weave-${selectedIds.join('-')}`,
      name: 'Bespoke Three-Silk Weave',
      subtitle: names.join(' + '),
      price: totalPrice,
      category: 'Custom Loom',
      accentColor: firstSilk?.primaryHex ?? '#8E172E',
    });

    setAddedCustom(true);
    window.setTimeout(() => setAddedCustom(false), 1800);
  };

  // High-Graphics Photorealistic 3D Twisting & Interlaced Silk Ribbon Loom Engine
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    // Luminous floating zari dust motes
    const motes: ZariMote[] = Array.from({ length: 34 }, (_, idx) => ({
      phase: (idx / 34) * Math.PI * 2,
      speed: 0.12 + (idx % 5) * 0.04,
      offsetY: ((idx % 7) - 3) * 14,
      size: 1.2 + (idx % 3) * 0.85,
      alpha: 0.28 + (idx % 4) * 0.14,
    }));

    let rafId = 0;
    let time = 0;
    const CANVAS_HEIGHT = 300;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = parent.clientWidth;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(CANVAS_HEIGHT * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${CANVAS_HEIGHT}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const samplePoint = (
      x: number,
      width: number,
      slotIdx: number,
      braid: number,
      t: number
    ) => {
      const normX = x / width;
      const centerY = CANVAS_HEIGHT * 0.5;
      const spreadY = (slotIdx - 1) * (66 - braid * 52);
      const phase = slotIdx * ((Math.PI * 2) / 3);

      // Gentle S-curve when separate; tight helical 3-strand braid when united!
      const waveFreq = 0.0046 + braid * 0.0028;
      const amp = 24 + braid * 22;
      const primaryY = Math.sin(x * waveFreq + phase - t * 1.15) * amp;
      const secondaryY =
        Math.cos(x * 0.0028 - phase + t * 0.7) * (10 - braid * 4);

      // Local Z-depth used for authentic over-under interlaced braiding
      const zDepth = Math.cos(x * waveFreq + phase - t * 1.15);

      // 3D ribbon twist rotation around horizontal axis
      const twistAngle = x * 0.0072 + phase * 1.4 - t * 1.35;
      const twistCos = Math.cos(twistAngle);

      // Taper slightly at far left/right edges for sculptural ribbon flow
      const edgeEnv = 0.72 + 0.28 * Math.sin(normX * Math.PI);

      return {
        y: centerY + spreadY + primaryY + secondaryY,
        z: zDepth,
        twistCos,
        edgeEnv,
      };
    };

    const drawWarpHairline = (
      width: number,
      slotIdx: number,
      braid: number,
      t: number,
      startRatio: number
    ) => {
      const steps = 80;
      const startIdx = Math.floor(startRatio * steps);
      if (startIdx >= steps) return;

      ctx.beginPath();
      for (let i = startIdx; i <= steps; i++) {
        const x = (i / steps) * width;
        const pt = samplePoint(x, width, slotIdx, braid, t);
        if (i === startIdx) ctx.moveTo(x, pt.y);
        else ctx.lineTo(x, pt.y);
      }
      ctx.strokeStyle = 'rgba(130, 114, 98, 0.34)';
      ctx.lineWidth = 1.25;
      ctx.stroke();
    };

    const render = () => {
      const parent = canvas.parentElement;
      const width = parent ? parent.clientWidth : 960;

      ctx.clearRect(0, 0, width, CANVAS_HEIGHT);

      const silks = selectedSilksRef.current;
      const allThree = Boolean(silks[0] && silks[1] && silks[2]);

      for (let i = 0; i < 3; i++) {
        if (silks[i]) {
          shuttleRef.current[i] = Math.min(1, shuttleRef.current[i] + 0.032);
        } else {
          shuttleRef.current[i] = 0;
        }
      }

      const braidTarget = allThree ? 1 : 0;
      braidProgressRef.current +=
        (braidTarget - braidProgressRef.current) * 0.048;
      const braid = braidProgressRef.current;

      if (!prefersReduced) {
        time += 0.017;
      }

      // 1. Draw subtle ambient warm loom glow behind ribbons when any silk is woven
      const activeCount = silks.filter(Boolean).length;
      if (activeCount > 0) {
        const glowGrad = ctx.createRadialGradient(
          width * 0.5,
          CANVAS_HEIGHT * 0.5,
          20,
          width * 0.5,
          CANVAS_HEIGHT * 0.5,
          width * 0.48
        );
        glowGrad.addColorStop(
          0,
          `rgba(224, 178, 88, ${0.08 + braid * 0.1})`
        );
        glowGrad.addColorStop(1, 'rgba(250, 248, 245, 0)');
        ctx.fillStyle = glowGrad;
        ctx.fillRect(0, 0, width, CANVAS_HEIGHT);
      }

      // 2. Draw remaining unwoven warp hairlines
      for (let slot = 0; slot < 3; slot++) {
        const sweep = shuttleRef.current[slot];
        drawWarpHairline(width, slot, braid, time, silks[slot] ? sweep : 0);
      }

      // 3. Segment-by-Segment Z-Sorted 3D Twisting Silk Ribbons (Authentic Over/Under Weave!)
      const SEGMENTS = 128;
      const dx = width / SEGMENTS;
      const parsedColors = silks.map((s) =>
        s
          ? {
              primary: hexToRgb(s.primaryHex),
              secondary: hexToRgb(s.secondaryHex),
              zari: hexToRgb(s.zariHex),
              dark: [28, 16, 14] as [number, number, number],
              spec: [255, 248, 228] as [number, number, number],
            }
          : null
      );

      for (let i = 0; i < SEGMENTS; i++) {
        const x0 = i * dx;
        const x1 = (i + 1) * dx + 0.8; // slight overlap avoids subpixel seams
        const segRatio = i / SEGMENTS;

        // Collect active ribbons for this X slice and sort back-to-front by Z depth
        const sliceItems: { slot: number; z: number }[] = [];
        for (let slot = 0; slot < 3; slot++) {
          const silk = silks[slot];
          if (!silk) continue;
          if (segRatio > shuttleRef.current[slot]) continue;
          const mid = samplePoint((x0 + x1) * 0.5, width, slot, braid, time);
          sliceItems.push({ slot, z: mid.z });
        }

        sliceItems.sort((a, b) => a.z - b.z);

        for (const item of sliceItems) {
          const slot = item.slot;
          const silk = silks[slot]!;
          const palette = parsedColors[slot]!;

          const p0 = samplePoint(x0, width, slot, braid, time);
          const p1 = samplePoint(x1, width, slot, braid, time);

          // Smoothly taper tail right behind the flying shuttle head
          const shuttleLead = Math.min(
            1,
            Math.max(0.15, (shuttleRef.current[slot] - segRatio) * 14)
          );

          const baseHalf = 26 * shuttleLead;
          const h0 =
            baseHalf * p0.edgeEnv * (0.22 + 0.78 * Math.abs(p0.twistCos));
          const h1 =
            baseHalf * p1.edgeEnv * (0.22 + 0.78 * Math.abs(p1.twistCos));

          // Compute realistic directional studio lighting from twist surface normal + Z depth
          const frontFacing = p0.twistCos >= 0;
          const lightIntensity = Math.abs(p0.twistCos);
          const depthShade = 0.65 + 0.35 * ((p0.z + 1) * 0.5);

          // Satin vertical gradient across ribbon cross-section
          const segGrad = ctx.createLinearGradient(
            x0,
            p0.y - h0,
            x0,
            p0.y + h0
          );

          if (frontFacing) {
            const topCol = blendColor(
              palette.secondary,
              palette.primary,
              0.55 * depthShade
            );
            const midHighlight = blendColor(
              palette.primary,
              palette.spec,
              0.24 + lightIntensity * 0.34
            );
            const botCol = blendColor(
              palette.secondary,
              palette.dark,
              0.28 + (1 - depthShade) * 0.25
            );
            segGrad.addColorStop(0, topCol);
            segGrad.addColorStop(0.36, midHighlight);
            segGrad.addColorStop(0.72, blendColor(palette.primary, palette.secondary, 0.25));
            segGrad.addColorStop(1, botCol);
          } else {
            // Shaded underside of twisting silk ribbon
            const underTop = blendColor(palette.secondary, palette.dark, 0.35);
            const underMid = blendColor(
              palette.secondary,
              palette.zari,
              0.16 + lightIntensity * 0.2
            );
            const underBot = blendColor(palette.dark, palette.secondary, 0.3);
            segGrad.addColorStop(0, underTop);
            segGrad.addColorStop(0.5, underMid);
            segGrad.addColorStop(1, underBot);
          }

          // Fill Silk Ribbon Quad
          ctx.beginPath();
          ctx.moveTo(x0, p0.y - h0);
          ctx.lineTo(x1, p1.y - h1);
          ctx.lineTo(x1, p1.y + h1);
          ctx.lineTo(x0, p0.y + h0);
          ctx.closePath();
          ctx.fillStyle = segGrad;
          ctx.fill();

          // Woven Textile Pattern (Checks, Brocade, Korvai, or Tissue Zari Threads)
          if (h0 > 7) {
            if (silk.pattern === 'checks' && i % 3 === 0) {
              ctx.beginPath();
              ctx.moveTo(x0, p0.y - h0 * 0.85);
              ctx.lineTo(x0, p0.y + h0 * 0.85);
              ctx.strokeStyle = silk.zariHex;
              ctx.globalAlpha = 0.42 * lightIntensity;
              ctx.lineWidth = 1.1;
              ctx.stroke();
            } else if (silk.pattern === 'brocade' && i % 4 === 0) {
              ctx.fillStyle = silk.zariHex;
              ctx.globalAlpha = 0.55 * lightIntensity;
              ctx.beginPath();
              ctx.arc(x0 + dx * 0.5, p0.y, Math.max(1.2, h0 * 0.14), 0, Math.PI * 2);
              ctx.fill();
            } else if (silk.pattern === 'tissue' && i % 2 === 0) {
              ctx.beginPath();
              ctx.moveTo(x0, p0.y - h0 * 0.4);
              ctx.lineTo(x1, p1.y + h1 * 0.4);
              ctx.strokeStyle = '#FFF3C4';
              ctx.globalAlpha = 0.35 * lightIntensity;
              ctx.lineWidth = 0.9;
              ctx.stroke();
            } else if (
              (silk.pattern === 'korvai' || silk.pattern === 'temple') &&
              i % 3 === 0
            ) {
              ctx.beginPath();
              ctx.moveTo(x0, p0.y - h0 * 0.72);
              ctx.lineTo(x1, p1.y - h1 * 0.72);
              ctx.moveTo(x0, p0.y + h0 * 0.72);
              ctx.lineTo(x1, p1.y + h1 * 0.72);
              ctx.strokeStyle = silk.zariHex;
              ctx.globalAlpha = 0.45 * depthShade;
              ctx.lineWidth = 1.2;
              ctx.stroke();
            }
          }

          // Pure Gold Zari Selvage Trim Along Top & Bottom Edges
          ctx.globalAlpha = 0.72 * depthShade + 0.15;
          ctx.strokeStyle = silk.zariHex;
          ctx.lineWidth = 1.45;
          ctx.beginPath();
          ctx.moveTo(x0, p0.y - h0);
          ctx.lineTo(x1, p1.y - h1);
          ctx.moveTo(x0, p0.y + h0);
          ctx.lineTo(x1, p1.y + h1);
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }

      // 4. Flying Golden Weaving Shuttle Sparkle Head while a thread is weaving across
      for (let slot = 0; slot < 3; slot++) {
        const sweep = shuttleRef.current[slot];
        if (silks[slot] && sweep > 0.02 && sweep < 0.99) {
          const sx = sweep * width;
          const pt = samplePoint(sx, width, slot, braid, time);
          const halo = ctx.createRadialGradient(sx, pt.y, 1, sx, pt.y, 24);
          halo.addColorStop(0, 'rgba(255, 242, 185, 0.95)');
          halo.addColorStop(0.4, 'rgba(218, 165, 64, 0.55)');
          halo.addColorStop(1, 'rgba(218, 165, 64, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(sx, pt.y, 24, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // 5. Floating Luminous Gold Zari Motes when all 3 silks braid together
      if (braid > 0.15) {
        for (const m of motes) {
          const progressX = ((m.phase / (Math.PI * 2)) + time * m.speed) % 1;
          const mx = progressX * width;
          const waveY =
            CANVAS_HEIGHT * 0.5 +
            Math.sin(mx * 0.006 + m.phase - time) * 28 +
            m.offsetY;
          const shimmer = 0.55 + 0.45 * Math.sin(time * 3.5 + m.phase * 4);
          ctx.fillStyle = `rgba(235, 192, 92, ${m.alpha * braid * shimmer})`;
          ctx.beginPath();
          ctx.arc(mx, waveY, m.size, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = window.requestAnimationFrame(render);
      }
    };

    render();

    return () => {
      window.removeEventListener('resize', resize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      id="the-loom"
      className="py-20 sm:py-28 bg-[#FAF8F5] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Interactive Loom Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <p className="text-sm font-medium text-[#6B625A]">
              Bespoke Atelier Loom
            </p>
            {selectedIds.length > 0 && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#8E172E] hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset Loom</span>
              </button>
            )}
          </div>

          <div className="text-left sm:text-right">
            <p className="text-xs text-[#6B625A]">
              {isComplete ? 'Woven as one · Bespoke Quote' : 'Live Loom Estimate'}
            </p>
            <p className="font-serif text-3xl font-semibold text-[#1A1614] tabular-nums">
              {FORMAT_INR(totalPrice)}
            </p>
          </div>
        </div>

        {/* Center Title */}
        <div className="text-center max-w-2xl mx-auto mb-6">
          <h2 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium text-[#1A1614] tracking-tight">
            Three silks,{' '}
            <span className="italic text-[#8E172E]">one weave.</span>
          </h2>
          <p className="mt-2 text-sm sm:text-base text-[#5E564F]">
            {isComplete
              ? 'All three heritage threads are braided into one bespoke Kanjivaram commission.'
              : 'Tap any three heritage silk medallions below to launch the shuttle and watch them braid in 3D.'}
          </p>
        </div>
      </div>

      {/* Full-Width Live 3D Twisting Silk Ribbon Canvas */}
      <div className="relative w-full my-4 bg-gradient-to-b from-[#FAF8F5] via-[#F2ECE0]/80 to-[#FAF8F5]">
        <canvas
          ref={canvasRef}
          aria-label="Interactive three-silk 3D weave loom visualization"
          className="block w-full h-[300px]"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: 3 Thread Slots Legend */}
          <div className="lg:col-span-4 space-y-2.5">
            {[0, 1, 2].map((slotIdx) => {
              const silk = selectedSilks[slotIdx];
              return (
                <div
                  key={slotIdx}
                  className={`flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl border transition-colors ${
                    silk
                      ? 'bg-white border-[#DDD5C7] shadow-2xs'
                      : 'bg-transparent border-dashed border-[#D8D0C2]'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="text-xs font-semibold text-[#6B625A] tabular-nums">
                      {slotIdx + 1}.
                    </span>
                    {silk ? (
                      <>
                        <span
                          className="w-4 h-4 rounded-full shrink-0 border border-[#D9AF52]"
                          style={{
                            background: `linear-gradient(135deg, ${silk.primaryHex}, ${silk.zariHex})`,
                          }}
                          aria-hidden="true"
                        />
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#1A1614] truncate">
                            {silk.name}
                          </p>
                          <p className="text-xs text-[#6B625A] tabular-nums">
                            {silk.origin} · {FORMAT_INR(silk.price)}
                          </p>
                        </div>
                      </>
                    ) : (
                      <p className="text-sm italic text-[#8A8076]">
                        A thread, waiting
                      </p>
                    )}
                  </div>

                  {silk && (
                    <button
                      type="button"
                      onClick={() => handleRemoveSlot(slotIdx)}
                      aria-label={`Remove ${silk.name} from thread ${slotIdx + 1}`}
                      className="w-7 h-7 rounded-full text-[#6B625A] hover:text-[#8E172E] hover:bg-[#F5EFE6] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              );
            })}
          </div>

          {/* Center & Right: Woven Silk Swatch Palette & Commission Action */}
          <div className="lg:col-span-8 flex flex-col items-center lg:items-start">
            <div className="flex items-center justify-between w-full mb-3">
              <p className="text-sm font-medium text-[#1A1614]">
                {hoveredOption
                  ? `${hoveredOption.name} — ${FORMAT_INR(hoveredOption.price)}`
                  : isComplete
                    ? 'Woven as one · Ready to commission'
                    : 'Choose a silk to weave it in'}
              </p>
              <span className="text-xs text-[#6B625A] tabular-nums">
                {selectedIds.length} / 3 threads
              </span>
            </div>

            {/* Circular Woven Fabric Medallions */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              {LOOM_SILK_OPTIONS.map((option) => {
                const slotIndex = selectedIds.indexOf(option.id);
                const isSelected = slotIndex !== -1;

                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => handleToggleSwatch(option)}
                    onMouseEnter={() => setHoveredOption(option)}
                    onMouseLeave={() => setHoveredOption(null)}
                    aria-label={`${isSelected ? 'Remove' : 'Select'} ${option.name}, ${FORMAT_INR(option.price)}`}
                    aria-pressed={isSelected}
                    className={`group relative w-12 h-12 sm:w-14 sm:h-14 rounded-full p-1 transition-transform duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8E172E] ${
                      isSelected
                        ? 'scale-110 ring-2 ring-[#8E172E] ring-offset-2 ring-offset-[#FAF8F5]'
                        : 'hover:scale-105 ring-1 ring-[#D4CCB8]'
                    }`}
                  >
                    <span
                      className="block w-full h-full rounded-full overflow-hidden shadow-inner relative"
                      style={{
                        background: `repeating-linear-gradient(45deg, ${option.primaryHex} 0px, ${option.primaryHex} 6px, ${option.secondaryHex} 6px, ${option.secondaryHex} 9px, ${option.zariHex} 9px, ${option.zariHex} 10.5px)`,
                      }}
                    >
                      {isSelected && (
                        <span className="absolute inset-0 bg-black/35 flex items-center justify-center text-white text-xs font-bold tabular-nums">
                          {slotIndex + 1}
                        </span>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <p className="mt-3 text-xs text-[#6B625A] min-h-[18px]">
              {hoveredOption
                ? hoveredOption.description
                : 'Select three threads to combine warp, weft, and zari border into one custom loom order.'}
            </p>

            {/* Primary Commission Button */}
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                disabled={!isComplete}
                onClick={handleAddCustomWeave}
                className={`inline-flex items-center gap-2.5 px-7 py-3.5 text-sm font-medium rounded-full transition-colors whitespace-nowrap shrink-0 ${
                  isComplete
                    ? 'bg-[#8E172E] hover:bg-[#731124] text-white cursor-pointer shadow-md'
                    : 'bg-[#E5DFD5] text-[#8A8076] cursor-not-allowed'
                }`}
              >
                {addedCustom ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>Custom Weave Added to Bag</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                    <span>
                      {isComplete
                        ? `Add Custom Weave · ${FORMAT_INR(totalPrice)}`
                        : `Select ${3 - selectedIds.length} More Silk${
                            3 - selectedIds.length === 1 ? '' : 's'
                          }`}
                    </span>
                  </>
                )}
              </button>

              {!isComplete && (
                <button
                  type="button"
                  onClick={() =>
                    setSelectedIds([
                      LOOM_SILK_OPTIONS[0].id,
                      LOOM_SILK_OPTIONS[1].id,
                      LOOM_SILK_OPTIONS[2].id,
                    ])
                  }
                  className="text-sm font-medium text-[#8E172E] hover:underline cursor-pointer"
                >
                  Try Signature Trio
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
