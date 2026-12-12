import type { StaticImageData } from 'next/image';

import heroSilkBoutique from '@/assets/images/hero_silk_boutique_1796539839882.jpg';
import lookIvoryGold from '@/assets/images/look_ivory_gold_saree_1796539842157.jpg';
import lookCrimsonBridal from '@/assets/images/look_crimson_bridal_saree_1796539842111.jpg';
import lookPeacockTeal from '@/assets/images/look_peacock_teal_saree_1796539843919.jpg';
import lookRaniMagenta from '@/assets/images/look_rani_magenta_saree_1796539843850.jpg';
import editorialDrapeMotion from '@/assets/images/editorial_drape_motion_1796539843852.jpg';
import railSaree1 from '@/assets/rail/rail-saree-1.png';
import railSaree2 from '@/assets/rail/rail-saree-2.png';
import railSaree3 from '@/assets/rail/rail-saree-3.png';
import railSaree4 from '@/assets/rail/rail-saree-4.png';
import railSaree5 from '@/assets/rail/rail-saree-5.png';
import railSaree6 from '@/assets/rail/rail-saree-6.png';
import railSaree7 from '@/assets/rail/rail-saree-7.png';
import railSaree8 from '@/assets/rail/rail-saree-8.png';
import railSaree9 from '@/assets/rail/rail-saree-9.png';
import railHalf1 from '@/assets/rail/rail-half-1.png';
import railHalf2 from '@/assets/rail/rail-half-2.png';
import railHalf3 from '@/assets/rail/rail-half-3.png';
import railHalf4 from '@/assets/rail/rail-half-4.png';
import railFull1 from '@/assets/rail/rail-full-1.png';
import railFull2 from '@/assets/rail/rail-full-2.png';
import railFull3 from '@/assets/rail/rail-full-3.png';
import railFull4 from '@/assets/rail/rail-full-4.png';
import railHalfsleeve1 from '@/assets/rail/rail-halfsleeve-1.png';
import railHalfsleeve2 from '@/assets/rail/rail-halfsleeve-2.png';
import railHalfsleeve3 from '@/assets/rail/rail-halfsleeve-3.png';
import railHalfsleeve4 from '@/assets/rail/rail-halfsleeve-4.png';

export const BOUTIQUE_IMAGES = {
  hero: heroSilkBoutique,
  ivory: lookIvoryGold,
  crimson: lookCrimsonBridal,
  peacock: lookPeacockTeal,
  magenta: lookRaniMagenta,
  drapeMotion: editorialDrapeMotion,
};

export interface CartItem {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  quantity: number;
  category: string;
  accentColor: string;
  image?: StaticImageData;
}

export interface StyledPiece {
  id: string;
  name: string;
  category: 'Saree' | 'Blouse' | 'Jewellery' | 'Accessory';
  price: number;
  detail: string;
  hotspotX: number; // percentage from left
  hotspotY: number; // percentage from top
  swatchColor: string;
}

export interface LookbookEnsemble {
  id: string;
  name: string;
  mood: string;
  origin: string;
  description: string;
  image: StaticImageData;
  imageFilter?: string;
  accentColor: string;
  pieces: StyledPiece[];
}

export interface PickSilkCard {
  id: string;
  titleTop: string;
  titleBottom: string;
  fullName: string;
  bgColor: string;
  textColor: string;
  origin: string;
  zari: string;
  weight: string;
  price: number;
  image: StaticImageData;
  imageFilter?: string;
  story: string;
}

export type RailCategory =
  | 'All pieces'
  | 'Silk Sarees'
  | 'Half Sarees'
  | 'Full-Sleeve Blouses'
  | 'Half-Sleeve Blouses'
  | 'Checked Sarees'
  | 'Zari & Brocade';

export type RailGarmentKind =
  | 'Silk Sarees'
  | 'Half Sarees'
  | 'Full-Sleeve Blouses'
  | 'Half-Sleeve Blouses';

export interface RailGarment {
  id: string;
  name: string;
  category: RailGarmentKind;
  tags?: ('Checked Sarees' | 'Zari & Brocade')[];
  origin: string;
  price: number;
  image: StaticImageData;
  bodyColor: string;
  secondaryColor?: string;
  borderColor: string;
  zariColor: string;
  accentPattern:
    | 'temple'
    | 'checks'
    | 'plaid'
    | 'stripes'
    | 'butta'
    | 'korvai'
    | 'solid';
  neckStyle?: 'u' | 'square' | 'v';
  craftNote: string;
}

export interface DrapeSpotlight {
  id: string;
  title: string;
  weave: string;
  weight: string;
  zariPurity: string;
  price: number;
  caption: string;
  image: StaticImageData;
  accentColor: string;
}

