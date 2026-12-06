"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useInView, useAnimation } from "framer-motion";
import { ArrowRight } from "lucide-react";

import SatinRibbon from "@/components/ui/SatinRibbon";

function AnimatedSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) controls.start("visible");
  }, [isInView, controls]);

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={controls}
      variants={{
        hidden: { opacity: 0, y: 32 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.46, 0.45, 0.94] } },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// ============================================================
// HERO SECTION (Hero 52 with WebGL Gold Satin Ribbon & Soulfit Palette)
// ============================================================
export function HeroSection() {
  return (
    <section className="relative min-h-[85vh] lg:min-h-screen flex items-start justify-center overflow-hidden bg-[#111111]">
      {/* Animated WebGL Satin Ribbon Shader in Soulfit Luxury Gold & Charcoal palette */}
      <div className="absolute inset-0 pointer-events-auto">
        <SatinRibbon
          background="#111111"
          ribbonColor="#D6B46A"
          filamentColor="#F5E2B3"
          bands={5}
          speed={35}
          hover={150}
          ribbon={{
            ribbonWidth: 120,
            flow: 110,
            sheen: 140,
            filament: 120,
          }}
        />
      </div>

      {/* Subtle vignettes and dark gradient overlay so text remains razor-sharp and high-contrast */}
      <div className="absolute inset-0 bg-[#111111]/70 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#111111] via-[#111111]/80 to-transparent pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-transparent to-[#111111] pointer-events-none" />

      {/* Content Container */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-28 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-8 items-center">
          {/* Logo Showcase: First on mobile (order-1), second on desktop (lg:order-2, lg:col-span-5) */}
          <div className="order-1 lg:order-2 lg:col-span-5 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="relative flex items-center justify-center"
            >
              {/* Gold radiant glow backlight behind logo */}
              <div className="w-56 h-56 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-full bg-[#D6B46A]/25 blur-3xl absolute inset-0 m-auto animate-pulse" />
              <div className="relative w-48 h-48 sm:w-64 sm:h-64 md:w-80 md:h-80 lg:w-96 lg:h-96">
                <Image
                  src="/hero-logo.png"
                  alt="Soulfit Fashions Logo"
                  fill
                  sizes="(max-width: 640px) 192px, (max-width: 768px) 256px, (max-width: 1024px) 320px, 384px"
                  className="object-contain drop-shadow-[0_0_50px_rgba(214,180,106,0.65)]"
                  priority
                />
              </div>
            </motion.div>
          </div>

          {/* Content: Second on mobile (order-2), first on desktop (lg:order-1, lg:col-span-7) */}
          <div className="order-2 lg:order-1 lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left">
            {/* Pill Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[#D6B46A]/50 bg-[#111111]/90 backdrop-blur-md text-[#E8C87A] text-xs font-body font-semibold tracking-[0.25em] uppercase mb-6 shadow-[0_4px_20px_rgba(0,0,0,0.8)]">
                <span className="w-1.5 h-1.5 rounded-full bg-[#E8C87A] animate-ping" />
                Haute Couture & Festive Pret
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
              className="font-heading text-4xl sm:text-5xl lg:text-5xl xl:text-6xl text-[#FFFFFF] leading-[1.3] sm:leading-[1.28] lg:leading-[1.25] mb-6 tracking-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.9)]"
            >
              <span className="block mb-2 sm:mb-3">Draped in Elegance,</span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-[#FFF2D1] via-[#E8C87A] to-[#D6B46A] italic pb-1 drop-shadow-[0_2px_12px_rgba(0,0,0,0.7)]">
                Crafted for You.
              </span>
            </motion.h1>

            {/* Subtitle */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.35 }}
              className="text-[#F1ECE1] text-base sm:text-lg leading-relaxed mb-8 max-w-xl font-normal drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]"
            >
              Step into the luxury world of Soulfit Fashions. From heirloom sarees and regal lehengas to effortless western silhouettes, every attire is designed to dress your soul.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
            >
              <Link
                href="/shop"
                className="btn-gold w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-3.5 rounded-full text-xs font-medium tracking-widest uppercase shadow-[0_4px_24px_rgba(214,180,106,0.3)] hover:shadow-[0_6px_30px_rgba(214,180,106,0.45)] transition-all transform hover:-translate-y-0.5"
              >
                Explore Collections
                <ArrowRight size={16} />
              </Link>
              <Link
                href="/custom-stitching"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full border border-[#D6B46A]/50 bg-[#161616]/60 backdrop-blur-md text-[#F8F5EF] hover:text-[#D6B46A] text-xs font-medium tracking-widest uppercase hover:bg-[#D6B46A]/10 hover:border-[#D6B46A] transition-all transform hover:-translate-y-0.5"
              >
                Custom Stitching
              </Link>
            </motion.div>

            {/* Key Trust Stats bar */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.7 }}
              className="grid grid-cols-3 gap-6 sm:gap-10 mt-10 pt-8 border-t border-[#D6B46A]/20 w-full max-w-lg"
            >
              {[
                { label: "Bespoke Styles", value: "500+" },
                { label: "Happy Patrons", value: "2,000+" },
                { label: "Curated Categories", value: "10+" },
              ].map((stat) => (
                <div key={stat.label} className="text-center lg:text-left">
                  <p className="font-heading text-xl sm:text-2xl text-[#D6B46A] font-medium">{stat.value}</p>
                  <p className="text-[11px] sm:text-xs text-[#8E8679] mt-0.5 uppercase tracking-wider">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// FEATURED CATEGORIES
// ============================================================
const demoCategories = [
  { name: "Sarees", slug: "sarees", emoji: "🎀" },
  { name: "Kurtis & Kurtas", slug: "kurtis", emoji: "✨" },
  { name: "Salwar Suits", slug: "salwar-suits", emoji: "👗" },
  { name: "Western Wear", slug: "western-wear", emoji: "💃" },
  { name: "Lehengas", slug: "lehengas", emoji: "🌸" },
  { name: "Co-ord Sets", slug: "co-ord-sets", emoji: "💫" },
  { name: "Tops & Tunics", slug: "tops-tunics", emoji: "👚" },
  { name: "Bottom Wear", slug: "bottom-wear", emoji: "👖" },
  { name: "Nightwear", slug: "nightwear", emoji: "🌙" },
  { name: "Accessories", slug: "accessories", emoji: "💍" },
];

export function ShopByCategorySection() {
  return (
    <section className="py-20 bg-[#F8F5EF]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center mb-14">
          <span className="text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase">
            Explore
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl text-[#111111] mt-2">
            Shop by Category
          </h2>
        </AnimatedSection>

        <div suppressHydrationWarning className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {demoCategories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
            >
              <Link
                href={`/shop?category=${cat.slug}`}
                className="group flex flex-col items-center gap-4 p-6 bg-white border border-[#EDE5D8] hover:border-[#D6B46A] transition-all duration-300 rounded-sm"
              >
                <div
                  suppressHydrationWarning
                  className="w-16 h-16 rounded-full bg-[#EDE5D8] flex items-center justify-center text-2xl group-hover:bg-[#D6B46A]/10 transition-colors"
                >
                  {cat.emoji}
                </div>
                <span className="font-body text-sm font-medium text-[#242424] group-hover:text-[#D6B46A] transition-colors text-center">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============================================================
// ABOUT SNIPPET
// ============================================================
export function AboutSnippetSection() {
  return (
    <section className="py-20 bg-[#111111] text-white overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection>
            <span className="text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase">
              Our Story
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl text-white mt-3 mb-6">
              Fashion That Fits
              <br />
              <span className="text-[#D6B46A] italic">Your Soul</span>
            </h2>
            <p className="text-[#A09080] leading-relaxed mb-6">
              Soulfit Fashions was born from a passion for making every woman
              feel beautiful, confident, and uniquely herself. We carefully curate
              premium ethnic and contemporary styles that celebrate the richness of
              Indian fashion while embracing modern sensibilities.
            </p>
            <p className="text-[#A09080] leading-relaxed mb-8">
              From traditional handcrafted pieces to contemporary silhouettes, our
              collection is a reflection of the diverse, beautiful women we serve.
              Every fabric, every stitch, every detail is chosen with intention and love.
            </p>
            <Link href="/about" className="btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-sm text-sm">
              Learn More About Us
              <ArrowRight size={14} />
            </Link>
          </AnimatedSection>

          <AnimatedSection className="grid grid-cols-2 gap-6">
            {[
              { title: "Premium Quality", desc: "Carefully selected fabrics and craftsmanship" },
              { title: "Custom Stitching", desc: "Tailored to your perfect fit" },
              { title: "Free Shipping", desc: "On orders above ₹999" },
              { title: "Easy Returns", desc: "Hassle-free exchange policy" },
            ].map((item) => (
              <div key={item.title} className="p-6 border border-[#D6B46A]/20 hover:border-[#D6B46A] transition-colors">
                <h3 className="font-heading text-lg text-[#D6B46A] mb-2">{item.title}</h3>
                <p className="text-sm text-[#A09080]">{item.desc}</p>
              </div>
            ))}
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ============================================================
// CUSTOM STITCHING BANNER
// ============================================================
export function CustomStitchingBanner() {
  return (
    <section className="py-20 bg-[#EDE5D8]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection className="text-center">
          <span className="text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase">
            Exclusive Service
          </span>
          <h2 className="font-heading text-4xl sm:text-5xl text-[#111111] mt-3 mb-4">
            Custom Stitching
          </h2>
          <p className="text-[#777777] max-w-xl mx-auto mb-8 text-lg leading-relaxed">
            Get your dream outfit tailored to perfection. Share your vision with us
            and we&apos;ll bring it to life with exquisite craftsmanship.
          </p>
          <Link
            href="/custom-stitching"
            className="btn-gold inline-flex items-center gap-2 px-8 py-4 rounded-sm"
          >
            Request Custom Stitching
            <ArrowRight size={16} />
          </Link>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ============================================================
// WHATSAPP FLOAT
// ============================================================
export function WhatsAppFloat() {
  const phone = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "919345977432";
  return (
    <a
      href={`https://wa.me/${phone}?text=Hi%2C%20I%27m%20interested%20in%20your%20collection!`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-luxury hover:scale-110 transition-transform"
      aria-label="Chat on WhatsApp"
    >
      <svg viewBox="0 0 24 24" className="w-7 h-7 fill-white">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    </a>
  );
}
