"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X, ShoppingBag, Trash2, Plus, Minus, ArrowRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
}

export default function CartDrawer({ open, onClose }: CartDrawerProps) {
  const { items, removeItem, updateQuantity, subtotal, totalItems } = useCartStore();

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="cart-overlay fixed inset-0 z-50"
          />

          {/* Drawer */}
          <motion.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-md bg-white flex flex-col shadow-luxury"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-[#EDE5D8]">
              <div className="flex items-center gap-2">
                <ShoppingBag size={20} className="text-[#D6B46A]" />
                <h2 className="font-heading text-xl text-[#111111]">
                  Shopping Cart
                </h2>
                {totalItems() > 0 && (
                  <span className="ml-1 text-sm text-[#777777]">
                    ({totalItems()} {totalItems() === 1 ? "item" : "items"})
                  </span>
                )}
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:text-[#D6B46A] transition-colors"
                aria-label="Close cart"
              >
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center">
                  <ShoppingBag size={48} className="text-[#EDE5D8] mb-4" />
                  <h3 className="font-heading text-xl text-[#111111] mb-2">
                    Your cart is empty
                  </h3>
                  <p className="text-[#777777] text-sm mb-6">
                    Discover our beautiful collection
                  </p>
                  <button
                    onClick={onClose}
                    className="btn-gold px-6 py-3 rounded-sm text-sm"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={`${item.productId}-${item.variantId}`}
                        layout
                        initial={{ opacity: 0, y: 16 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -32 }}
                        transition={{ duration: 0.25 }}
                        className="flex gap-4 py-4 border-b border-[#EDE5D8]/60"
                      >
                        {/* Image */}
                        <Link
                          href={`/shop/${item.slug}`}
                          onClick={onClose}
                          className="flex-shrink-0"
                        >
                          <div className="w-20 h-24 relative bg-[#F8F5EF] overflow-hidden">
                            <Image
                              src={item.imageUrl || "/placeholder-product.jpg"}
                              alt={item.name}
                              fill
                              sizes="80px"
                              className="object-cover"
                            />
                          </div>
                        </Link>

                        {/* Details */}
                        <div className="flex-1 min-w-0">
                          <Link
                            href={`/shop/${item.slug}`}
                            onClick={onClose}
                            className="font-heading text-sm text-[#111111] hover:text-[#D6B46A] transition-colors line-clamp-2"
                          >
                            {item.name}
                          </Link>
                          {(item.size || item.colour) && (
                            <p className="text-xs text-[#777777] mt-1">
                              {[item.size, item.colour].filter(Boolean).join(" · ")}
                            </p>
                          )}
                          <p className="font-body font-semibold text-sm text-[#111111] mt-1">
                            {formatPrice(
                              item.salePrice !== null ? item.salePrice : item.price
                            )}
                          </p>

                          {/* Quantity + Remove */}
                          <div className="flex items-center gap-3 mt-2">
                            <div className="flex items-center border border-[#EDE5D8]">
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.variantId,
                                    item.quantity - 1
                                  )
                                }
                                className="p-1.5 hover:text-[#D6B46A] transition-colors"
                              >
                                <Minus size={12} />
                              </button>
                              <span className="px-3 text-sm font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() =>
                                  updateQuantity(
                                    item.productId,
                                    item.variantId,
                                    item.quantity + 1
                                  )
                                }
                                className="p-1.5 hover:text-[#D6B46A] transition-colors"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <button
                              onClick={() =>
                                removeItem(item.productId, item.variantId)
                              }
                              className="text-[#777777] hover:text-red-500 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="px-6 py-5 border-t border-[#EDE5D8] bg-[#F8F5EF]">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-sm text-[#777777]">Subtotal</span>
                  <span className="font-heading text-xl text-[#111111]">
                    {formatPrice(subtotal())}
                  </span>
                </div>
                <p className="text-xs text-[#777777] mb-4">
                  Shipping and taxes calculated at checkout
                </p>
                <Link
                  href="/checkout"
                  onClick={onClose}
                  className="btn-gold w-full flex items-center justify-center gap-2 py-4 rounded-sm"
                >
                  Proceed to Checkout
                  <ArrowRight size={16} />
                </Link>
                <button
                  onClick={onClose}
                  className="w-full text-center text-sm text-[#777777] hover:text-[#D6B46A] transition-colors mt-3 py-2"
                >
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