export interface MotionReelItem {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price: number;
  weave: string;
  story: string;
  image: StaticImageData;
  imageFilter?: string;
  accentColor: string;
}

export interface BridalArchItem {
  id: string;
  title: string;
  ceremony: string;
  price: number;
  zariNote: string;
  image: StaticImageData;
  imageFilter?: string;
  accentColor: string;
}

export interface LoomSilkOption {
  id: string;
  name: string;
  origin: string;
  price: number;
  primaryHex: string;
  secondaryHex: string;
  zariHex: string;
  pattern: 'checks' | 'brocade' | 'korvai' | 'tissue' | 'temple';
  description: string;
}

export const FORMAT_INR = (amount: number): string => {
  return `₹${amount.toLocaleString('en-IN')}`;
};

export const LOOKBOOK_ENSEMBLES: LookbookEnsemble[] = [
  {
    id: 'look-ivory-elephant',
    name: 'Ivory Temple Gold',
    mood: 'Morning Muhurtham',
    origin: 'Kanchipuram · 2G Pure Zari',
    description:
      'Luminous unbleached mulberry silk paired with an antique temple-border zari pallu and heirloom Kemp gold accents.',
    image: lookIvoryGold,
    accentColor: '#C59A45',
    pieces: [
      {
        id: 'piece-ivory-saree',
        name: 'Ivory Annapakshi Kanjivaram',
        category: 'Saree',
        price: 38500,
        detail: 'Pure 3-ply mulberry silk, 240g zari pallu',
        hotspotX: 55,
        hotspotY: 56,
        swatchColor: '#EAE0CE',
      },
      {
        id: 'piece-ivory-blouse',
        name: 'Aari Embroidered Ivory Blouse',
        category: 'Blouse',
        price: 6800,
        detail: 'Hand-worked elbow sleeve silk blouse',
        hotspotX: 38,
        hotspotY: 28,
        swatchColor: '#D6C6A6',
      },
      {
        id: 'piece-ivory-necklace',
        name: 'Lakshmi Kasu Temple Haram',
        category: 'Jewellery',
        price: 14200,
        detail: '22k gold-dipped silver temple heirloom',
        hotspotX: 48,
        hotspotY: 23,
        swatchColor: '#C59A45',
      },
      {
        id: 'piece-ivory-bangles',
        name: 'Nakshi Gold Bangle Pair',
        category: 'Accessory',
        price: 4900,
        detail: 'Hand-chiseled floral gold-finish kadas',
        hotspotX: 50,
        hotspotY: 38,
        swatchColor: '#B8892D',
      },
    ],
  },
  {
    id: 'look-sindoor-bridal',
    name: 'Sindoor Muhurtham',
    mood: 'Sacred Bridal',
    origin: 'Kanchipuram · Korvai Loom',
    description:
      'Deep vermilion bridal silk enriched with woven gold chakra buttas and a grand 14-inch temple korvai border.',
    image: lookCrimsonBridal,
    accentColor: '#9E1B32',
    pieces: [
      {
        id: 'piece-crimson-saree',
        name: 'Sindoor Korvai Bridal Kanjivaram',
        category: 'Saree',
        price: 46800,
        detail: 'Handwoven three-shuttle korvai crimson silk',
        hotspotX: 52,
        hotspotY: 62,
        swatchColor: '#9E1B32',
      },
      {
        id: 'piece-crimson-blouse',
        name: 'Zardosi Border Crimson Blouse',
        category: 'Blouse',
        price: 8400,
        detail: 'Tailored raw silk with antique zari cuffs',
        hotspotX: 39,
        hotspotY: 31,
        swatchColor: '#7D1426',
      },
      {
        id: 'piece-crimson-haram',
        name: 'Guttapusalu Bridal Necklace Set',
        category: 'Jewellery',
        price: 18500,
        detail: 'Pearl-fringed antique gold-plated silver',
        hotspotX: 50,
        hotspotY: 26,
        swatchColor: '#C89E44',
      },
      {
        id: 'piece-crimson-vanki',
        name: 'Bridal Oddiyanam Waist Belt',
        category: 'Accessory',
        price: 9200,
        detail: 'Sculpted temple motif hip belt',
        hotspotX: 46,
        hotspotY: 41,
        swatchColor: '#B8892D',
      },
    ],
  },
  {
    id: 'look-peacock-teal',
    name: 'Mayil Peacock Teal',
    mood: 'Festive Dusk',
    origin: 'Arni · Antique Zari',
    description:
      'Dual-tone peacock teal warp interlaced with golden mustard weft, catching every angle of twilight illumination.',
    image: lookPeacockTeal,
    accentColor: '#196B7D',
    pieces: [
      {
        id: 'piece-teal-saree',
        name: 'Mayil Peacock Korvai Silk',
        category: 'Saree',
        price: 31200,
        detail: 'Shot-silk peacock teal with mustard zari pallu',
        hotspotX: 54,
        hotspotY: 58,
        swatchColor: '#1C7387',
      },
      {
        id: 'piece-teal-blouse',
        name: 'Peacock Raw Silk Blouse',
        category: 'Blouse',
        price: 5400,
        detail: 'Classic round neck with woven border sleeve',
        hotspotX: 39,
        hotspotY: 27,
        swatchColor: '#0E5A6B',
      },
      {
        id: 'piece-teal-jhumka',
        name: 'Kemp Pearl Dome Jhumkas',
        category: 'Jewellery',
        price: 4600,
        detail: 'Bell-shaped gold-dipped filigree earrings',
        hotspotX: 54,
        hotspotY: 17,
        swatchColor: '#C99E44',
      },
      {
        id: 'piece-teal-bangles',
        name: 'Teal Silk Thread & Gold Stack',
        category: 'Accessory',
        price: 3200,
        detail: 'Set of 8 silk-wrapped & antique gold bangles',
        hotspotX: 49,
        hotspotY: 38,
        swatchColor: '#196B7D',
      },
    ],
  },
  {
    id: 'look-rani-magenta',
    name: 'Rani Temple Magenta',
    mood: 'Sangeet Radiance',
    origin: 'Kanchipuram · Banarasi Motif',
    description:
      'Jewel-saturated rani pink mulberry silk contrasted with an aubergine brocade blouse and dense floral gold buttas.',
    image: lookRaniMagenta,
    accentColor: '#B5176E',
    pieces: [
      {
        id: 'piece-magenta-saree',
        name: 'Rani Pink Zari Butta Silk',
        category: 'Saree',
        price: 34900,
        detail: 'Hand-loomed rani pink silk with broad gold border',
        hotspotX: 50,
        hotspotY: 58,
        swatchColor: '#B5176E',
      },
      {
        id: 'piece-magenta-blouse',
        name: 'Royal Violet Brocade Blouse',
        category: 'Blouse',
        price: 7200,
        detail: 'Contrast jamdani-motif silk blouse',
        hotspotX: 36,
        hotspotY: 28,
        swatchColor: '#3E1C59',
      },
      {
        id: 'piece-magenta-necklace',
        name: 'Polki Pearl Choker & Haar',
        category: 'Jewellery',
        price: 15800,
        detail: 'Layered uncut-stone gold-finish necklace duo',
        hotspotX: 45,
        hotspotY: 25,
        swatchColor: '#D4AC53',
      },
      {
        id: 'piece-magenta-kadas',
        name: 'Ruby Kemp Bangle Set',
        category: 'Accessory',
        price: 5100,
        detail: 'Hand-set ruby stone brass kadas',
        hotspotX: 45,
        hotspotY: 39,
        swatchColor: '#8E172E',
      },
    ],
  },
  {
    id: 'look-royal-emerald',
    name: 'Maragatham Dusk',
    mood: 'Evening Reception',
    origin: 'Kanchipuram · Silver-Dipped Zari',
    description:
      'Deep forest-emerald tone crafted with refined muted zari checks for contemporary evening celebrations.',
    image: lookPeacockTeal,
    imageFilter: 'hue-rotate(-38deg) saturate(1.12) contrast(1.04)',
    accentColor: '#16654B',
    pieces: [
      {
        id: 'piece-emerald-saree',
        name: 'Maragatham Emerald Kanjivaram',
        category: 'Saree',
        price: 36400,
        detail: 'Deep emerald warp with antique bronze zari',
        hotspotX: 53,
        hotspotY: 56,
        swatchColor: '#16654B',
      },
      {
        id: 'piece-emerald-blouse',
        name: 'Forest Velvet-Trim Silk Blouse',
        category: 'Blouse',
        price: 6100,
        detail: 'Structured tailored silhouette with zari piping',
        hotspotX: 39,
        hotspotY: 27,
        swatchColor: '#104C38',
      },
      {
        id: 'piece-emerald-necklace',
        name: 'Antique Mango Mala',
        category: 'Jewellery',
        price: 13400,
        detail: 'Traditional paisley-link South Indian necklace',
        hotspotX: 50,
        hotspotY: 22,
        swatchColor: '#C59A45',
      },
    ],
  },
];

