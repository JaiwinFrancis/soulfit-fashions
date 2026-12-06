'use client';

import { useMemo, useState } from 'react';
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
 * High-detail atelier textile renderer:
 * - Sculpted lacquered wood hangers with woodgrain, shoulder notches & chrome swivel nuts
 * - Woven mulberry silk micro-slub texture & multi-fold 3D drapery shading
 * - Authentic Kanjivaram Rudraksha + temple gopuram + brocade zari borders + hand-knotted tassels
 * - 11-pleat box-pleated half sarees with sheer zari-trimmed voni drapes
 * - Maggam / Aari hand-beaded bridal necklines, princess seams, armhole creases & cuff embroidery
 */
function StudioHangingGarment({
  garment,
  isFront,
}: {
  garment: RailGarment;
  isFront: boolean;
}) {
  const uid = garment.id.replace(/[^a-zA-Z0-9]/g, '');
  const secondary = garment.secondaryColor ?? garment.borderColor;

  return (
    <svg
      viewBox="0 0 210 318"
      className={`w-full h-auto overflow-visible transition-all duration-300 ${
        isFront
          ? 'drop-shadow-[0_26px_30px_rgba(18,16,20,0.24)]'
          : 'drop-shadow-[0_12px_16px_rgba(18,16,20,0.16)]'
      }`}
      aria-hidden="true"
    >
      <defs>
        {/* Warm satin lacquered wooden hanger shading */}
        <linearGradient id={`hanger-${uid}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#DEB289" />
          <stop offset="38%" stopColor="#B88055" />
          <stop offset="78%" stopColor="#8A5733" />
          <stop offset="100%" stopColor="#5F391E" />
        </linearGradient>

        {/* Fine woven mulberry silk filament slub texture */}
        <pattern
          id={`slub-${uid}`}
          width="12"
          height="6"
          patternUnits="userSpaceOnUse"
        >
          <line
            x1="0"
            y1="1.5"
            x2="12"
            y2="1.5"
            stroke="#FFFFFF"
            strokeOpacity="0.09"
            strokeWidth="0.6"
          />
          <line
            x1="0"
            y1="4.5"
            x2="12"
            y2="4.5"
            stroke="#000000"
            strokeOpacity="0.06"
            strokeWidth="0.5"
          />
          <line
            x1="3"
            y1="0"
            x2="3"
            y2="6"
            stroke="#FFFFFF"
            strokeOpacity="0.05"
            strokeWidth="0.4"
          />
          <line
            x1="9"
            y1="0"
            x2="9"
            y2="6"
            stroke="#000000"
            strokeOpacity="0.04"
            strokeWidth="0.4"
          />
        </pattern>

        {/* Soft multi-pleat organic silk drapery lighting (9 deep folds) */}
        <linearGradient id={`pleats-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#000000" stopOpacity="0.32" />
          <stop offset="7%" stopColor="#FFFFFF" stopOpacity="0.24" />
          <stop offset="15%" stopColor="#000000" stopOpacity="0.26" />
          <stop offset="24%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="34%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0.36" />
          <stop offset="58%" stopColor="#000000" stopOpacity="0.26" />
          <stop offset="69%" stopColor="#FFFFFF" stopOpacity="0.28" />
          <stop offset="80%" stopColor="#000000" stopOpacity="0.25" />
          <stop offset="91%" stopColor="#FFFFFF" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.34" />
        </linearGradient>

        {/* 3D ghost-mannequin sculptural torso lighting for silk blouses */}
        <radialGradient id={`torso-${uid}`} cx="48%" cy="35%" r="60%">
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="46%" stopColor="#FFFFFF" stopOpacity="0.06" />
          <stop offset="82%" stopColor="#000000" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.42" />
        </radialGradient>

        {/* Rich antique pure 2G gold zari metallic luster */}
        <linearGradient id={`zari-${uid}`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#996D1F" />
          <stop offset="18%" stopColor={garment.zariColor} />
          <stop offset="44%" stopColor="#FFF4C2" />
          <stop offset="62%" stopColor={garment.zariColor} />
          <stop offset="84%" stopColor="#D6A43E" />
          <stop offset="100%" stopColor="#855D18" />
        </linearGradient>

        {/* Intricate Kanjivaram Diamond-Paisley Brocade Border Pattern */}
        <pattern
          id={`brocade-${uid}`}
          width="12"
          height="12"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M6 1 L11 6 L6 11 L1 6 Z"
            fill="none"
            stroke="#FFF2BC"
            strokeOpacity="0.65"
            strokeWidth="0.7"
          />
          <circle cx="6" cy="6" r="1.35" fill="#7D4F12" fillOpacity="0.5" />
          <circle cx="6" cy="6" r="0.65" fill="#FFF7D6" fillOpacity="0.9" />
        </pattern>

        {/* Madras multicolor plaid woven pattern with fine zari crossing threads */}
        <pattern
          id={`plaid-${uid}`}
          width="26"
          height="26"
          patternUnits="userSpaceOnUse"
        >
          <rect width="26" height="26" fill={garment.bodyColor} />
          <rect
            x="0"
            y="0"
            width="10"
            height="26"
            fill={secondary}
            fillOpacity="0.68"
          />
          <rect
            x="0"
            y="0"
            width="26"
            height="10"
            fill={secondary}
            fillOpacity="0.5"
          />
          <rect
            x="16"
            y="0"
            width="5"
            height="26"
            fill="#1D3F8A"
            fillOpacity="0.32"
          />
          <rect
            x="0"
            y="16"
            width="26"
            height="4"
            fill="#155C48"
            fillOpacity="0.26"
          />
          <line
            x1="10.5"
            y1="0"
            x2="10.5"
            y2="26"
            stroke={garment.zariColor}
            strokeOpacity="0.82"
            strokeWidth="1.1"
          />
          <line
            x1="0"
            y1="10.5"
            x2="26"
            y2="10.5"
            stroke={garment.zariColor}
            strokeOpacity="0.82"
            strokeWidth="1.1"
          />
          <line
            x1="23"
            y1="0"
            x2="23"
            y2="26"
            stroke="#FFF4CC"
            strokeOpacity="0.45"
            strokeWidth="0.6"
          />
          <line
            x1="0"
            y1="23"
            x2="26"
            y2="23"
            stroke="#FFF4CC"
            strokeOpacity="0.45"
            strokeWidth="0.6"
          />
        </pattern>

        {/* Crisp Koorainadu Gingham Checks with delicate double-zari hairline */}
        <pattern
          id={`checks-${uid}`}
          width="20"
          height="20"
          patternUnits="userSpaceOnUse"
        >
          <rect width="20" height="20" fill={garment.bodyColor} />
          <rect
            x="0"
            y="0"
            width="8.5"
            height="20"
            fill={secondary}
            fillOpacity="0.78"
          />
          <rect
            x="0"
            y="0"
            width="20"
            height="8.5"
            fill={secondary}
            fillOpacity="0.6"
          />
          <line
            x1="8.5"
            y1="0"
            x2="8.5"
            y2="20"
            stroke="#FFFFFF"
            strokeOpacity="0.52"
            strokeWidth="0.85"
          />
          <line
            x1="0"
            y1="8.5"
            x2="20"
            y2="8.5"
            stroke="#FFFFFF"
            strokeOpacity="0.52"
            strokeWidth="0.85"
          />
          <line
            x1="14"
            y1="0"
            x2="14"
            y2="20"
            stroke={garment.zariColor}
            strokeOpacity="0.45"
            strokeWidth="0.55"
          />
          <line
            x1="0"
            y1="14"
            x2="20"
            y2="14"
            stroke={garment.zariColor}
            strokeOpacity="0.45"
            strokeWidth="0.55"
          />
        </pattern>

        {/* Fine Traditional Kodi & Zari Stripes */}
        <pattern
          id={`stripes-${uid}`}
          width="24"
          height="15"
          patternUnits="userSpaceOnUse"
        >
          <rect width="24" height="15" fill={garment.bodyColor} />
          <rect
            x="0"
            y="3.5"
            width="24"
            height="3.2"
            fill={secondary}
            fillOpacity="0.68"
          />
          <rect
            x="0"
            y="8.2"
            width="24"
            height="1.6"
            fill="#3B6E3A"
            fillOpacity="0.58"
          />
          <line
            x1="0"
            y1="11.5"
            x2="24"
            y2="11.5"
            stroke="#FFF2BE"
            strokeOpacity="0.72"
            strokeWidth="0.85"
          />
        </pattern>

        {/* Clip paths for organic draped garments */}
        <clipPath id={`saree-clip-${uid}`}>
          <path d="M45 66 Q105 63 165 66 L174 256 Q155 262 137 254 Q118 264 102 256 Q82 265 64 255 Q48 261 35 253 Z" />
        </clipPath>
      </defs>

      {/* Chrome Swivel Hook + Threaded Brass Collar Nut */}
      <path
        d="M105 4 C105 -2, 115 -2, 115 7 C115 14, 105 16, 105 24 L105 31"
        fill="none"
        stroke="#8C939E"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M106 3 C108 0, 113 1, 113 7"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.05"
        strokeLinecap="round"
      />
      <rect
        x="101.5"
        y="29"
        width="7"
        height="3.6"
        rx="1.2"
        fill="#A4ABB5"
        stroke="#6B727D"
        strokeWidth="0.6"
      />

      {/* Sculpted Lacquered Wood Hanger with Shoulder Notches & Woodgrain */}
      <path
        d="M105 32 Q105 35 98 39 L53 56 Q50 59 47 58 L34 64 Q27 67 31 73 L179 73 Q183 67 176 64 L163 58 Q160 59 157 56 L112 39 Q105 35 105 32 Z"
        fill={`url(#hanger-${uid})`}
        stroke="#613B20"
        strokeWidth="0.85"
      />
      {/* Specular Wood Highlights & Fine Grain */}
      <path
        d="M101 37 L38 64 M109 37 L172 64"
        stroke="#F0D2B4"
        strokeOpacity="0.65"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
      <path
        d="M66 56 Q105 52 144 56 M46 66 Q105 63 164 66"
        stroke="#5E381E"
        strokeOpacity="0.28"
        strokeWidth="0.8"
        fill="none"
      />

      {/* =========================================================== */}
      {/* 1. SILK SAREE — Multi-Layered Organic Pleats & Kanjivaram   */}
      {/*    Rudraksha + Temple Gopuram + Brocade Border + Tassels    */}
      {/* =========================================================== */}
      {garment.category === 'Silk Sarees' && (
        <g>
          {/* Third Back Fold Layer (deepest soft edge) */}
          <path
            d="M52 70 L158 70 L170 272 Q144 278 118 273 Q88 280 58 273 Q46 275 41 268 Z"
            fill={garment.borderColor}
          />
          <path
            d="M52 70 L158 70 L170 272 Q144 278 118 273 Q88 280 58 273 Q46 275 41 268 Z"
            fill="#000000"
            fillOpacity="0.3"
          />

          {/* Second Middle Fold Layer peeking beneath front pleats */}
          <path
            d="M47 69 L163 69 L172 265 Q148 271 124 265 Q96 273 68 265 Q52 269 39 261 Z"
            fill={garment.borderColor}
          />
          <path
            d="M47 69 L163 69 L172 265 Q148 271 124 265 Q96 273 68 265 Q52 269 39 261 Z"
            fill={`url(#zari-${uid})`}
            opacity="0.38"
          />

          {/* Main Draped Silk Saree Front Pleats */}
          <g clipPath={`url(#saree-clip-${uid})`}>
            {/* Base Weave Color / Pattern */}
            <rect
              x="30"
              y="62"
              width="150"
              height="210"
              fill={
                garment.accentPattern === 'plaid'
                  ? `url(#plaid-${uid})`
                  : garment.accentPattern === 'checks'
                    ? `url(#checks-${uid})`
                    : garment.accentPattern === 'stripes'
                      ? `url(#stripes-${uid})`
                      : garment.bodyColor
              }
            />

            {/* Woven Mulberry Silk Filament Slub Grain */}
            <rect
              x="30"
              y="62"
              width="150"
              height="210"
              fill={`url(#slub-${uid})`}
            />

            {/* Delicate Offset Hand-Thrown Gold Chakra / Lotus Buttas */}
            {(garment.accentPattern === 'butta' ||
              garment.accentPattern === 'solid' ||
              garment.accentPattern === 'korvai') && (
              <g fill={garment.zariColor} fillOpacity="0.65">
                {[58, 86, 114, 142].map((cx, cIdx) =>
                  [90, 126, 162, 198].map((cy, rIdx) => {
                    const xOff = rIdx % 2 === 0 ? 0 : 14;
                    const x = cx + xOff;
                    return (
                      <g key={`${cIdx}-${rIdx}`}>
                        <path
                          d={`M${x} ${cy - 4.2} L${x + 3.2} ${cy} L${x} ${cy + 4.2} L${x - 3.2} ${cy} Z`}
                        />
                        <circle
                          cx={x}
                          cy={cy}
                          r="1"
                          fill="#FFF8DC"
                          fillOpacity="0.85"
                        />
                      </g>
                    );
                  })
                )}
              </g>
            )}

            {/* Vertical Contrast Korvai Zari Selvage with Brocade */}
            {(garment.accentPattern === 'korvai' ||
              garment.accentPattern === 'temple') && (
              <g>
                <rect
                  x="130"
                  y="62"
                  width="19"
                  height="205"
                  fill={`url(#zari-${uid})`}
                  opacity="0.92"
                />
                <rect
                  x="132"
                  y="62"
                  width="15"
                  height="205"
                  fill={`url(#brocade-${uid})`}
                  opacity="0.72"
                />
                <line
                  x1="128"
                  y1="62"
                  x2="128"
                  y2="265"
                  stroke="#FFF2BE"
                  strokeWidth="1"
                  strokeDasharray="2 3"
                />
              </g>
            )}

            {/* Intricate Handwoven Temple Gopuram Spires along Left Fold */}
            {garment.accentPattern === 'temple' && (
              <path
                d="M44 72 L58 83 L44 94 L58 105 L44 116 L58 127 L44 138 L58 149 L44 160 L58 171 L44 182 L58 193 L44 204 L58 215 L44 222 Z"
                fill={`url(#zari-${uid})`}
                opacity="0.9"
              />
            )}

            {/* Multi-Tier Authentic Kanjivaram Hem Border */}
            {/* 1. Temple Spires cresting above the border */}
            <path
              d="M34 218 L40 209 L46 218 L52 209 L58 218 L64 209 L70 218 L76 209 L82 218 L88 209 L94 218 L100 209 L106 218 L112 209 L118 218 L124 209 L130 218 L136 209 L142 218 L148 209 L154 218 L160 209 L166 218 L172 209 L176 218 Z"
              fill={garment.zariColor}
              opacity={garment.accentPattern === 'checks' ? 0.35 : 0.85}
            />
            {/* 2. Main Contrast Border Band */}
            <rect
              x="30"
              y="218"
              width="150"
              height="48"
              fill={garment.borderColor}
            />
            {/* 3. Rudraksha Gold Bead Row */}
            <line
              x1="32"
              y1="222"
              x2="178"
              y2="222"
              stroke="#FFF2C2"
              strokeWidth="2.1"
              strokeDasharray="2 3.5"
              strokeLinecap="round"
            />
            {/* 4. Grand Woven Gold Zari Brocade Strip */}
            <rect
              x="30"
              y="226"
              width="150"
              height="22"
              fill={`url(#zari-${uid})`}
              opacity={garment.accentPattern === 'checks' ? 0.36 : 0.92}
            />
            <rect
              x="30"
              y="228"
              width="150"
              height="18"
              fill={`url(#brocade-${uid})`}
              opacity={garment.accentPattern === 'checks' ? 0.35 : 0.78}
            />
            {/* 5. Lower Fine Zari Selvage Trim */}
            <line
              x1="32"
              y1="251"
              x2="178"
              y2="251"
              stroke="#FFF2C2"
              strokeWidth="1.4"
              strokeOpacity="0.82"
            />

            {/* Organic Multi-Pleat Drapery Lighting & Creases */}
            <rect
              x="30"
              y="62"
              width="150"
              height="210"
              fill={`url(#pleats-${uid})`}
            />

            {/* Soft Top Fold Ambient Shadow Under Wooden Bar */}
            <rect
              x="30"
              y="64"
              width="150"
              height="11"
              fill="#000000"
              fillOpacity="0.24"
            />
          </g>

          {/* Soft Curved Pleat Shadow Valleys Between Draped Folds */}
          <path
            d="M64 67 Q59 162 63 257 M92 66 Q89 162 95 258 M122 66 Q125 162 129 257 M149 67 Q154 162 158 255"
            stroke="#000000"
            strokeOpacity="0.22"
            strokeWidth="1.45"
            fill="none"
          />

          {/* Delicate Hand-Knotted Silk Kutchu Tassels with Gold Bead Knots */}
          <g stroke={garment.zariColor} strokeWidth="1.2" strokeLinecap="round">
            {[46, 58, 70, 82, 94, 106, 118, 130, 142, 154, 164].map((x) => (
              <g key={x} opacity="0.85">
                <circle cx={x} cy={272} r="1.4" fill="#FFF0B8" />
                <line x1={x} y1={273} x2={x - 0.8} y2={283} />
                <line x1={x} y1={273} x2={x + 0.8} y2={284} />
              </g>
            ))}
          </g>
        </g>
      )}

      {/* =========================================================== */}
      {/* 2. HALF SAREE — 11-Pleat Pavadai + Embroidered Blouse +     */}
      {/*    Sheer Gold-Bordered Flowing Voni with Tassels            */}
      {/* =========================================================== */}
      {garment.category === 'Half Sarees' && (
        <g>
          {/* Contrast Cropped Maggam Silk Blouse */}
          <path
            d="M72 64 Q105 70 138 64 L153 106 L133 113 L127 92 L123 120 Q105 125 87 120 L83 92 L77 113 L57 106 Z"
            fill={secondary}
          />
          <path
            d="M72 64 Q105 70 138 64 L153 106 L133 113 L127 92 L123 120 Q105 125 87 120 L83 92 L77 113 L57 106 Z"
            fill={`url(#slub-${uid})`}
          />
          <path
            d="M72 64 Q105 70 138 64 L153 106 L133 113 L127 92 L123 120 Q105 125 87 120 L83 92 L77 113 L57 106 Z"
            fill={`url(#torso-${uid})`}
          />
          {/* Beaded Maggam Neckline */}
          <path
            d="M85 64 Q105 86 125 64 Z"
            fill="#F6F7F9"
            stroke={`url(#zari-${uid})`}
            strokeWidth="3"
          />
          <path
            d="M85 65 Q105 87 125 65"
            fill="none"
            stroke="#FFF4C2"
            strokeWidth="1.2"
            strokeDasharray="1.8 3"
          />
          {/* Embroidered Sleeve Cuffs */}
          <path
            d="M59 99 L78 106 L77 113 L57 106 Z"
            fill={`url(#zari-${uid})`}
          />
          <path
            d="M151 99 L132 106 L133 113 L153 106 Z"
            fill={`url(#zari-${uid})`}
          />

          {/* Woven Gold Waistband / Hip Belt Trim */}
          <path
            d="M85 117 Q105 122 125 117 L126 123 Q105 128 84 123 Z"
            fill={`url(#zari-${uid})`}
          />

          {/* Flared 11-Pleat Accordion Pavadai Silk Skirt */}
          <path
            d="M84 122 Q105 127 126 122 L169 269 Q153 277 137 273 Q121 280 105 276 Q89 280 73 273 Q57 277 41 269 Z"
            fill={garment.bodyColor}
          />
          <path
            d="M84 122 Q105 127 126 122 L169 269 Q153 277 137 273 Q121 280 105 276 Q89 280 73 273 Q57 277 41 269 Z"
            fill={`url(#slub-${uid})`}
          />

          {/* Scattered Small Gold Zari Skirt Buttas */}
          <g fill={garment.zariColor} fillOpacity="0.62">
            {[
              [84, 158],
              [105, 162],
              [126, 158],
              [72, 192],
              [94, 196],
              [116, 196],
              [138, 192],
            ].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="1.8" />
            ))}
          </g>

          {/* Grand Triple-Tier Kanjivaram Skirt Border */}
          {/* Contrast piping + Rudraksha row */}
          <path
            d="M52 224 Q105 235 158 224 L160 230 Q105 241 50 230 Z"
            fill={secondary}
            opacity="0.92"
          />
          <path
            d="M51 227 Q105 238 159 227"
            fill="none"
            stroke="#FFF4C2"
            strokeWidth="1.6"
            strokeDasharray="2 3.5"
          />
          {/* Broad Radiant Gold Zari & Brocade Hem */}
          <path
            d="M50 230 Q105 241 160 230 L169 269 Q153 277 137 273 Q121 280 105 276 Q89 280 73 273 Q57 277 41 269 Z"
            fill={`url(#zari-${uid})`}
          />
          <path
            d="M47 240 Q105 251 163 240 L166 258 Q105 268 44 258 Z"
            fill={`url(#brocade-${uid})`}
            opacity="0.72"
          />

          {/* Deep 3D Box-Pleat Highlights & Radial Crease Valleys */}
          <path
            d="M84 122 Q105 127 126 122 L169 269 Q153 277 137 273 Q121 280 105 276 Q89 280 73 273 Q57 277 41 269 Z"
            fill={`url(#pleats-${uid})`}
          />
          <g stroke="#000000" strokeOpacity="0.25" strokeWidth="1.25" fill="none">
            <path d="M87 123 L52 271" />
            <path d="M91 124 L67 274" />
            <path d="M96 125 L82 276" />
            <path d="M101 125 L96 277" />
            <path d="M106 125 L110 277" />
            <path d="M111 125 L124 276" />
            <path d="M116 124 L138 274" />
            <path d="M121 123 L154 271" />
          </g>

          {/* Sheer Flowing Draped Contrast Silk Voni Cascading Over Right Shoulder */}
          <path
            d="M118 60 Q132 58 143 66 L163 228 Q136 239 107 222 Z"
            fill={secondary}
            fillOpacity="0.93"
          />
          <path
            d="M118 60 Q132 58 143 66 L163 228 Q136 239 107 222 Z"
            fill={`url(#pleats-${uid})`}
            opacity="0.72"
          />
          {/* Scattered Gold Zari Buttas along Voni */}
          <g fill="#FFF2BE" opacity="0.78">
            <circle cx="131" cy="108" r="1.4" />
            <circle cx="141" cy="138" r="1.4" />
            <circle cx="127" cy="166" r="1.4" />
            <circle cx="145" cy="186" r="1.4" />
          </g>
          {/* Woven Zari Borders along BOTH Edges + Bottom Pallu of Voni */}
          <path
            d="M118 60 L107 222"
            stroke={`url(#zari-${uid})`}
            strokeWidth="3.2"
          />
          <path
            d="M143 66 L163 228"
            stroke={`url(#zari-${uid})`}
            strokeWidth="2.4"
          />
          <path
            d="M109 205 Q135 219 160 210 L163 228 Q136 239 107 222 Z"
            fill={`url(#zari-${uid})`}
          />
          <path
            d="M109 211 Q135 224 161 215 L162 223 Q136 233 108 219 Z"
            fill={`url(#brocade-${uid})`}
            opacity="0.7"
          />
          {/* Delicate Voni Pallu Tassels */}
          <g stroke="#FFF0B8" strokeWidth="1" strokeLinecap="round" opacity="0.85">
            {[114, 124, 134, 144, 154].map((x, idx) => (
              <line
                key={x}
                x1={x}
                y1={226 + (idx % 2) * 3}
                x2={x + 1}
                y2={236 + (idx % 2) * 3}
              />
            ))}
          </g>
        </g>
      )}

      {/* =========================================================== */}
      {/* 3. FULL-SLEEVE SILK BLOUSE — Maggam Beaded Neckline,        */}
      {/*    Princess Seams, Armhole Creases & Zari Cuffs             */}
      {/* =========================================================== */}
      {garment.category === 'Full-Sleeve Blouses' && (
        <g>
          {/* Deep Back Neck Interior Lining */}
          <path
            d="M80 65 Q105 76 130 65 L126 102 L84 102 Z"
            fill="#1D1517"
            fillOpacity="0.62"
          />

          {/* Sculpted 3D Fitted Torso + Natural Draped Long Sleeves */}
          <path
            d="M65 64 Q84 57 92 64 Q105 84 118 64 Q126 57 145 64 Q159 77 165 118 L175 220 Q163 226 151 218 L142 126 L138 187 Q105 195 72 187 L68 126 L59 218 Q47 226 35 220 L45 118 Q51 77 65 64 Z"
            fill={garment.bodyColor}
          />
          <path
            d="M65 64 Q84 57 92 64 Q105 84 118 64 Q126 57 145 64 Q159 77 165 118 L175 220 Q163 226 151 218 L142 126 L138 187 Q105 195 72 187 L68 126 L59 218 Q47 226 35 220 L45 118 Q51 77 65 64 Z"
            fill={`url(#slub-${uid})`}
          />
          <path
            d="M65 64 Q84 57 92 64 Q105 84 118 64 Q126 57 145 64 Q159 77 165 118 L175 220 Q163 226 151 218 L142 126 L138 187 Q105 195 72 187 L68 126 L59 218 Q47 226 35 220 L45 118 Q51 77 65 64 Z"
            fill={`url(#torso-${uid})`}
          />

          {/* Princess Seam Bust Contours & Armhole Natural Silk Creases */}
          <path
            d="M84 108 Q80 144 84 188 M126 108 Q130 144 126 188"
            stroke="#000000"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M69 102 Q75 118 72 146 M141 102 Q135 118 138 146"
            stroke="#000000"
            strokeOpacity="0.26"
            strokeWidth="1.9"
            fill="none"
          />
          <path
            d="M52 138 Q58 144 64 139 M158 138 Q152 144 146 139"
            stroke="#000000"
            strokeOpacity="0.15"
            strokeWidth="1.2"
            fill="none"
          />

          {/* Intricate Hand-Beaded Maggam / Aari Neckline */}
          {garment.neckStyle === 'square' && (
            <g>
              <path
                d="M81 62 L84 95 L126 95 L129 62 Q105 68 81 62 Z"
                fill="#F6F7F9"
              />
              <path
                d="M81 63 L84 95 L126 95 L129 63"
                fill="none"
                stroke={`url(#zari-${uid})`}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d="M78 65 L81 98 L129 98 L132 65"
                fill="none"
                stroke="#FFF4C2"
                strokeWidth="1.5"
                strokeDasharray="1.8 3.2"
                strokeLinejoin="round"
              />
            </g>
          )}
          {garment.neckStyle === 'v' && (
            <g>
              <path
                d="M81 62 L105 106 L129 62 Q105 68 81 62 Z"
                fill="#F6F7F9"
              />
              <path
                d="M81 63 L105 106 L129 63"
                fill="none"
                stroke={`url(#zari-${uid})`}
                strokeWidth="5.4"
                strokeLinejoin="round"
              />
              <path
                d="M78 65 L105 111 L132 65"
                fill="none"
                stroke="#FFF4C2"
                strokeWidth="1.5"
                strokeDasharray="1.8 3.2"
                strokeLinejoin="round"
              />
            </g>
          )}
          {(!garment.neckStyle || garment.neckStyle === 'u') && (
            <g>
              <path
                d="M79 62 Q81 100 105 100 Q129 100 131 62 Q105 68 79 62 Z"
                fill="#F6F7F9"
              />
              <path
                d="M79 63 Q81 100 105 100 Q129 100 131 63"
                fill="none"
                stroke={`url(#zari-${uid})`}
                strokeWidth="6.4"
                strokeLinecap="round"
              />
              {/* Outer Scalloped Gold Kasu & Pearl Beadwork */}
              <path
                d="M75.5 64 Q78 104.5 105 104.5 Q132 104.5 134.5 64"
                fill="none"
                stroke="#FFF4C2"
                strokeWidth="2.1"
                strokeDasharray="1.6 3.4"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Delicate Gold Aari Motifs on Sleeves */}
          <g fill="#FFF2BE" opacity="0.72">
            <circle cx="53" cy="126" r="1.4" />
            <circle cx="49" cy="158" r="1.4" />
            <circle cx="46" cy="186" r="1.4" />
            <circle cx="157" cy="126" r="1.4" />
            <circle cx="161" cy="158" r="1.4" />
            <circle cx="164" cy="186" r="1.4" />
          </g>

          {/* Multi-Band Brocade Wrist Cuffs */}
          <path
            d="M37 203 L60 205 L59 218 Q47 226 35 220 Z"
            fill={`url(#zari-${uid})`}
          />
          <path
            d="M37 207 L60 209 L59 214 L36 212 Z"
            fill={`url(#brocade-${uid})`}
            opacity="0.75"
          />
          <path
            d="M173 203 L150 205 L151 218 Q163 226 175 220 Z"
            fill={`url(#zari-${uid})`}
          />
          <path
            d="M173 207 L150 209 L151 214 L174 212 Z"
            fill={`url(#brocade-${uid})`}
            opacity="0.75"
          />

          {/* Fine Gold Zari Waist Piping */}
          <path
            d="M72 184 Q105 192 138 184 L138 188 Q105 196 72 188 Z"
            fill={`url(#zari-${uid})`}
            opacity="0.88"
          />
        </g>
      )}

      {/* =========================================================== */}
      {/* 4. HALF-SLEEVE SILK BLOUSE — Authentic Beaded Aari Neckline */}
      {/*    & Broad Kanjivaram Zari Elbow Sleeve Borders             */}
      {/* =========================================================== */}
      {garment.category === 'Half-Sleeve Blouses' && (
        <g>
          <path
            d="M80 65 Q105 76 130 65 L126 100 L84 100 Z"
            fill="#1D1517"
            fillOpacity="0.58"
          />

          {/* Sculpted 3D Cropped South Indian Elbow-Sleeve Blouse */}
          <path
            d="M65 64 Q84 57 92 64 Q105 84 118 64 Q126 57 145 64 Q159 77 169 149 Q155 158 142 151 L139 124 L137 183 Q105 191 73 183 L71 124 L68 151 Q55 158 41 149 Q51 77 65 64 Z"
            fill={garment.bodyColor}
          />
          <path
            d="M65 64 Q84 57 92 64 Q105 84 118 64 Q126 57 145 64 Q159 77 169 149 Q155 158 142 151 L139 124 L137 183 Q105 191 73 183 L71 124 L68 151 Q55 158 41 149 Q51 77 65 64 Z"
            fill={`url(#slub-${uid})`}
          />
          <path
            d="M65 64 Q84 57 92 64 Q105 84 118 64 Q126 57 145 64 Q159 77 169 149 Q155 158 142 151 L139 124 L137 183 Q105 191 73 183 L71 124 L68 151 Q55 158 41 149 Q51 77 65 64 Z"
            fill={`url(#torso-${uid})`}
          />

          {/* Princess Seam Bust Contours & Soft Underarm Tension Folds */}
          <path
            d="M84 108 Q80 144 84 185 M126 108 Q130 144 126 185"
            stroke="#000000"
            strokeOpacity="0.16"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M71 106 Q75 126 73 156 M139 106 Q135 126 137 156"
            stroke="#000000"
            strokeOpacity="0.24"
            strokeWidth="1.8"
            fill="none"
          />

          {/* Intricate Maggam Neckline Embroidery */}
          {garment.neckStyle === 'square' ? (
            <g>
              <path
                d="M81 62 L84 95 L126 95 L129 62 Q105 68 81 62 Z"
                fill="#F6F7F9"
              />
              <path
                d="M81 63 L84 95 L126 95 L129 63"
                fill="none"
                stroke={`url(#zari-${uid})`}
                strokeWidth="6"
                strokeLinejoin="round"
              />
              <path
                d="M78 65 L81 98 L129 98 L132 65"
                fill="none"
                stroke="#FFF4C2"
                strokeWidth="1.6"
                strokeDasharray="1.8 3.2"
                strokeLinejoin="round"
              />
            </g>
          ) : (
            <g>
              <path
                d="M78 62 Q81 101 105 101 Q129 101 132 62 Q105 68 78 62 Z"
                fill="#F6F7F9"
              />
              <path
                d="M78 63 Q81 101 105 101 Q129 101 132 63"
                fill="none"
                stroke={`url(#zari-${uid})`}
                strokeWidth="6.6"
                strokeLinecap="round"
              />
              <path
                d="M74.5 64 Q78 105.5 105 105.5 Q132 105.5 135.5 64"
                fill="none"
                stroke="#FFF4C2"
                strokeWidth="2.1"
                strokeDasharray="1.6 3.4"
                strokeLinecap="round"
              />
            </g>
          )}

          {/* Small Aari Gold Buttas on Elbow Sleeves */}
          <g fill="#FFF2BE" opacity="0.74">
            <circle cx="56" cy="108" r="1.4" />
            <circle cx="52" cy="124" r="1.4" />
            <circle cx="154" cy="108" r="1.4" />
            <circle cx="158" cy="124" r="1.4" />
          </g>

          {/* Broad Woven Kanjivaram Elbow Sleeve Borders */}
          <path
            d="M43 134 L69 138 L68 151 Q55 158 41 149 Z"
            fill={`url(#zari-${uid})`}
          />
          <path
            d="M43 139 L69 142 L68 148 L42 145 Z"
            fill={`url(#brocade-${uid})`}
            opacity="0.78"
          />
          <path
            d="M167 134 L141 138 L142 151 Q155 158 169 149 Z"
            fill={`url(#zari-${uid})`}
          />
          <path
            d="M167 139 L141 142 L142 148 L168 145 Z"
            fill={`url(#brocade-${uid})`}
            opacity="0.78"
          />

          {/* Fine Gold Zari Waist Piping */}
          <path
            d="M73 180 Q105 188 137 180 L137 184 Q105 192 73 184 Z"
            fill={`url(#zari-${uid})`}
            opacity="0.88"
          />
        </g>
      )}
    </svg>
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

  const handleCategoryChange = (cat: RailCategory) => {
    setSelectedCategory(cat);
    setFocusedIndex(null);
    setZoomWeave(false);
    setHoveredIndex(0);
    setScrollWindow(0);
    setCategoryKey((k) => k + 1);
  };

  const handleStep = (delta: number) => {
    if (filteredGarments.length === 0) return;
    if (focusedIndex !== null) {
      const next =
        (focusedIndex + delta + filteredGarments.length) %
        filteredGarments.length;
      setFocusedIndex(next);
      return;
    }
    const nextHover = Math.max(
      0,
      Math.min(filteredGarments.length - 1, frontIndex + delta)
    );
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
    });
    setAddedId(garment.id);
    window.setTimeout(() => {
      setAddedId((curr) => (curr === garment.id ? null : curr));
    }, 1400);
  };

  const isCrowded = filteredGarments.length >= 8;
  const baseSpacing = isCrowded ? 86 : 158;
  const cardWidth = isCrowded ? 172 : 188;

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
    return 0;
  }, [
    isSpotlight,
    focusedIndex,
    filteredGarments.length,
    baseSpacing,
    scrollWindow,
  ]);

  return (
    <section
      id="the-rail"
      className="py-20 sm:py-28 bg-[#F6F7F9] border-b border-[#E5E7EB] overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="font-serif text-4xl sm:text-5xl font-medium text-[#1A1614] tracking-tight">
            Every silk,{' '}
            <span className="italic text-[#C41432]">on the rail.</span>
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
                      ? 'bg-[#C41432] text-white shadow-sm'
                      : 'text-[#4B5058] hover:text-[#1A1614] hover:bg-white/80'
                  }`}
                >
                  <span>{cat}</span>
                  <span
                    className={`inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[11px] font-semibold tabular-nums ${
                      isActive ? 'bg-white text-[#C41432]' : 'text-[#848B96]'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Sleek Silver Chrome Clothes Rack Stage */}
        <div className="relative mt-12 pt-4 pb-8 min-h-[355px] sm:min-h-[390px] flex items-start justify-center overflow-hidden">
          {/* Subtle Studio Wall Lighting Behind Focused Garment */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[480px] h-[280px] rounded-full bg-radial from-white via-[#F6F7F9]/60 to-transparent"
          />

          {/* Slim Silver Cylindrical Chrome Rod + Wall Cast Shadow + Spherical Endcaps */}
          <div
            aria-hidden="true"
            className="absolute top-[24px] left-6 right-6 sm:left-12 sm:right-12 h-[4.5px] rounded-full bg-gradient-to-b from-[#EEF1F5] via-[#B4BCC6] to-[#747C87] shadow-[0_4px_10px_rgba(18,22,28,0.16)] z-0"
          >
            <span className="absolute -left-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#B8C0CA] to-[#6B737E] shadow-xs" />
            <span className="absolute -right-1.5 top-1/2 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-gradient-to-br from-[#FFFFFF] via-[#B8C0CA] to-[#6B737E] shadow-xs" />
          </div>

          {/* Left & Right Circular Navigation Arrows */}
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous garment on rail"
            className="absolute left-2 sm:left-4 top-[148px] z-40 w-10 h-10 rounded-full bg-white/95 border border-[#E2E5EA] text-[#1A1614] hover:border-[#C41432] hover:text-[#C41432] flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next garment on rail"
            className="absolute right-2 sm:right-4 top-[148px] z-40 w-10 h-10 rounded-full bg-white/95 border border-[#E2E5EA] text-[#1A1614] hover:border-[#C41432] hover:text-[#C41432] flex items-center justify-center shadow-md transition-colors cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" aria-hidden="true" />
          </button>

          {/* Tightly Stacked 3D Perspective Clothes Rack Track */}
          <motion.div
            animate={{ x: panOffsetX }}
            transition={{ type: 'spring', stiffness: 170, damping: 24 }}
            style={{
              perspective: '1400px',
              width: `${(filteredGarments.length - 1) * baseSpacing + cardWidth}px`,
            }}
            className="relative h-[335px] sm:h-[360px] shrink-0 mx-auto"
          >
            {filteredGarments.map((garment, idx) => {
              const isFront = idx === frontIndex;
              const isFocused = focusedIndex === idx;
              const isBlurredBySpotlight = isSpotlight && !isFocused;
              const distFromFront = idx - frontIndex;

              let extraGapX = 0;
              if (isCrowded) {
                if (distFromFront > 0) extraGapX = isSpotlight ? 104 : 66;
                else if (distFromFront < 0) extraGapX = isSpotlight ? -104 : -66;
              } else if (isSpotlight) {
                if (distFromFront > 0) extraGapX = 76;
                else if (distFromFront < 0) extraGapX = -76;
              }

              const targetRotateY = isFront
                ? 0
                : distFromFront > 0
                  ? isCrowded
                    ? -32
                    : -14
                  : isCrowded
                    ? 32
                    : 14;

              const leftPos = idx * baseSpacing;
              const targetScale = isFocused
                ? zoomWeave
                  ? 1.34
                  : 1.2
                : isFront
                  ? 1.05
                  : isBlurredBySpotlight
                    ? 0.9
                    : 0.96;

              return (
                <motion.button
                  key={`${garment.id}-${categoryKey}`}
                  type="button"
                  onMouseEnter={() => {
                    if (!isSpotlight) {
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
                    x: extraGapX + 44,
                    rotate: -7.5,
                    rotateY: targetRotateY,
                    filter: 'blur(10px)',
                    scale: 0.94,
                  }}
                  animate={{
                    opacity: isBlurredBySpotlight ? 0.28 : 1,
                    x: extraGapX,
                    y: isFocused ? (zoomWeave ? 24 : 14) : isFront ? 4 : 0,
                    scale: targetScale,
                    rotate: isFocused ? [0, -4.5, 2.2, -0.8, 0] : 0,
                    rotateY: targetRotateY,
                    filter: isBlurredBySpotlight ? 'blur(7px)' : 'blur(0px)',
                    zIndex: isFocused
                      ? 40
                      : isFront
                        ? 30
                        : 20 - Math.min(18, Math.abs(distFromFront)),
                  }}
                  transition={{
                    opacity: {
                      duration: 0.42,
                      delay: Math.min(idx * 0.07, 0.55),
                    },
                    filter: {
                      duration: 0.48,
                      delay: isSpotlight ? 0 : Math.min(idx * 0.08, 0.6),
                    },
                    x: { type: 'spring', stiffness: 210, damping: 24 },
                    y: { type: 'spring', stiffness: 220, damping: 22 },
                    scale: { type: 'spring', stiffness: 220, damping: 22 },
                    rotateY: { type: 'spring', stiffness: 200, damping: 22 },
                    rotate: isFocused
                      ? { duration: 0.78, ease: 'easeOut' }
                      : {
                          type: 'spring',
                          stiffness: 180,
                          damping: 16,
                          delay: Math.min(idx * 0.07, 0.5),
                        },
                  }}
                  style={{
                    left: `${leftPos}px`,
                    width: `${cardWidth}px`,
                    transformOrigin: '50% 8px',
                  }}
                  className="absolute top-[10px] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C41432] will-change-transform"
                >
                  <StudioHangingGarment garment={garment} isFront={isFront} />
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
                <div className="flex items-center justify-center gap-2.5 text-xs text-[#6E747E]">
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

                <h3 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-[#1A1614]">
                  {activeGarment.name}
                </h3>
                <p className="mt-0.5 text-xs sm:text-sm text-[#5E646E]">
                  {activeGarment.craftNote}
                </p>
                <p className="mt-1.5 text-base font-semibold text-[#1A1614] tabular-nums">
                  {FORMAT_INR(activeGarment.price)}
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleAdd(activeGarment)}
                    className="inline-flex items-center gap-2 px-6 py-2.5 text-xs sm:text-sm font-medium text-white bg-[#1A1614] hover:bg-[#C41432] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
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
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#1A1614] hover:text-[#C41432] border border-[#D8DCE2] bg-white rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-medium text-[#4B5058] hover:text-[#1A1614] border border-[#D8DCE2] bg-white rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer"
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
