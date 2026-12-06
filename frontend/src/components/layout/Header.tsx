"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Heart,
  ShoppingBag,
  User,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import CartDrawer from "@/components/cart/CartDrawer";
import SearchModal from "@/components/ui/SearchModal";
import type { SiteSettings } from "@/lib/settings";

const emptySubscribe = () => () => {};

const navLinks = [
  { label: "Home", href: "/" },
  {
    label: "Shop",
    href: "/shop",
    children: [
      { label: "All Products", href: "/shop" },
      { label: "Sarees", href: "/shop?category=sarees" },
      { label: "Kurtis & Kurtas", href: "/shop?category=kurtis" },
      { label: "Salwar Suits & Sets", href: "/shop?category=salwar-suits" },
      { label: "Western Wear", href: "/shop?category=western-wear" },
      { label: "Lehengas", href: "/shop?category=lehengas" },
      { label: "Co-ord Sets", href: "/shop?category=co-ord-sets" },
      { label: "Tops & Tunics", href: "/shop?category=tops-tunics" },
      { label: "Bottom Wear", href: "/shop?category=bottom-wear" },
      { label: "Nightwear & Lounge", href: "/shop?category=nightwear" },
      { label: "Dupattas & Accessories", href: "/shop?category=accessories" },
    ],
  },
  { label: "Collections", href: "/collections" },
  { label: "Custom Stitching", href: "/custom-stitching" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header({ settings }: { settings?: SiteSettings }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  const rawCartCount = useCartStore((s) => s.totalItems());
  const rawWishlistCount = useWishlistStore((s) => s.items.length);
  const cartCount = mounted ? rawCartCount : 0;
  const wishlistCount = mounted ? rawWishlistCount : 0;

  const announcement = settings?.general?.announcement || "Free Shipping on Orders Above ₹999 | Cash on Delivery Available";
  const showAnnouncement = settings?.general?.announcement_active !== false;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      {/* Announcement Bar */}
      {showAnnouncement && (
        <div className="announcement-bar py-2 text-center text-xs tracking-wider">
          <p>{announcement}</p>
        </div>
      )}

      {/* Main Header */}
      <header
        suppressHydrationWarning
        className={cn(
          "sticky top-0 z-50 w-full transition-all duration-300",
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_rgba(214,180,106,0.3)]"
            : "bg-white border-b border-[#EDE5D8]"
        )}
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 md:h-20 items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex-shrink-0 flex flex-col">
              <span className="font-heading text-xl md:text-2xl font-bold tracking-wider text-[#111111]">
                SOULFIT
              </span>
              <span className="text-[9px] md:text-[10px] tracking-[0.25em] text-[#D6B46A] uppercase font-body -mt-1">
                Fashions
              </span>
            </Link>

            {/* Desktop Nav */}
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.href}
                  className="relative group"
                  onMouseEnter={() => link.children && setActiveDropdown(link.label)}
                  onMouseLeave={() => setActiveDropdown(null)}
                >
                  <Link
                    href={link.href}
                    className={cn(
                      "flex items-center gap-1 px-4 py-2 text-sm font-body font-medium text-[#242424]",
                      "hover:text-[#D6B46A] transition-colors duration-200 underline-gold"
                    )}
                  >
                    {link.label}
                    {link.children && (
                      <ChevronDown
                        size={14}
                        className="transition-transform duration-200 group-hover:rotate-180"
                      />
                    )}
                  </Link>

                  {/* Dropdown */}
                  {link.children && (
                    <AnimatePresence>
                      {activeDropdown === link.label && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          transition={{ duration: 0.2 }}
                          className="absolute top-full left-0 mt-1 w-48 bg-white border border-[#EDE5D8] shadow-luxury py-2 z-50"
                        >
                          {link.children.map((child) => (
                            <Link
                              key={child.href}
                              href={child.href}
                              className="block px-4 py-2.5 text-sm text-[#242424] hover:text-[#D6B46A] hover:bg-[#F8F5EF] transition-colors"
                            >
                              {child.label}
                            </Link>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  )}
                </div>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center gap-1 sm:gap-2">
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-[#242424] hover:text-[#D6B46A] transition-colors"
                aria-label="Search"
              >
                <Search size={20} />
              </button>

              <Link
                href="/account/wishlist"
                className="relative p-2 text-[#242424] hover:text-[#D6B46A] transition-colors"
                aria-label="Wishlist"
              >
                <Heart size={20} />
                {wishlistCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#D6B46A] text-[10px] font-semibold text-[#111111] flex items-center justify-center">
                    {wishlistCount > 9 ? "9+" : wishlistCount}
                  </span>
                )}
              </Link>

              <button
                onClick={() => setCartOpen(true)}
                className="relative p-2 text-[#242424] hover:text-[#D6B46A] transition-colors"
                aria-label="Shopping cart"
              >
                <ShoppingBag size={20} />
                {cartCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 h-4 w-4 rounded-full bg-[#D6B46A] text-[10px] font-semibold text-[#111111] flex items-center justify-center">
                    {cartCount > 9 ? "9+" : cartCount}
                  </span>
                )}
              </button>

              <Link
                href="/account"
                className="p-2 text-[#242424] hover:text-[#D6B46A] transition-colors hidden sm:block"
                aria-label="Account"
              >
                <User size={20} />
              </Link>

              {/* Mobile menu toggle */}
              <button
                onClick={() => setMobileOpen(!mobileOpen)}
                className="lg:hidden p-2 text-[#242424]"
                aria-label="Menu"
              >
                {mobileOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden bg-white border-t border-[#EDE5D8]"
            >
              <nav className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link) => (
                  <div key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className="block py-3 px-2 text-base font-medium text-[#242424] border-b border-[#EDE5D8]/50 hover:text-[#D6B46A] transition-colors"
                    >
                      {link.label}
                    </Link>
                    {link.children && (
                      <div className="pl-4">
                        {link.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setMobileOpen(false)}
                            className="block py-2 px-2 text-sm text-[#777777] hover:text-[#D6B46A] transition-colors"
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <Link
                  href="/account"
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 py-3 px-2 text-base font-medium text-[#242424] hover:text-[#D6B46A] transition-colors"
                >
                  <User size={18} />
                  My Account
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Cart Drawer */}
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />

      {/* Search Modal */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