export const PICK_A_SILK_CARDS: PickSilkCard[] = [
  {
    id: 'silk-koorai-check',
    titleTop: 'KOORAI',
    titleBottom: 'CHECK',
    fullName: 'Koorai Madras Check Kanjivaram',
    bgColor: '#D89B1C',
    textColor: '#FFF7E0',
    origin: 'Kanchipuram',
    zari: 'Pure 2G Gold Zari',
    weight: '680g',
    price: 29800,
    image: lookIvoryGold,
    imageFilter: 'sepia(0.18) saturate(1.15)',
    story:
      'Inspired by century-old Koorainadu bridal checks, hand-interlocked on traditional pit looms with crisp zari temple edging.',
  },
  {
    id: 'silk-murshidabad-maroon',
    titleTop: 'MURSHIDABAD',
    titleBottom: 'MAROON',
    fullName: 'Murshidabad Maroon Temple Silk',
    bgColor: '#A91926',
    textColor: '#FFE8EB',
    origin: 'Murshidabad & Kanchi',
    zari: 'Antique Tested Zari',
    weight: '620g',
    price: 34500,
    image: lookCrimsonBridal,
    story:
      'Rich wine-maroon mulberry silk woven with fine matte gold pallu architecture that drapes with weightless fluidity.',
  },
  {
    id: 'silk-monsoon-teal',
    titleTop: 'MONSOON',
    titleBottom: 'TEAL',
    fullName: 'Monsoon Peacock Korvai Silk',
    bgColor: '#1B6E82',
    textColor: '#E4F7FB',
    origin: 'Arni Looms',
    zari: 'Pure Silver-Gold Zari',
    weight: '640g',
    price: 31200,
    image: lookPeacockTeal,
    story:
      'Woven with indigo warp and emerald-gold weft threads that shift subtly from storm blue to deep teal under candlelight.',
  },
  {
    id: 'silk-sindoor-red',
    titleTop: 'SINDOOR',
    titleBottom: 'RED',
    fullName: 'Sindoor Vermilion Bridal Pattu',
    bgColor: '#D6381A',
    textColor: '#FFF0E6',
    origin: 'Kanchipuram',
    zari: '240g Pure Bridal Zari',
    weight: '760g',
    price: 46800,
    image: lookCrimsonBridal,
    imageFilter: 'saturate(1.2) brightness(1.03)',
    story:
      'Our flagship auspicious bridal drape featuring densely hand-thrown chakra motifs and triple-shuttle korvai borders.',
  },
  {
    id: 'silk-magenta-rani',
    titleTop: 'MAGENTA',
    titleBottom: 'SILK',
    fullName: 'Rani Magenta Brocade Silk',
    bgColor: '#9E1D6D',
    textColor: '#FFE8F6',
    origin: 'Kanchipuram',
    zari: 'Gold Floral Jaal',
    weight: '690g',
    price: 34900,
    image: lookRaniMagenta,
    story:
      'Electric ceremonial magenta softened by warm antique gold buttas and a contrasting royal plum selvage.',
  },
  {
    id: 'silk-palace-dark',
    titleTop: 'PALACE',
    titleBottom: 'DARK',
    fullName: 'Palace Aubergine Banarasi',
    bgColor: '#2B1B47',
    textColor: '#EFE7FF',
    origin: 'Varanasi & Kanchi',
    zari: 'Kadwa Antique Zari',
    weight: '660g',
    price: 41500,
    image: lookRaniMagenta,
    imageFilter: 'hue-rotate(-55deg) contrast(1.06) brightness(0.92)',
    story:
      'Deep twilight aubergine woven on jacquard-free handlooms with intricate Kadwa floral vines along the border.',
  },
  {
    id: 'silk-kanchi-ivory',
    titleTop: 'KANCHI',
    titleBottom: 'IVORY',
    fullName: 'Kanchi Ivory Tissue Gold',
    bgColor: '#C5B08A',
    textColor: '#2A2116',
    origin: 'Kanchipuram',
    zari: 'Tissue Gold Weft',
    weight: '610g',
    price: 38500,
    image: lookIvoryGold,
    story:
      'Soft moonlight ivory infused with hairline gold tissue threads for understated luminous elegance.',
  },
];

