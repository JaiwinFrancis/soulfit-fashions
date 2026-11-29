"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { createClient } from "@/lib/supabase/client";
import { getPrimaryImage, formatPrice, getProductPrice } from "@/lib/utils";
import type { Product } from "@/types";

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export default function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [open]);

  const handleClose = () => {
    setQuery("");
    setResults([]);
    onClose();
  };

  useEffect(() => {
    if (!query.trim() || query.length < 2) {
      return;
    }

    const timer = setTimeout(async () => {
      setLoading(true);
      const supabase = createClient();
      const { data } = await supabase
        .from("products")
        .select("*, images:product_images(*), category:categories(name)")
        .eq("is_published", true)
        .ilike("name", `%${query}%`)
        .limit(6);
      setResults((data as Product[]) ?? []);
      setLoading(false);
    }, 350);

    return () => clearTimeout(timer);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, y: -32 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -32 }}
            transition={{ duration: 0.3 }}
            className="fixed top-0 left-0 right-0 z-50 bg-white shadow-luxury"
          >
            <div className="max-w-[800px] mx-auto px-4 py-6">
              {/* Input */}
              <div className="flex items-center gap-3 border-b border-[#EDE5D8] pb-4">
                <Search size={20} className="text-[#D6B46A] flex-shrink-0" />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => {
                    const val = e.target.value;
                    setQuery(val);
                    if (!val.trim() || val.length < 2) {
                      setResults([]);
                    }
                  }}
                  placeholder="Search for products..."
                  className="flex-1 text-lg outline-none font-body text-[#111111] placeholder:text-[#A09080]"
                />
                <button onClick={handleClose} className="p-1 hover:text-[#D6B46A]">
                  <X size={20} />
                </button>
              </div>

              {/* Results */}
              {loading && (
                <div className="py-8 text-center text-sm text-[#777777]">
                  Searching...
                </div>
              )}
              {!loading && results.length > 0 && (
                <div className="pt-4 space-y-3 max-h-[60vh] overflow-y-auto">
                  {results.map((product) => {
                    const { current } = getProductPrice(product);
                    const img = getPrimaryImage(product.images, product.category?.name || product.name);
                    return (
                      <Link
                        key={product.id}
                        href={`/shop/${product.slug}`}
                        onClick={handleClose}
                        className="flex items-center gap-4 p-3 hover:bg-[#F8F5EF] rounded-sm transition-colors"
                      >
                        <div className="w-14 h-16 relative bg-[#F8F5EF] flex-shrink-0 overflow-hidden">
                          <Image src={img} alt={product.name} fill className="object-cover" />
                        </div>
                        <div>
                          <p className="font-heading text-sm text-[#111111]">{product.name}</p>
                          {product.category && (
                            <p className="text-xs text-[#777777]">{(product.category as { name: string }).name}</p>
                          )}
                          <p className="text-sm font-semibold text-[#D6B46A] mt-0.5">{formatPrice(current)}</p>
                        </div>
                      </Link>
                    );
                  })}
                  <Link
                    href={`/shop?q=${encodeURIComponent(query)}`}
                    onClick={handleClose}
                    className="block text-center text-sm text-[#D6B46A] py-3 hover:underline"
                  >
                    View all results for &ldquo;{query}&rdquo;
                  </Link>
                </div>
              )}
              {!loading && query.length >= 2 && results.length === 0 && (
                <div className="py-8 text-center text-sm text-[#777777]">
                  No products found for &ldquo;{query}&rdquo;
                </div>
              )}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
