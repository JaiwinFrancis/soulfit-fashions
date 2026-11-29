import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Mail,
  MapPin,
  MessageCircle,
} from "lucide-react";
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
    { label: "Return & Exchange", href: "/return-policy" },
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
  const whatsapp = settings?.general?.business_whatsapp || process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "919999999999";
  const phone = settings?.general?.business_phone || "+91 98765 43210";
  const email = settings?.general?.business_email || "support@soulfitfashions.com";
  const address = settings?.general?.business_address || "Bangalore, Karnataka, India";
  const instagram = settings?.general?.social_instagram || "#";
  const facebook = settings?.general?.social_facebook || "#";

  return (
    <footer suppressHydrationWarning className="bg-[#111111] text-[#F8F5EF]">
      {/* Top section */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-6">
              <span className="font-heading text-2xl font-bold tracking-wider text-[#F8F5EF] block">
                SOULFIT
              </span>
              <span className="text-[10px] tracking-[0.25em] text-[#D6B46A] uppercase font-body block -mt-1">
                Fashions
              </span>
            </Link>
            <p className="text-sm text-[#A09080] leading-relaxed max-w-sm mb-6">
              Premium women&apos;s fashion that speaks to the soul. Discover
              elegant ethnic wear, contemporary styles, and bespoke custom
              stitching crafted with love and care.
            </p>

            {/* Social */}
            <div className="flex gap-3 mb-6">
              <a
                href={instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6B46A]/30 flex items-center justify-center text-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#111111] transition-all duration-300"
                aria-label="Instagram"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a
                href={facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6B46A]/30 flex items-center justify-center text-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#111111] transition-all duration-300"
                aria-label="Facebook"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href={`https://wa.me/${whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full border border-[#D6B46A]/30 flex items-center justify-center text-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#111111] transition-all duration-300"
                aria-label="WhatsApp"
              >
                <MessageCircle size={16} />
              </a>
            </div>

            {/* Contact */}
            <div className="space-y-2 text-sm text-[#A09080]">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[#D6B46A]" />
                <a href={`tel:${phone.replace(/\s+/g, '')}`} className="hover:text-[#F8F5EF] transition-colors">{phone}</a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[#D6B46A]" />
                <a href={`mailto:${email}`} className="hover:text-[#F8F5EF] transition-colors">{email}</a>
              </div>
              <div className="flex items-start gap-2">
                <MapPin size={14} className="text-[#D6B46A] mt-1 shrink-0" />
                <span>{address}</span>
              </div>
            </div>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-heading text-lg text-[#D6B46A] mb-4">Shop</h4>
            <ul className="space-y-2.5">
              {footerLinks.shop.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A09080] hover:text-[#D6B46A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-heading text-lg text-[#D6B46A] mb-4">
              Information
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.info.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A09080] hover:text-[#D6B46A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Account */}
          <div>
            <h4 className="font-heading text-lg text-[#D6B46A] mb-4">
              My Account
            </h4>
            <ul className="space-y-2.5">
              {footerLinks.account.map((link) => (
                <li key={`${link.href}-${link.label}`}>
                  <Link
                    href={link.href}
                    className="text-sm text-[#A09080] hover:text-[#D6B46A] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="divider-gold opacity-30" />
      </div>

      {/* Bottom */}
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#666666]">
          <p>
            &copy; {new Date().getFullYear()} Soulfit Fashions. All rights
            reserved.
          </p>
          <p>
            Designed with{" "}
            <span className="text-[#D6B46A]">♥</span> for fashion lovers
          </p>
        </div>
      </div>
    </footer>
  );
}