export const RAIL_GARMENTS: RailGarment[] = [
  // 9 Silk Sarees
  {
    id: 'rail-saree-1',
    name: 'Koorai Multicolor Check Kanjivaram',
    category: 'Silk Sarees',
    tags: ['Checked Sarees'],
    origin: 'Koorainadu',
    price: 32500,
    image: railSaree1,
    bodyColor: '#E11D84',
    secondaryColor: '#F2B705',
    borderColor: '#C59A38',
    zariColor: '#F5D678',
    accentPattern: 'plaid',
    craftNote: 'Magenta, saffron & violet handwoven Madras check silk',
  },
  {
    id: 'rail-saree-2',
    name: 'Neelam Royal Cobalt Zari Silk',
    category: 'Silk Sarees',
    tags: ['Zari & Brocade'],
    origin: 'Kanchipuram',
    price: 36800,
    image: railSaree2,
    bodyColor: '#1229B8',
    secondaryColor: '#0A1878',
    borderColor: '#C9A45A',
    zariColor: '#F3D88B',
    accentPattern: 'korvai',
    craftNote: 'Deep cobalt mulberry silk with antique gold zari border',
  },
  {
    id: 'rail-saree-3',
    name: 'Kanchi Ivory Champagne Tissue',
    category: 'Silk Sarees',
    tags: ['Zari & Brocade'],
    origin: 'Kanchipuram',
    price: 39400,
    image: railSaree3,
    bodyColor: '#E4DDD1',
    secondaryColor: '#CFC4B2',
    borderColor: '#C2A369',
    zariColor: '#F0D79A',
    accentPattern: 'butta',
    craftNote: 'Unbleached ivory silk woven with whisper-fine gold tissue',
  },
  {
    id: 'rail-saree-4',
    name: 'Madras Heritage Plaid Kanjivaram',
    category: 'Silk Sarees',
    tags: ['Checked Sarees'],
    origin: 'Koorainadu',
    price: 29800,
    image: railSaree4,
    bodyColor: '#2E666E',
    secondaryColor: '#C8602E',
    borderColor: '#B89B32',
    zariColor: '#F0D578',
    accentPattern: 'plaid',
    craftNote: 'Earthy teal, terracotta & ochre traditional check loom',
  },
  {
    id: 'rail-saree-5',
    name: 'Rani Magenta Temple Zari Silk',
    category: 'Silk Sarees',
    tags: ['Zari & Brocade'],
    origin: 'Kanchipuram',
    price: 34900,
    image: railSaree5,
    bodyColor: '#C90E7E',
    secondaryColor: '#8B0757',
    borderColor: '#D49F4A',
    zariColor: '#F5D37B',
    accentPattern: 'temple',
    craftNote: 'Vibrant ceremonial magenta with handwoven temple spires',
  },
  {
    id: 'rail-saree-6',
    name: 'Pista Olive Tissue Silk',
    category: 'Silk Sarees',
    tags: ['Zari & Brocade'],
    origin: 'Arni',
    price: 31200,
    image: railSaree6,
    bodyColor: '#9E9314',
    secondaryColor: '#6D6509',
    borderColor: '#C4A62C',
    zariColor: '#F0DA7A',
    accentPattern: 'solid',
    craftNote: 'Luminous olive-gold shot silk with soft fluid pleats',
  },
  {
    id: 'rail-saree-7',
    name: 'Manjal Saffron Striped Pattu',
    category: 'Silk Sarees',
    origin: 'Dharmavaram',
    price: 27600,
    image: railSaree7,
    bodyColor: '#E2B41A',
    secondaryColor: '#A8323B',
    borderColor: '#D6A414',
    zariColor: '#F7DD7C',
    accentPattern: 'stripes',
    craftNote: 'Turmeric gold warp with fine crimson & olive zari stripes',
  },
  {
    id: 'rail-saree-8',
    name: 'Peacock Ochre Broad Check Silk',
    category: 'Silk Sarees',
    tags: ['Checked Sarees'],
    origin: 'Kanchipuram',
    price: 33400,
    image: railSaree8,
    bodyColor: '#C88D16',
    secondaryColor: '#1E5E99',
    borderColor: '#D9A418',
    zariColor: '#F5D87A',
    accentPattern: 'plaid',
    craftNote: 'Peacock blue, emerald & golden saffron broad check weave',
  },
  {
    id: 'rail-saree-9',
    name: 'Rani & Sage Madras Check Silk',
    category: 'Silk Sarees',
    tags: ['Checked Sarees'],
    origin: 'Koorainadu',
    price: 28900,
    image: railSaree9,
    bodyColor: '#DF1972',
    secondaryColor: '#F8ECF2',
    borderColor: '#76917E',
    zariColor: '#B8C8BC',
    accentPattern: 'checks',
    craftNote: 'Crisp rani pink ivory check paired with sage silk border',
  },

  // 4 Half Sarees
  {
    id: 'rail-half-1',
    name: 'Maragatham Emerald & Rani Half Saree',
    category: 'Half Sarees',
    tags: ['Zari & Brocade'],
    origin: 'Kanchipuram',
    price: 26800,
    image: railHalf1,
    bodyColor: '#0E6B4C',
    secondaryColor: '#E11268',
    borderColor: '#C99028',
    zariColor: '#F4CF6C',
    accentPattern: 'temple',
    craftNote: 'Box-pleated emerald silk skirt with rani pink blouse & voni',
  },
  {
    id: 'rail-half-2',
    name: 'Neelam Cobalt & Saffron Half Saree',
    category: 'Half Sarees',
    tags: ['Zari & Brocade'],
    origin: 'Kanchipuram',
    price: 27900,
    image: railHalf2,
    bodyColor: '#1229BA',
    secondaryColor: '#E89B0C',
    borderColor: '#D49A24',
    zariColor: '#F7D774',
    accentPattern: 'temple',
    craftNote: 'Royal blue pleated pavadai with saffron gold silk drape',
  },
  {
    id: 'rail-half-3',
    name: 'Jamun Mauve & Champagne Half Saree',
    category: 'Half Sarees',
    origin: 'Dharmavaram',
    price: 24500,
    image: railHalf3,
    bodyColor: '#8E4A73',
    secondaryColor: '#DFC79E',
    borderColor: '#C4A16A',
    zariColor: '#EFE0B8',
    accentPattern: 'butta',
    craftNote: 'Dusty plum silk skirt with soft champagne tissue blouse & voni',
  },
  {
    id: 'rail-half-4',
    name: 'Peacock Teal & Coral Half Saree',
    category: 'Half Sarees',
    origin: 'Arni',
    price: 25400,
    image: railHalf4,
    bodyColor: '#146F7D',
    secondaryColor: '#E76B6B',
    borderColor: '#BFA270',
    zariColor: '#ECD8A8',
    accentPattern: 'korvai',
    craftNote: 'Deep peacock pleated skirt paired with coral rose silk voni',
  },

  // 4 Full-Sleeve Blouses
  {
    id: 'rail-full-1',
    name: 'Emerald Aari Full-Sleeve Blouse',
    category: 'Full-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 8900,
    image: railFull1,
    bodyColor: '#175948',
    borderColor: '#C9A24A',
    zariColor: '#F2D27C',
    accentPattern: 'solid',
    neckStyle: 'u',
    craftNote: 'Deep forest raw silk · Hand-beaded U-neck & zari cuffs',
  },
  {
    id: 'rail-full-2',
    name: 'Rani Pink Square-Neck Full Blouse',
    category: 'Full-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 9200,
    image: railFull2,
    bodyColor: '#E30B63',
    borderColor: '#D4A042',
    zariColor: '#F5D57C',
    accentPattern: 'solid',
    neckStyle: 'square',
    craftNote: 'Sculpted square neckline with antique gold brocade sleeve hem',
  },
  {
    id: 'rail-full-3',
    name: 'Periwinkle Zari Full-Sleeve Blouse',
    category: 'Full-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 8600,
    image: railFull3,
    bodyColor: '#4E5898',
    borderColor: '#C9C0D8',
    zariColor: '#E6DEC8',
    accentPattern: 'solid',
    neckStyle: 'u',
    craftNote: 'Soft indigo-lavender mulberry silk · Silver-gold neck work',
  },
  {
    id: 'rail-full-4',
    name: 'Peacock Teal V-Neck Full Blouse',
    category: 'Full-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 9400,
    image: railFull4,
    bodyColor: '#0E5266',
    borderColor: '#C69D48',
    zariColor: '#F0D17E',
    accentPattern: 'solid',
    neckStyle: 'v',
    craftNote: 'Tailored deep V-neck with fine zardosi piping & cuff trim',
  },

  // 4 Half-Sleeve Blouses
  {
    id: 'rail-halfsleeve-1',
    name: 'Temple Emerald Aari Elbow Blouse',
    category: 'Half-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 6800,
    image: railHalfsleeve1,
    bodyColor: '#13543F',
    borderColor: '#D2A441',
    zariColor: '#F4D57A',
    accentPattern: 'solid',
    neckStyle: 'u',
    craftNote: 'Hand-embroidered gold bead U-neck · Elbow-length sleeve',
  },
  {
    id: 'rail-halfsleeve-2',
    name: 'Sindoor Pink Square-Neck Blouse',
    category: 'Half-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 6400,
    image: railHalfsleeve2,
    bodyColor: '#DB0C47',
    borderColor: '#D8A33E',
    zariColor: '#F4D57A',
    accentPattern: 'solid',
    neckStyle: 'square',
    craftNote: 'Pure Kanjivaram raw silk · Square neckline & zari sleeve border',
  },
  {
    id: 'rail-halfsleeve-3',
    name: 'Royal Cobalt Aari Elbow Blouse',
    category: 'Half-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 6900,
    image: railHalfsleeve3,
    bodyColor: '#1C287A',
    borderColor: '#C99B3B',
    zariColor: '#F3D47E',
    accentPattern: 'solid',
    neckStyle: 'u',
    craftNote: 'Rich cobalt silk · Antique gold kasu neckline embroidery',
  },
  {
    id: 'rail-halfsleeve-4',
    name: 'Turmeric Saffron Tissue Blouse',
    category: 'Half-Sleeve Blouses',
    origin: 'Atelier Tailored',
    price: 6500,
    image: railHalfsleeve4,
    bodyColor: '#DE8F0B',
    borderColor: '#C86D14',
    zariColor: '#F7DC82',
    accentPattern: 'solid',
    neckStyle: 'square',
    craftNote: 'Sunlit saffron mulberry silk with gold tissue sleeve cuffs',
  },
];

