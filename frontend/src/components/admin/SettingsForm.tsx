"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { apiUrl } from "@/lib/api";

export default function SettingsForm({
  initialSettings,
}: {
  initialSettings: Record<string, any>;
}) {
  const router = useRouter();
  const [general, setGeneral] = useState(
    initialSettings.general || {
      business_name: "Soulfit Fashions",
      business_email: "",
      business_phone: "",
      business_whatsapp: "",
      business_address: "",
      social_instagram: "",
      social_facebook: "",
      announcement: "Free shipping on orders above ₹999",
      announcement_active: true,
    }
  );

  const [shipping, setShipping] = useState(
    initialSettings.shipping || {
      free_shipping_threshold: 999,
      standard_shipping_charge: 99,
      shipping_enabled: true,
    }
  );

  const [payment, setPayment] = useState(
    initialSettings.payment || {
      cod_enabled: true,
      razorpay_enabled: false,
    }
  );

  const [loading, setLoading] = useState(false);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const responses = await Promise.all([
        fetch(apiUrl("/api/admin/settings"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ id: "general", value: general }),
        }),
        fetch(apiUrl("/api/admin/settings"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ id: "shipping", value: shipping }),
        }),
        fetch(apiUrl("/api/admin/settings"), {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          credentials: "include",
          body: JSON.stringify({ id: "payment", value: payment }),
        }),
      ]);

      const failed = responses.find((r) => !r.ok);
      if (failed) {
        const errorData = await failed.json().catch(() => ({}));
        throw new Error(errorData.error || "Failed to save settings");
      }

      toast.success("Settings saved successfully and applied across website!");
      router.refresh();
    } catch (err: any) {
      console.error("Save settings error:", err);
      toast.error(err.message || "Failed to save settings");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      {/* Brand & Contact */}
      <div className="bg-white p-6 shadow-card space-y-4">
        <h2 className="font-heading text-xl text-[#111111]">Business Information</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
              Business Name
            </label>
            <input
              type="text"
              value={general.business_name}
              onChange={(e) => setGeneral({ ...general, business_name: e.target.value })}
              className="input-luxury"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
              WhatsApp Business Phone (e.g. 919876543210)
            </label>
            <input
              type="text"
              value={general.business_whatsapp}
              onChange={(e) => setGeneral({ ...general, business_whatsapp: e.target.value })}
              className="input-luxury"
              placeholder="919876543210"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
              Customer Support Email
            </label>
            <input
              type="email"
              value={general.business_email}
              onChange={(e) => setGeneral({ ...general, business_email: e.target.value })}
              className="input-luxury"
              placeholder="contact@soulfitfashions.com"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
              Support Phone Number
            </label>
            <input
              type="text"
              value={general.business_phone}
              onChange={(e) => setGeneral({ ...general, business_phone: e.target.value })}
              className="input-luxury"
            />
          </div>
          <div className="sm:col-span-2">
            <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
              Physical Boutique / Studio Address
            </label>
            <textarea
              rows={2}
              value={general.business_address}
              onChange={(e) => setGeneral({ ...general, business_address: e.target.value })}
              className="input-luxury resize-none"
            />
          </div>
        </div>
      </div>

      {/* Announcement Bar */}
      <div className="bg-white p-6 shadow-card space-y-4">
        <h2 className="font-heading text-xl text-[#111111]">Store Announcement Bar</h2>
        <div>
          <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
            Announcement Text
          </label>
          <input
            type="text"
            value={general.announcement}
            onChange={(e) => setGeneral({ ...general, announcement: e.target.value })}
            className="input-luxury"
          />
        </div>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={general.announcement_active}
            onChange={(e) => setGeneral({ ...general, announcement_active: e.target.checked })}
            className="w-4 h-4 accent-[#D6B46A]"
          />
          <span className="text-sm text-[#111111]">Enable Announcement Bar</span>
        </label>
      </div>

      {/* Shipping & Delivery */}
      <div className="bg-white p-6 shadow-card space-y-4">
        <h2 className="font-heading text-xl text-[#111111]">Shipping Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
              Free Shipping Threshold (₹)
            </label>
            <input
              type="number"
              value={shipping.free_shipping_threshold}
              onChange={(e) =>
                setShipping({ ...shipping, free_shipping_threshold: Number(e.target.value) })
              }
              className="input-luxury"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-[#777777] uppercase tracking-wider mb-1">
              Standard Shipping Charge (₹)
            </label>
            <input
              type="number"
              value={shipping.standard_shipping_charge}
              onChange={(e) =>
                setShipping({ ...shipping, standard_shipping_charge: Number(e.target.value) })
              }
              className="input-luxury"
            />
          </div>
        </div>
      </div>

      {/* Payment Configuration */}
      <div className="bg-white p-6 shadow-card space-y-4">
        <h2 className="font-heading text-xl text-[#111111]">Payment Options</h2>
        <div className="space-y-3">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={payment.cod_enabled}
              onChange={(e) => setPayment({ ...payment, cod_enabled: e.target.checked })}
              className="w-4 h-4 accent-[#D6B46A]"
            />
            <div>
              <p className="text-sm font-medium text-[#111111]">Cash on Delivery (COD)</p>
              <p className="text-xs text-[#777777]">Allow customers to pay in cash upon package delivery</p>
            </div>
          </label>

          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={payment.razorpay_enabled}
              onChange={(e) => setPayment({ ...payment, razorpay_enabled: e.target.checked })}
              className="w-4 h-4 accent-[#D6B46A]"
            />
            <div>
              <p className="text-sm font-medium text-[#111111]">Razorpay Online Payment</p>
              <p className="text-xs text-[#777777]">Accept UPI, Cards, and Net Banking online</p>
            </div>
          </label>
        </div>
      </div>

      <div className="flex justify-end">
        <button
          type="submit"
          disabled={loading}
          className="btn-gold px-8 py-3 rounded-sm text-sm flex items-center gap-2 font-medium"
        >
          {loading && <Loader2 size={16} className="animate-spin" />} Save All Settings
        </button>
      </div>
    </form>
  );
}
