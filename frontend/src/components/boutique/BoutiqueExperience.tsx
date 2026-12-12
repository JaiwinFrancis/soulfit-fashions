'use client';

import { useState } from 'react';
import { Check, ShoppingBag } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CartItem } from '@/lib/boutique-data';
import Navbar from '@/components/boutique/Navbar';
import HeroBoutique from '@/components/boutique/HeroBoutique';
import TryTheLookSection from '@/components/boutique/TryTheLookSection';
import PickASilkSection from '@/components/boutique/PickASilkSection';
import GarmentRailSection from '@/components/boutique/GarmentRailSection';
import DrapeAndMotionSection from '@/components/boutique/DrapeAndMotionSection';
import ThreeSilksLoomSection from '@/components/boutique/ThreeSilksLoomSection';
import Footer from '@/components/boutique/Footer';
import CartDrawer from '@/components/boutique/CartDrawer';
import ExtensionErrorGuard from '@/components/boutique/ExtensionErrorGuard';

export default function BoutiqueExperience() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (incoming: Omit<CartItem, 'quantity'>) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === incoming.id);
      if (existing) {
        return prev.map((item) =>
          item.id === incoming.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...incoming, quantity: 1 }];
    });

    setToastMessage(`Added ${incoming.name} to your bag`);
    window.setTimeout(() => {
      setToastMessage((curr) =>
        curr === `Added ${incoming.name} to your bag` ? null : curr
      );
    }, 2800);
  };

  const handleUpdateQty = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF5E6] text-[#111111]">
      <ExtensionErrorGuard />
      <Navbar bagCount={totalCount} onOpenBag={() => setBagOpen(true)} />

      <main className="flex-1">
        <HeroBoutique />
        <TryTheLookSection onAddToCart={handleAddToCart} />
        <PickASilkSection onAddToCart={handleAddToCart} />
        <GarmentRailSection onAddToCart={handleAddToCart} />
        <DrapeAndMotionSection onAddToCart={handleAddToCart} />
        <ThreeSilksLoomSection onAddToCart={handleAddToCart} />
      </main>

      <Footer />

      <CartDrawer
        open={bagOpen}
        items={cartItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />

      {/* Quiet Toast Feedback on Add to Bag */}
      <AnimatePresence>
        {toastMessage && !bagOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#111111] text-[#FAF3E0] border border-[#E8CC8A]/35 px-4 py-3 rounded-full shadow-xl flex items-center gap-3 text-xs sm:text-sm"
          >
            <span className="w-5 h-5 rounded-full bg-[#E8CC8A] flex items-center justify-center shrink-0">
              <Check className="w-3 h-3 text-[#111111]" aria-hidden="true" />
            </span>
            <span className="truncate">{toastMessage}</span>
            <button
              type="button"
              onClick={() => setBagOpen(true)}
              className="inline-flex items-center gap-1 pl-2 border-l border-white/20 text-[#F2D488] hover:text-white font-medium whitespace-nowrap shrink-0 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
              <span>View Bag</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