export const DRAPE_SPOTLIGHTS: DrapeSpotlight[] = [
  {
    id: 'drape-adakku',
    title: 'Adakku Temple Crimson',
    weave: 'Kanchipuram Pure Zari',
    weight: '680g Fluid Drape',
    zariPurity: '2G Silver-Gold Zari',
    price: 42500,
    caption:
      'Cut in continuous 6.2-meter drape so the pallu floats softly with each step across sunlit courtyards.',
    image: editorialDrapeMotion,
    accentColor: '#9E1B32',
  },
  {
    id: 'drape-mayil',
    title: 'Mayil Peacock Zari',
    weave: 'Arni Shot-Silk Korvai',
    weight: '620g Featherweight',
    zariPurity: 'Antique Matte Zari',
    price: 31200,
    caption:
      'Subtle turquoise and golden-ochre cross-threads shimmer without stiffness, pleating effortlessly at the waist.',
    image: lookPeacockTeal,
    accentColor: '#196B7D',
  },
  {
    id: 'drape-ivory',
    title: 'Kanchi Ivory Heirloom',
    weave: '3-Ply Mulberry Temple',
    weight: '640g Structured Silk',
    zariPurity: 'Pure Tested Gold Zari',
    price: 38500,
    caption:
      'Crisp architectural pleats paired with an opulent hand-beaten zari border crafted over 18 days on a pit loom.',
    image: lookIvoryGold,
    accentColor: '#C59A45',
  },
  {
    id: 'drape-rani',
    title: 'Rani Brocade Sangeet',
    weave: 'Banarasi-Kanchi Fusion',
    weight: '690g Regal Fall',
    zariPurity: 'Kadwa Floral Zari',
    price: 34900,
    caption:
      'Luminous magenta mulberry silk weighted gently by its handwoven pallu for effortless movement through evening festivities.',
    image: lookRaniMagenta,
    accentColor: '#B5176E',
  },
];

