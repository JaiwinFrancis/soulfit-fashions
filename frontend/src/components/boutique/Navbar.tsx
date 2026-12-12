'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
}

const NAV_LINKS = [
  { label: 'Try the Look', href: '#try-the-look' },
  { label: 'Pick a Silk', href: '#pick-a-silk' },
  { label: 'The Rail', href: '#the-rail' },
  { label: 'Bridal', href: '#bridal-collection' },
  { label: 'The Loom', href: '#the-loom' },
];

export default function Navbar({ bagCount, onOpenBag }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#111111]/95 backdrop-blur-md border-b border-[#E8CC8A]/20 shadow-sm'
          : 'bg-gradient-to-b from-black/75 via-black/35 to-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Old Frontend Brand Logo & Wordmark */}
        <a
          href="#top"
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C169]"
        >
          <span className="relative w-9 h-9 shrink-0">
            <Image
              src="/hero-logo.png"
              alt="Soulfit Fashions Logo"
              fill
              sizes="36px"
              className="object-contain"
            />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-xl sm:text-[22px] font-bold tracking-[0.16em] text-white">
              SOULFIT
            </span>
            <span className="text-[9px] tracking-[0.26em] text-[#E5C169] uppercase mt-0.5">
              Fashions
            </span>
          </span>
        </a>

        {/* Zone 2: 5 Concise Single-Line Text Navigation Links */}
        <nav
          aria-label="Primary"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-white/85"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-white transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-[#E5C169] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E5C169]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Drawer Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBag}
            aria-label={`Open shopping bag, ${bagCount} items`}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium text-[#111111] bg-[#F5E4B8] hover:bg-[#FCEEC8] rounded-full transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E5C169]"
          >
            <ShoppingBag className="w-4 h-4 text-[#111111]" aria-hidden="true" />
            <span>Bag</span>
            <span className="tabular-nums font-semibold text-[#7A5912]">
              ({bagCount})
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 text-white hover:bg-white/10 rounded-full transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Panel */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile"
            className="md:hidden bg-[#111111] border-t border-[#E8CC8A]/20 px-6 py-4 flex flex-col gap-3"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="py-2 text-base font-medium text-white/90 hover:text-white border-b border-white/10 last:border-none"
              >
                {link.label}
              </a>
            ))}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
