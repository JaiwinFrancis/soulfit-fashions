'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  CheckCircle2,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { FORMAT_INR, type CartItem } from '@/lib/boutique-data';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

interface OrderConfirmation {
  orderId: string;
  customerName: string;
  paymentMethod: string;
  total: number;
  itemCount: number;
}

export default function CartDrawer({
  open,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [step, setStep] = useState<'bag' | 'checkout' | 'confirmed'>('bag');
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'UPI / Card' | 'Cash on Delivery'>('UPI / Card');
  const [formError, setFormError] = useState('');
  const [confirmation, setConfirmation] = useState<OrderConfirmation | null>(
    null
  );

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee = subtotal >= 25000 || subtotal === 0 ? 0 : 450;
  const grandTotal = subtotal + shippingFee;

  const handleClose = () => {
    onClose();
    window.setTimeout(() => {
      if (step === 'confirmed') {
        setStep('bag');
        setConfirmation(null);
      }
    }, 250);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !customerName.trim() ||
      !phone.trim() ||
      !address.trim() ||
      !postalCode.trim()
    ) {
      setFormError('Please fill in your name, phone, address, and postal code.');
      return;
    }
    setFormError('');
    const orderNum = `SF-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setConfirmation({
      orderId: orderNum,
      customerName: customerName.trim(),
      paymentMethod,
      total: grandTotal,
      itemCount: totalCount,
    });
    onClearCart();
    setStep('confirmed');
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs"
          />

          {/* Slide-Over Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            aria-label="Shopping Bag"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md bg-[#FBF5E6] shadow-2xl flex flex-col border-l border-[#E4D3A9]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#E4D3A9] flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag
                  className="w-5 h-5 text-[#9A721E]"
                  aria-hidden="true"
                />
                <h2 className="font-serif text-2xl font-semibold text-[#111111]">
                  {step === 'bag'
                    ? `Your Bag (${totalCount})`
                    : step === 'checkout'
                      ? 'Atelier Checkout'
                      : 'Order Confirmed'}
                </h2>
              </div>
              <button
                type="button"
                onClick={handleClose}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full hover:bg-[#EFE0BA] text-[#111111] flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {step === 'bag' && (
                <>
                  {items.length === 0 ? (
                    <div className="h-full flex flex-col items-center justify-center text-center py-12">
                      <div className="w-14 h-14 rounded-full bg-[#EFE0BA] flex items-center justify-center mb-4">
                        <ShoppingBag
                          className="w-6 h-6 text-[#9A721E]"
                          aria-hidden="true"
                        />
                      </div>
                      <p className="font-serif text-2xl font-medium text-[#111111]">
                        Your silk bag is empty
                      </p>
                      <p className="mt-2 text-sm text-[#6B5D45] max-w-xs">
                        Explore Try the Look, the hanging garment rail, or weave
                        three silks together on our loom.
                      </p>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="mt-6 px-6 py-2.5 text-sm font-medium text-[#F5E2B3] bg-[#111111] hover:bg-[#262119] rounded-full transition-colors cursor-pointer"
                      >
                        Continue Browsing
                      </button>
                    </div>
                  ) : (
                    <ul className="divide-y divide-[#EAE4D9]">
                      {items.map((item) => (
                        <li key={item.id} className="py-4 flex gap-4">
                          {/* Swatch or Photo Thumbnail */}
                          <div
                            className="relative w-16 h-20 rounded-lg overflow-hidden shrink-0 border border-[#E5DFD5]"
                            style={{ backgroundColor: item.accentColor }}
                          >
                            {item.image && (
                              <Image
                                src={item.image}
                                alt={item.name}
                                fill
                                sizes="64px"
                                referrerPolicy="no-referrer"
                                className="object-cover object-top"
                              />
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="text-xs text-[#6B625A]">
                                  {item.category}
                                </p>
                                <p className="text-sm font-semibold text-[#1A1614] truncate">
                                  {item.name}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => onRemoveItem(item.id)}
                                aria-label={`Remove ${item.name}`}
                                className="text-[#7D6E52] hover:text-[#111111] p-1 cursor-pointer"
                              >
                                <Trash2
                                  className="w-4 h-4"
                                  aria-hidden="true"
                                />
                              </button>
                            </div>
                            <p className="text-xs text-[#6B625A] line-clamp-1 mt-0.5">
                              {item.subtitle}
                            </p>

                            <div className="mt-3 flex items-center justify-between">
                              <div className="inline-flex items-center border border-[#D6BE88] rounded-full bg-[#FFFDF7]">
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, -1)}
                                  aria-label={`Decrease quantity of ${item.name}`}
                                  className="w-7 h-7 flex items-center justify-center text-[#111111] hover:text-[#9A721E] cursor-pointer"
                                >
                                  <Minus
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                                <span className="w-7 text-center text-xs font-semibold tabular-nums">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => onUpdateQty(item.id, 1)}
                                  aria-label={`Increase quantity of ${item.name}`}
                                  className="w-7 h-7 flex items-center justify-center text-[#111111] hover:text-[#9A721E] cursor-pointer"
                                >
                                  <Plus
                                    className="w-3.5 h-3.5"
                                    aria-hidden="true"
                                  />
                                </button>
                              </div>

                              <span className="text-sm font-semibold text-[#1A1614] tabular-nums">
                                {FORMAT_INR(item.price * item.quantity)}
                              </span>
                            </div>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              )}

              {step === 'checkout' && (
                <form
                  id="soulfit-checkout-form"
                  onSubmit={handlePlaceOrder}
                  className="space-y-4"
                >
                  <div className="p-4 rounded-xl bg-[#F4E9CF] border border-[#E4D3A9] text-sm">
                    <div className="flex justify-between">
                      <span className="text-[#5E564F]">
                        {totalCount} item{totalCount === 1 ? '' : 's'}
                      </span>
                      <span className="font-semibold tabular-nums">
                        {FORMAT_INR(grandTotal)}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#6B625A]">
                      Complimentary insured Silk Mark delivery on orders above
                      ₹25,000.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-medium text-[#4E4640] mb-1.5"
                    >
                      Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Meenakshi Sundaram"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF7] border border-[#D6BE88] rounded-lg focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-medium text-[#4E4640] mb-1.5"
                    >
                      Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 12345"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF7] border border-[#D6BE88] rounded-lg focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-medium text-[#4E4640] mb-1.5"
                    >
                      Delivery Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={3}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Flat / House No., Street, Locality, City"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF7] border border-[#D6BE88] rounded-lg focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-postal"
                      className="block text-xs font-medium text-[#4E4640] mb-1.5"
                    >
                      Postal Code (PIN)
                    </label>
                    <input
                      id="checkout-postal"
                      type="text"
                      value={postalCode}
                      onChange={(e) => setPostalCode(e.target.value)}
                      placeholder="600004"
                      className="w-full px-3.5 py-2.5 text-sm bg-[#FFFDF7] border border-[#D6BE88] rounded-lg focus:outline-none focus:border-[#111111]"
                    />
                  </div>

                  <div>
                    <p className="block text-xs font-medium text-[#4E4640] mb-2">
                      Payment Method
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {(['UPI / Card', 'Cash on Delivery'] as const).map(
                        (method) => (
                          <button
                            key={method}
                            type="button"
                            onClick={() => setPaymentMethod(method)}
                            className={`py-2.5 px-3 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                              paymentMethod === method
                                ? 'bg-[#111111] text-[#F5E2B3] border-[#111111]'
                                : 'bg-[#FFFDF7] text-[#111111] border-[#D6BE88] hover:border-[#111111]'
                            }`}
                          >
                            {method}
                          </button>
                        )
                      )}
                    </div>
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-medium text-[#9A721E]">
                      {formError}
                    </p>
                  )}
                </form>
              )}

              {step === 'confirmed' && confirmation && (
                <div className="py-8 text-center">
                  <div className="w-14 h-14 mx-auto rounded-full bg-[#16654B]/12 text-[#16654B] flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                  </div>
                  <p className="text-xs font-medium text-[#16654B]">
                    Order #{confirmation.orderId} Confirmed
                  </p>
                  <h3 className="mt-2 font-serif text-3xl font-semibold text-[#1A1614]">
                    Preparing your silk parcel
                  </h3>
                  <p className="mt-2 text-sm text-[#5E564F]">
                    Thank you, {confirmation.customerName}. Your{' '}
                    {confirmation.itemCount} heirloom piece
                    {confirmation.itemCount === 1 ? '' : 's'} will be inspected,
                    folded in muslin cloth, and dispatched with Silk Mark
                    certification.
                  </p>

                  <div className="mt-6 p-4 rounded-xl bg-white border border-[#E5DFD5] text-left text-sm space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[#6B625A]">Order Reference</span>
                      <span className="font-semibold tabular-nums">
                        {confirmation.orderId}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#6B625A]">Payment</span>
                      <span className="font-medium">
                        {confirmation.paymentMethod}
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-[#EFEAE1]">
                      <span className="text-[#6B5D45]">Total Paid / Due</span>
                      <span className="font-semibold text-[#9A721E] tabular-nums">
                        {FORMAT_INR(confirmation.total)}
                      </span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Drawer Footer */}
            {step === 'bag' && items.length > 0 && (
              <div className="p-6 border-t border-[#E4D3A9] bg-[#FFFDF7] space-y-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#524634]">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{FORMAT_INR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between text-[#524634]">
                    <span>Insured Shipping</span>
                    <span className="tabular-nums">
                      {shippingFee === 0 ? 'Complimentary' : FORMAT_INR(shippingFee)}
                    </span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-[#EFE4C7] text-base font-semibold text-[#111111]">
                    <span>Total</span>
                    <span className="tabular-nums">{FORMAT_INR(grandTotal)}</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setStep('checkout')}
                  className="w-full py-3.5 text-sm font-medium text-[#F5E2B3] bg-[#111111] hover:bg-[#262119] rounded-full transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>
              </div>
            )}

            {step === 'checkout' && (
              <div className="p-6 border-t border-[#E4D3A9] bg-[#FFFDF7] flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setStep('bag')}
                  className="px-5 py-3 text-sm font-medium text-[#111111] border border-[#D6BE88] hover:border-[#111111] rounded-full transition-colors cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="soulfit-checkout-form"
                  className="flex-1 py-3 text-sm font-medium text-[#F5E2B3] bg-[#111111] hover:bg-[#262119] rounded-full transition-colors cursor-pointer"
                >
                  Confirm Order · {FORMAT_INR(grandTotal)}
                </button>
              </div>
            )}

            {step === 'confirmed' && (
              <div className="p-6 border-t border-[#E4D3A9] bg-[#FFFDF7]">
                <button
                  type="button"
                  onClick={handleClose}
                  className="w-full py-3.5 text-sm font-medium text-[#F5E2B3] bg-[#111111] hover:bg-[#262119] rounded-full transition-colors cursor-pointer"
                >
                  Return to Boutique
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