export const MOTION_REELS: MotionReelItem[] = [
  {
    id: 'reel-poovai',
    title: 'Poovai Kanjivaram',
    subtitle: 'Hand-thrown floral gold zari on pure crimson silk.',
    duration: '0:24',
    price: 39800,
    weave: 'Kanchipuram · 18-day loom',
    story:
      'Woven by fourth-generation master weavers in Kanchipuram with traditional temple gopuram borders.',
    image: lookCrimsonBridal,
    accentColor: '#9E1B32',
  },
  {
    id: 'reel-marina',
    title: 'Marina Morning',
    subtitle: 'Ivory mulberry silk kissed with dawn-gold tissue.',
    duration: '0:19',
    price: 38500,
    weave: 'Kanchipuram · Ivory Tissue',
    story:
      'Luminous unbleached silk crafted for morning rituals, sunlit verandas, and quiet timeless luxury.',
    image: lookIvoryGold,
    accentColor: '#C59A45',
  },
  {
    id: 'reel-kaali',
    title: 'Kaali Banarasi',
    subtitle: 'Midnight plum brocade with antique Kadwa vines.',
    duration: '0:28',
    price: 44200,
    weave: 'Varanasi · Kadwa Loom',
    story:
      'Deep ceremonial plum silk that catches warm candlelight across delicate hand-woven gold jaal.',
    image: lookRaniMagenta,
    imageFilter: 'hue-rotate(-48deg) brightness(0.86) contrast(1.08)',
    accentColor: '#3A1C56',
  },
  {
    id: 'reel-radhai',
    title: 'Radhai Pattu',
    subtitle: 'Peacock korvai teal with sunlit mustard pallu.',
    duration: '0:21',
    price: 31200,
    weave: 'Arni · Shot-Silk Korvai',
    story:
      'A celebrated South Indian classic pairing deep peacock waters with saffron temple gold.',
    image: lookPeacockTeal,
    accentColor: '#196B7D',
  },
  {
    id: 'reel-ponni',
    title: 'Ponni Kanjivaram',
    subtitle: 'Rani magenta silk draped in radiant zari.',
    duration: '0:26',
    price: 34900,
    weave: 'Kanchipuram · Floral Butta',
    story:
      'Bold ceremonial rani silk finished with hand-knotted tassels and pure zari selvages.',
    image: lookRaniMagenta,
    accentColor: '#B5176E',
  },
];

