import Link from "next/link";
import { Phone, Mail, MapPin } from "lucide-react";
import type { SiteSettings } from "@/lib/settings";

const footerLinks = {
  shop: [
    { label: "New Arrivals", href: "/shop?filter=new" },
    { label: "Best Sellers", href: "/shop?filter=bestsellers" },
    { label: "Collections", href: "/collections" },
    { label: "Custom Stitching", href: "/custom-stitching" },
  ],
  info: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Shipping Policy", href: "/shipping-policy" },
    { label: "Returns & Exchange", href: "/return-policy" },
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms" },
  ],
  account: [
    { label: "My Account", href: "/account" },
    { label: "Order History", href: "/account/orders" },
    { label: "Wishlist", href: "/account/wishlist" },
    { label: "Track Order", href: "/account/track-order" },
    { label: "Admin Portal", href: "/admin" },
  ],
};

export default function Footer({ settings }: { settings?: SiteSettings }) {
  const whatsapp =
    settings?.general?.business_whatsapp ||
    process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP ||
    "919443642070";
  const phone = settings?.general?.business_phone || "+91 94436 42070";
  const email =
    settings?.general?.business_email || "support@soulfitfashions.com";
  const address =
    settings?.general?.business_address ||
    "Fashion Boulevard, MG Road, Bengaluru, Karnataka 560001";
  const instagram = settings?.general?.social_instagram || "https://instagram.com/soulfitfashions";
  const facebook = settings?.general?.social_facebook || "https://facebook.com/soulfitfashions";
  const pinterest = "https://pinterest.com/soulfitfashions";

  return (
    <footer
      suppressHydrationWarning
      className="relative bg-[#080808] text-[#F8F5EF] overflow-hidden select-none border-t border-[#D6A84F]/25"
    >
      {/* ======================================================= */}
      {/* 1. DECORATIVE BACKGROUND ELEMENTS (SVG WAVES & FLORALS) */}
      {/* ======================================================= */}

      {/* Top-Left Flowing Gold Waves */}
      <div className="absolute top-0 left-0 w-[420px] h-[220px] pointer-events-none opacity-40 sm:opacity-55">
        <svg
          viewBox="0 0 420 220"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="waveGradTL1" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F2C46D" stopOpacity="0.8" />
              <stop offset="45%" stopColor="#D6A84F" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#A87B2E" stopOpacity="0" />
            </linearGradient>
            <linearGradient id="waveGradTL2" x1="0%" y1="0%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#F7DBA1" stopOpacity="0.6" />
              <stop offset="60%" stopColor="#D6A84F" stopOpacity="0.3" />
              <stop offset="100%" stopColor="#080808" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M-40,120 Q80,20 240,40 T420,0"
            stroke="url(#waveGradTL1)"
            strokeWidth="2.2"
            fill="none"
          />
          <path
            d="M-50,70 Q110,-10 280,30 T450,15"
            stroke="url(#waveGradTL2)"
            strokeWidth="1.2"
            fill="none"
          />
          <path
            d="M-20,150 Q120,60 300,70 T440,30"
            stroke="url(#waveGradTL1)"
            strokeWidth="0.8"
            strokeDasharray="4 6"
            fill="none"
            opacity="0.6"
          />
        </svg>
      </div>

      {/* Bottom-Right Flowing Gold Waves */}
      <div className="absolute bottom-0 right-0 w-[520px] h-[240px] pointer-events-none opacity-40 sm:opacity-55">
        <svg
          viewBox="0 0 520 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <defs>
            <linearGradient id="waveGradBR1" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#A87B2E" stopOpacity="0" />
              <stop offset="40%" stopColor="#D6A84F" stopOpacity="0.5" />
              <stop offset="100%" stopColor="#F2C46D" stopOpacity="0.85" />
            </linearGradient>
            <linearGradient id="waveGradBR2" x1="0%" y1="100%" x2="100%" y2="20%">
              <stop offset="0%" stopColor="#080808" stopOpacity="0" />
              <stop offset="50%" stopColor="#D6A84F" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#F7DBA1" stopOpacity="0.65" />
            </linearGradient>
          </defs>
          <path
            d="M0,230 Q180,180 340,210 T560,130"
            stroke="url(#waveGradBR1)"
            strokeWidth="2.4"
            fill="none"
          />
          <path
            d="M50,240 Q220,150 400,185 T580,100"
            stroke="url(#waveGradBR2)"
            strokeWidth="1.3"
            fill="none"
          />
          <path
            d="M20,210 Q200,120 380,160 T560,70"
            stroke="url(#waveGradBR1)"
            strokeWidth="0.75"
            strokeDasharray="5 7"
            fill="none"
            opacity="0.5"
          />
        </svg>
      </div>

      {/* Left Edge Minimal Floral Line-Art Illustration */}
      <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-64 pointer-events-none opacity-20 sm:opacity-30">
        <svg
          viewBox="0 0 120 240"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M-10,210 C20,160 50,110 30,30"
            stroke="#D6A84F"
            strokeWidth="1.2"
          />
          <path
            d="M30,30 C55,40 60,65 40,75 C20,85 15,50 30,30 Z"
            stroke="#D6A84F"
            strokeWidth="1"
            fill="#D6A84F"
            fillOpacity="0.05"
          />
          <path
            d="M38,60 C70,75 75,100 55,110 C35,120 25,85 38,60 Z"
            stroke="#D6A84F"
            strokeWidth="1"
            fill="#D6A84F"
            fillOpacity="0.05"
          />
          <path
            d="M28,115 C55,130 58,155 42,165 C26,175 18,140 28,115 Z"
            stroke="#D6A84F"
            strokeWidth="1"
            fill="#D6A84F"
            fillOpacity="0.05"
          />
        </svg>
      </div>

      {/* Right Edge Minimal Floral Line-Art Illustration */}
      <div className="absolute right-0 top-1/3 -translate-y-1/2 w-44 h-72 pointer-events-none opacity-20 sm:opacity-35">
        <svg
          viewBox="0 0 160 260"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full transform -scale-x-100"
        >
          <path
            d="M-10,230 C30,170 70,110 40,20"
            stroke="#D6A84F"
            strokeWidth="1.3"
          />
          <path
            d="M40,20 C75,32 80,65 52,78 C24,91 18,48 40,20 Z"
            stroke="#D6A84F"
            strokeWidth="1.1"
            fill="#D6A84F"
            fillOpacity="0.06"
          />
          <path
            d="M50,58 C90,75 95,110 68,122 C41,134 30,90 50,58 Z"
            stroke="#D6A84F"
            strokeWidth="1.1"
            fill="#D6A84F"
            fillOpacity="0.06"
          />
          <path
            d="M38,125 C75,142 78,172 55,185 C32,198 22,155 38,125 Z"
            stroke="#D6A84F"
            strokeWidth="1"
            fill="#D6A84F"
            fillOpacity="0.05"
          />
        </svg>
      </div>

      {/* ======================================================= */}
      {/* 2. MAIN FOOTER CONTENT GRID                             */}
      {/* ======================================================= */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          
          {/* COLUMN 1: BRAND INFORMATION (5 cols on Desktop) */}
          <div className="lg:col-span-5 lg:pr-10 lg:border-r lg:border-[#D6A84F]/25 flex flex-col items-start">
            
            {/* Brand Logo & Tagline */}
            <Link href="/" className="inline-block group mb-4">
              <h3 className="font-heading text-3xl sm:text-4xl font-bold tracking-[0.08em] text-[#FFFFFF] leading-none">
                SOULFIT
              </h3>
              <div className="flex items-center gap-2 mt-2">
                <span className="h-[1px] w-6 bg-[#D6A84F]" />
                <span className="text-[10px] sm:text-[11px] tracking-[0.3em] text-[#D6A84F] uppercase font-body font-medium">
                  FASHIONS
                </span>
                <span className="h-[1px] w-6 bg-[#D6A84F]" />
              </div>
            </Link>

            {/* Description */}
            <p className="text-xs sm:text-sm text-[#A09080] font-light leading-relaxed max-w-sm mb-6 mt-2">
              Premium women&apos;s fashion that blends elegance, comfort and
              everyday style. Discover handpicked collections crafted with love
              and care.
            </p>

            {/* Social Media Outlined Circular Icons */}
            <div className="flex items-center gap-3 mb-8">
              {/* Instagram */}
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6A84F]/60 flex items-center justify-center text-[#D6A84F] hover:bg-[#D6A84F] hover:text-[#080808] hover:border-[#D6A84F] transition-all duration-300 hover:scale-105 shadow-xs"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              {/* Facebook */}
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6A84F]/60 flex items-center justify-center text-[#D6A84F] hover:bg-[#D6A84F] hover:text-[#080808] hover:border-[#D6A84F] transition-all duration-300 hover:scale-105 shadow-xs"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>

              {/* Pinterest */}
              <a
                href={pinterest}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6A84F]/60 flex items-center justify-center text-[#D6A84F] hover:bg-[#D6A84F] hover:text-[#080808] hover:border-[#D6A84F] transition-all duration-300 hover:scale-105 shadow-xs"
                aria-label="Pinterest"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 0C5.373 0 0 5.372 0 12c0 5.084 3.163 9.426 7.627 11.174-.105-.949-.2-2.405.042-3.441.218-.937 1.407-5.965 1.407-5.965s-.359-.719-.359-1.782c0-1.668.967-2.914 2.171-2.914 1.023 0 1.518.769 1.518 1.69 0 1.029-.655 2.568-.994 3.995-.283 1.194.599 2.169 1.777 2.169 2.133 0 3.772-2.249 3.772-5.495 0-2.873-2.064-4.882-5.012-4.882-3.414 0-5.418 2.561-5.418 5.207 0 1.031.397 2.138.893 2.738.098.119.112.224.083.345-.09.375-.291 1.199-.334 1.357-.057.24-.19.291-.437.175-1.631-.758-2.65-3.138-2.65-5.052 0-4.113 2.989-7.89 8.621-7.89 4.526 0 8.044 3.226 8.044 7.538 0 4.498-2.836 8.118-6.772 8.118-1.322 0-2.564-.687-2.991-1.498l-.814 3.107c-.294 1.131-1.089 2.548-1.621 3.421 1.229.38 2.535.586 3.89.586 6.627 0 12-5.373 12-12 0-6.628-5.373-12-12-12z" />
                </svg>
              </a>

              {/* WhatsApp */}
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6A84F]/60 flex items-center justify-center text-[#D6A84F] hover:bg-[#D6A84F] hover:text-[#080808] hover:border-[#D6A84F] transition-all duration-300 hover:scale-105 shadow-xs"
                aria-label="WhatsApp"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766.001-3.187-2.575-5.77-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.693.078-2.228-.558-1.921-.796-3.153-2.753-3.249-2.881-.096-.128-.773-1.03-0.773-1.963 0-.934.489-1.393.663-1.583.174-.191.38-.239.507-.239.127 0 .253.002.365.007.118.006.277-.045.433.33.161.389.549 1.336.597 1.433.048.097.08.212.016.34-.064.127-.096.206-.191.318-.095.111-.201.248-.287.333-.095.095-.195.198-.084.388.111.19.493.813 1.057 1.315.727.648 1.341.85 1.531.945.191.096.302.08.414-.048.111-.127.476-.556.603-.746.127-.19.254-.159.428-.095.175.063 1.111.524 1.302.619.19.095.317.143.365.222.048.079.048.46-.096.865z" />
                  <path d="M12.004 2C6.48 2 2 6.48 2 12c0 1.81.488 3.51 1.338 4.975L2 22l5.176-1.314A9.957 9.957 0 0012.004 22C17.524 22 22 17.52 22 12s-4.476-10-9.996-10zm0 18.2c-1.637 0-3.155-.494-4.425-1.34l-.317-.212-3.071.78.82-2.993-.234-.337A8.16 8.16 0 013.8 12c0-4.526 3.678-8.2 8.204-8.2 4.526 0 8.2 3.674 8.2 8.2 0 4.526-3.674 8.2-8.2 8.2z" />
                </svg>
              </a>
            </div>

            {/* Contact Details with Gold Icons */}
            <div className="space-y-3 text-xs sm:text-sm text-[#A09080]">
              <div className="flex items-center gap-3">
                <Phone size={14} className="text-[#D6A84F] shrink-0" />
                <a
                  href={`tel:${phone.replace(/\s+/g, "")}`}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {phone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={14} className="text-[#D6A84F] shrink-0" />
                <a
                  href={`mailto:${email}`}
                  className="hover:text-[#FFFFFF] transition-colors"
                >
                  {email}
                </a>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={14} className="text-[#D6A84F] mt-1 shrink-0" />
                <span className="leading-relaxed">{address}</span>
              </div>
            </div>
          </div>

          {/* RIGHT SIDE: 3 NAVIGATION COLUMNS (7 cols on Desktop) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-8 lg:pl-6">
            
            {/* COLUMN 2: SHOP */}
            <div>
              <h4 className="font-heading text-lg sm:text-xl text-[#F2C46D] tracking-wide mb-2">
                Shop
              </h4>
              <div className="h-[1px] w-8 bg-[#D6A84F]/50 mb-5" />
              <ul className="space-y-3">
                {footerLinks.shop.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-[#A09080] hover:text-[#F2C46D] hover:translate-x-1 inline-block transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 3: INFORMATION */}
            <div>
              <h4 className="font-heading text-lg sm:text-xl text-[#F2C46D] tracking-wide mb-2">
                Information
              </h4>
              <div className="h-[1px] w-8 bg-[#D6A84F]/50 mb-5" />
              <ul className="space-y-3">
                {footerLinks.info.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-[#A09080] hover:text-[#F2C46D] hover:translate-x-1 inline-block transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* COLUMN 4: MY ACCOUNT */}
            <div>
              <h4 className="font-heading text-lg sm:text-xl text-[#F2C46D] tracking-wide mb-2">
                My Account
              </h4>
              <div className="h-[1px] w-8 bg-[#D6A84F]/50 mb-5" />
              <ul className="space-y-3">
                {footerLinks.account.map((link) => (
                  <li key={`${link.href}-${link.label}`}>
                    <Link
                      href={link.href}
                      className="text-xs sm:text-sm text-[#A09080] hover:text-[#F2C46D] hover:translate-x-1 inline-block transition-all duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

          </div>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 3. THIN HORIZONTAL GOLD GRADIENT DIVIDER                */}
      {/* ======================================================= */}
      <div className="max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12">
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#D6A84F]/60 to-transparent" />
      </div>

      {/* ======================================================= */}
      {/* 4. BOTTOM COPYRIGHT SECTION                             */}
      {/* ======================================================= */}
      <div className="relative z-10 max-w-[1440px] mx-auto px-6 sm:px-8 lg:px-12 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#8E8679]">
          <p className="tracking-wide">
            &copy; {new Date().getFullYear()} Soulfit Fashions. All rights reserved.
          </p>
          <p className="flex items-center gap-1.5 tracking-wide">
            <span>Designed with</span>
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="#D6A84F"
              strokeWidth="2"
              className="w-3.5 h-3.5 inline-block text-[#D6A84F]"
            >
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            <span>for fashion lovers.</span>
          </p>
        </div>
      </div>

      {/* ======================================================= */}
      {/* 5. WHATSAPP FLOATING BUTTON (Fixed Bottom-Right)        */}
      {/* ======================================================= */}
      <a
        href={`https://wa.me/${whatsapp}?text=Hi%2C%20I%27m%20interested%20in%20Soulfit%20Fashions!`}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-[0_4px_20px_rgba(37,211,102,0.4)] hover:scale-110 active:scale-95 transition-all duration-300"
        aria-label="Chat with Soulfit Fashions on WhatsApp"
      >
        <svg viewBox="0 0 24 24" className="w-6 h-6 sm:w-7 sm:h-7 fill-white">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
        </svg>
      </a>
    </footer>
  );
}
