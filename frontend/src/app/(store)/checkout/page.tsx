"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import { useCartStore } from "@/store/cart";
import { formatPrice } from "@/lib/utils";
import { checkoutSchema, type CheckoutInput } from "@/lib/validations";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { apiUrl } from "@/lib/api";

const indianStates = [
  "Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chhattisgarh","Goa",
  "Gujarat","Haryana","Himachal Pradesh","Jharkhand","Karnataka","Kerala",
  "Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland",
  "Odisha","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura",
  "Uttar Pradesh","Uttarakhand","West Bengal","Delhi","Jammu & Kashmir","Ladakh",
  "Puducherry","Chandigarh"
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCartStore();
  const [loading, setLoading] = useState(false);
  const [settings, setSettings] = useState<{
    freeShippingThreshold: number;
    standardShippingCharge: number;
    codEnabled: boolean;
  }>({
    freeShippingThreshold: 999,
    standardShippingCharge: 99,
    codEnabled: true,
  });

  useEffect(() => {
    fetch(apiUrl("/api/settings"))
      .then((res) => res.json())
      .then((data) => {
        if (data.settings) {
          setSettings({
            freeShippingThreshold: data.settings.shipping?.free_shipping_threshold ?? 999,
            standardShippingCharge: data.settings.shipping?.standard_shipping_charge ?? 99,
            codEnabled: data.settings.payment?.cod_enabled ?? true,
          });
        }
      })
      .catch(() => {});
  }, []);

  const deliveryCharge = subtotal() >= settings.freeShippingThreshold ? 0 : settings.standardShippingCharge;
  const total = subtotal() + deliveryCharge;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      payment_method: "cod",
    },
  });

  const paymentMethod = watch("payment_method");

  const onSubmit = async (data: CheckoutInput) => {
    if (items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(apiUrl("/api/orders"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          ...data,
          items: items.map((i) => ({
            productId: i.productId,
            variantId: i.variantId,
            quantity: i.quantity,
            unitPrice: i.salePrice !== null ? i.salePrice : i.price,
            name: i.name,
            size: i.size,
            colour: i.colour,
            imageUrl: i.imageUrl,
          })),
          subtotal: subtotal(),
          deliveryCharge,
          total,
        }),
      });

      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Order failed");

      clearCart();
      router.push(`/checkout/success?order=${result.orderNumber}`);
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={56} className="text-[#EDE5D8] mx-auto mb-4" />
          <h1 className="font-heading text-3xl text-[#111111] mb-2">Your cart is empty</h1>
          <p className="text-[#777777] mb-6">Add some products before checking out</p>
          <Link href="/shop" className="btn-gold px-8 py-4 rounded-sm inline-flex items-center gap-2">
            Start Shopping <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="font-heading text-4xl text-[#111111] mb-10">Checkout</h1>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Left: Delivery + Payment */}
            <div className="lg:col-span-2 space-y-6">
              {/* Contact Details */}
              <div className="bg-white p-6 shadow-card">
                <h2 className="font-heading text-xl text-[#111111] mb-5">Contact Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">Full Name *</label>
                    <input {...register("customer_name")} className="input-luxury" placeholder="Your full name" />
                    {errors.customer_name && <p className="text-red-500 text-xs mt-1">{errors.customer_name.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">Mobile Number *</label>
                    <input {...register("customer_phone")} className="input-luxury" placeholder="10-digit mobile number" />
                    {errors.customer_phone && <p className="text-red-500 text-xs mt-1">{errors.customer_phone.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">Email Address</label>
                    <input {...register("customer_email")} type="email" className="input-luxury" placeholder="Optional" />
                    {errors.customer_email && <p className="text-red-500 text-xs mt-1">{errors.customer_email.message}</p>}
                  </div>
                </div>
              </div>

              {/* Delivery Address */}
              <div className="bg-white p-6 shadow-card">
                <h2 className="font-heading text-xl text-[#111111] mb-5">Delivery Address</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">Address Line 1 *</label>
                    <input {...register("address_line1")} className="input-luxury" placeholder="House / Flat / Street" />
                    {errors.address_line1 && <p className="text-red-500 text-xs mt-1">{errors.address_line1.message}</p>}
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">Address Line 2</label>
                    <input {...register("address_line2")} className="input-luxury" placeholder="Landmark / Area (optional)" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">City *</label>
                    <input {...register("city")} className="input-luxury" placeholder="City" />
                    {errors.city && <p className="text-red-500 text-xs mt-1">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">PIN Code *</label>
                    <input {...register("pincode")} className="input-luxury" placeholder="6-digit PIN" maxLength={6} />
                    {errors.pincode && <p className="text-red-500 text-xs mt-1">{errors.pincode.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#777777] mb-1 uppercase tracking-wider">State *</label>
                    <select {...register("state")} className="input-luxury bg-white">
                      <option value="">Select State</option>
                      {indianStates.map((s) => <option key={s} value={s}>{s}</option>)}
                    </select>
                    {errors.state && <p className="text-red-500 text-xs mt-1">{errors.state.message}</p>}
                  </div>
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white p-6 shadow-card">
                <h2 className="font-heading text-xl text-[#111111] mb-5">Payment Method</h2>
                <div className="space-y-3">
                  {settings.codEnabled && (
                    <label className={`flex items-center gap-3 p-4 border cursor-pointer transition-colors ${paymentMethod === "cod" ? "border-[#D6B46A] bg-[#F8F5EF]" : "border-[#EDE5D8]"}`}>
                      <input {...register("payment_method")} type="radio" value="cod" className="accent-[#D6B46A]" />
                      <div>
                        <p className="font-medium text-sm text-[#111111]">Cash on Delivery</p>
                        <p className="text-xs text-[#777777]">Pay when your order arrives</p>
                      </div>
                    </label>
                  )}
                  <label className={`flex items-center gap-3 p-4 border cursor-pointer transition-colors ${paymentMethod === "razorpay" ? "border-[#D6B46A] bg-[#F8F5EF]" : "border-[#EDE5D8]"}`}>
                    <input {...register("payment_method")} type="radio" value="razorpay" className="accent-[#D6B46A]" />
                    <div>
                      <p className="font-medium text-sm text-[#111111]">Online Payment</p>
                      <p className="text-xs text-[#777777]">UPI, Debit/Credit Card, Net Banking via Razorpay</p>
                    </div>
                  </label>
                </div>
              </div>

              {/* Notes */}
              <div className="bg-white p-6 shadow-card">
                <label className="block text-xs font-medium text-[#777777] mb-2 uppercase tracking-wider">Order Notes (Optional)</label>
                <textarea
                  {...register("notes")}
                  rows={3}
                  className="input-luxury resize-none"
                  placeholder="Any special instructions for your order..."
                />
              </div>
            </div>

            {/* Right: Order Summary */}
            <div>
              <div className="bg-white p-6 shadow-card sticky top-24">
                <h2 className="font-heading text-xl text-[#111111] mb-5">Order Summary</h2>
                <div className="space-y-3 mb-5 max-h-64 overflow-y-auto">
                  {items.map((item) => (
                    <div key={`${item.productId}-${item.variantId}`} className="flex gap-3">
                      <div className="relative w-14 h-16 bg-[#F8F5EF] flex-shrink-0 overflow-hidden">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                        <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-[#D6B46A] text-[#111111] text-[10px] font-bold flex items-center justify-center">
                          {item.quantity}
                        </span>
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-[#111111] line-clamp-1">{item.name}</p>
                        {(item.size || item.colour) && (
                          <p className="text-xs text-[#777777]">{[item.size, item.colour].filter(Boolean).join(" · ")}</p>
                        )}
                        <p className="text-sm font-semibold text-[#111111] mt-0.5">
                          {formatPrice((item.salePrice !== null ? item.salePrice : item.price) * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="divider-gold opacity-30 my-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#777777]">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal())}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#777777]">Delivery</span>
                    <span className={deliveryCharge === 0 ? "text-green-600 font-medium" : "font-medium"}>
                      {deliveryCharge === 0 ? "FREE" : formatPrice(deliveryCharge)}
                    </span>
                  </div>
                  {deliveryCharge === 0 && (
                    <p className="text-xs text-green-600">🎉 You qualify for free shipping!</p>
                  )}
                </div>

                <div className="divider-gold opacity-30 my-4" />

                <div className="flex justify-between font-heading text-xl mb-6">
                  <span>Total</span>
                  <span className="text-[#D6B46A]">{formatPrice(total)}</span>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-gold w-full flex items-center justify-center gap-2 py-4 rounded-sm disabled:opacity-70"
                >
                  {loading ? "Placing Order..." : (
                    <>
                      {paymentMethod === "cod" ? "Place Order" : "Pay Now"}
                      <ArrowRight size={16} />
                    </>
                  )}
                </button>

                <p className="text-xs text-center text-[#777777] mt-3">
                  🔒 Your information is secure and encrypted
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}