export const BRIDAL_ARCHES: BridalArchItem[] = [
  {
    id: 'bridal-ivory',
    title: 'Mandapam Ivory Tissue',
    ceremony: 'Morning Engagement',
    price: 41500,
    zariNote: 'Pure gold tissue pallu · 21 days on loom',
    image: lookIvoryGold,
    accentColor: '#C59A45',
  },
  {
    id: 'bridal-peacock',
    title: 'Mayil Korvai Pattu',
    ceremony: 'Mehendi & Nalangu',
    price: 35800,
    zariNote: 'Peacock korvai weave · 16 days on loom',
    image: lookPeacockTeal,
    accentColor: '#196B7D',
  },
  {
    id: 'bridal-crimson',
    title: 'Bandhej Muhurtham Silk',
    ceremony: 'Sacred Muhurtham',
    price: 54900,
    zariNote: 'Triple-shuttle pure 2G zari · 28 days on loom',
    image: lookCrimsonBridal,
    accentColor: '#9E1B32',
  },
  {
    id: 'bridal-magenta',
    title: 'Rani Sangeet Brocade',
    ceremony: 'Sangeet Evening',
    price: 43200,
    zariNote: 'All-over zari floral jaal · 22 days on loom',
    image: lookRaniMagenta,
    accentColor: '#B5176E',
  },
  {
    id: 'bridal-emerald',
    title: 'Maragatham Reception Silk',
    ceremony: 'Grand Reception',
    price: 46500,
    zariNote: 'Antique gold & emerald warp · 24 days on loom',
    image: lookPeacockTeal,
    imageFilter: 'hue-rotate(-36deg) saturate(1.15)',
    accentColor: '#16654B',
  },
];

export const LOOM_SILK_OPTIONS: LoomSilkOption[] = [
  {
    id: 'loom-muga-ivory',
    name: 'Muga Ivory Silk',
    origin: 'Assam & Kanchi',
    price: 19800,
    primaryHex: '#E5D3B3',
    secondaryHex: '#C59A45',
    zariHex: '#FFF1C9',
    pattern: 'tissue',
    description: 'Naturally golden-cream mulberry warp with whisper-fine shimmer.',
  },
  {
    id: 'loom-koorai-checks',
    name: 'Koorai Madras Checks',
    origin: 'Koorainadu',
    price: 17550,
    primaryHex: '#D88D1D',
    secondaryHex: '#8E172E',
    zariHex: '#F7D881',
    pattern: 'checks',
    description: 'Crisp heritage check threads in saffron gold and temple vermilion.',
  },
  {
    id: 'loom-banarasi-temple',
    name: 'Banarasi Temple Brocade',
    origin: 'Varanasi',
    price: 26460,
    primaryHex: '#9E1B32',
    secondaryHex: '#5C0B1B',
    zariHex: '#F4CE6A',
    pattern: 'brocade',
    description: 'Dense crimson silk interlaced with pure gold temple brocade.',
  },
  {
    id: 'loom-peacock-korvai',
    name: 'Peacock Korvai Silk',
    origin: 'Arni',
    price: 18400,
    primaryHex: '#196F82',
    secondaryHex: '#0C4352',
    zariHex: '#E8C262',
    pattern: 'korvai',
    description: 'Luminous teal-blue silk with dual-tone iridescence.',
  },
  {
    id: 'loom-rani-magenta',
    name: 'Rani Magenta Pattu',
    origin: 'Kanchipuram',
    price: 21200,
    primaryHex: '#B61A72',
    secondaryHex: '#6E0E45',
    zariHex: '#F7D47A',
    pattern: 'temple',
    description: 'Vibrant festive magenta spun from twisted 3-ply mulberry.',
  },
  {
    id: 'loom-emerald-pattu',
    name: 'Maragatham Emerald',
    origin: 'Kanchipuram',
    price: 20500,
    primaryHex: '#156B4E',
    secondaryHex: '#0B3E2D',
    zariHex: '#ECC868',
    pattern: 'korvai',
    description: 'Jewel forest-green thread prized for grand contrast borders.',
  },
  {
    id: 'loom-midnight-indigo',
    name: 'Palace Indigo Brocade',
    origin: 'Varanasi',
    price: 22900,
    primaryHex: '#2C1F5C',
    secondaryHex: '#160E33',
    zariHex: '#EBD083',
    pattern: 'brocade',
    description: 'Deep twilight indigo thread accented with silver-gold zari.',
  },
  {
    id: 'loom-sindoor-zari',
    name: 'Sindoor Pure Zari',
    origin: 'Kanchipuram',
    price: 24800,
    primaryHex: '#D83B1C',
    secondaryHex: '#8C1B0B',
    zariHex: '#FFE08A',
    pattern: 'temple',
    description: 'Auspicious vermilion weft woven with gleaming bridal gold.',
  },
  {
    id: 'loom-saffron-tissue',
    name: 'Saffron Gold Tissue',
    origin: 'Dharmavaram',
    price: 18900,
    primaryHex: '#E0A326',
    secondaryHex: '#9C6208',
    zariHex: '#FFF0B8',
    pattern: 'tissue',
    description: 'Radiant turmeric-gold tissue yarn catching golden-hour light.',
  },
];
