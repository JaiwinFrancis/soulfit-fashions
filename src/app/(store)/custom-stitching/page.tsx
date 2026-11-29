"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Mail, MessageCircle, CheckCircle, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { enquirySchema, type EnquiryInput } from "@/lib/validations";
import { getWhatsAppUrl, formatPhoneForWhatsApp } from "@/lib/utils";

function BotanicalCorner({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 160 140"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M10 130 C 50 110, 100 80, 145 15"
        stroke="#D4AF37"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M145 15 C 135 30, 115 35, 118 20 C 120 5, 138 2, 145 15 Z"
        stroke="#D4AF37"
        strokeWidth="1.1"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.8"
      />
      <path
        d="M115 40 C 100 55, 80 50, 88 38 C 96 26, 110 30, 115 40 Z"
        stroke="#D4AF37"
        strokeWidth="1.1"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.8"
      />
      <path
        d="M125 32 C 145 42, 150 60, 138 58 C 126 56, 122 40, 125 32 Z"
        stroke="#D4AF37"
        strokeWidth="1.1"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.8"
      />
      <path
        d="M90 62 C 72 75, 55 68, 64 56 C 73 44, 88 50, 90 62 Z"
        stroke="#D4AF37"
        strokeWidth="1.1"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.75"
      />
      <path
        d="M98 55 C 118 68, 122 85, 110 82 C 98 79, 95 62, 98 55 Z"
        stroke="#D4AF37"
        strokeWidth="1.1"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.75"
      />
      <path
        d="M65 85 C 48 98, 32 90, 42 78 C 52 66, 64 74, 65 85 Z"
        stroke="#D4AF37"
        strokeWidth="1"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.7"
      />
      <path
        d="M72 78 C 92 90, 95 106, 84 104 C 73 102, 70 86, 72 78 Z"
        stroke="#D4AF37"
        strokeWidth="1"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.7"
      />
      <path
        d="M40 108 C 25 120, 12 110, 20 100 C 28 90, 38 98, 40 108 Z"
        stroke="#D4AF37"
        strokeWidth="0.9"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.65"
      />
      <path
        d="M46 102 C 64 112, 66 126, 56 124 C 46 122, 44 108, 46 102 Z"
        stroke="#D4AF37"
        strokeWidth="0.9"
        fill="#D4AF37"
        fillOpacity="0.08"
        opacity="0.65"
      />
    </svg>
  );
}

function GoldenHangerIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M32 18 C 32 12, 38 8, 38 4 C 38 1.8, 35.8 0.5, 33 1 C 30 1.5, 29.5 4, 30 5.5"
        stroke="#D6B46A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M32 18 L 4 38 C 3 39, 4 40.5, 5.5 40.5 L 58.5 40.5 C 60 40.5, 61 39, 60 38 L 32 18 Z"
        stroke="#D6B46A"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CustomStitchingPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset, getValues } = useForm<EnquiryInput>({
    resolver: zodResolver(enquirySchema),
  });

  const onSubmit = async (data: EnquiryInput) => {
    setLoading(true);
    try {
      const res = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      const result = await res.json();
      if (!res.ok) throw new Error(result.error || "Submission failed");

      setSubmitted(true);

      // Open WhatsApp with the enquiry
      const phone = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "919345977432";
      const message = `Hi! I'd like to enquire about custom stitching.\n\nMobile: ${data.phone}${data.email ? `\nEmail: ${data.email}` : ""}${data.requirements ? `\n\nRequirements: ${data.requirements}` : ""}`;
      const url = getWhatsAppUrl(formatPhoneForWhatsApp(phone), message);
      window.open(url, "_blank");
    } catch (err) {
      toast.error(err instanceof Error ? err.message : "Failed to submit");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F8F5EF]">
      {/* Hero */}
      <div className="bg-[#111111] text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-block text-[#D6B46A] text-xs font-medium tracking-[0.25em] uppercase mb-4"
          >
            Exclusive Service
          </motion.span>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-heading text-5xl sm:text-6xl mb-4"
          >
            Custom Stitching
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-[#A09080] text-lg leading-relaxed"
          >
            Get your dream outfit crafted to perfection. Share your vision with us
            and our expert tailors will bring it to life with exquisite
            craftsmanship and attention to detail.
          </motion.p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white p-7 rounded-[28px] border border-[#E9D8B4]/70 shadow-sm">
              <h2 className="font-heading text-2xl text-[#111111] mb-6 flex items-center gap-2">
                <GoldenHangerIcon className="w-6 h-4 text-[#D6B46A]" />
                How It Works
              </h2>
              <div className="space-y-4">
                {[
                  { step: "01", title: "Submit Enquiry", desc: "Fill in your mobile number and outfit requirements" },
                  { step: "02", title: "WhatsApp Connect", desc: "Our boutique stylists will connect with you on WhatsApp" },
                  { step: "03", title: "Discuss & Design", desc: "Share your ideas, fabrics, references, and measurements" },
                  { step: "04", title: "Doorstep Delivery", desc: "Receive your custom-tailored silhouette anywhere in India" },
                ].map((s) => (
                  <div key={s.step} className="flex gap-4 items-start">
                    <span className="font-heading text-2xl text-[#D6B46A] flex-shrink-0 w-8 font-semibold">{s.step}</span>
                    <div>
                      <p className="font-medium text-[#111111] text-sm">{s.title}</p>
                      <p className="text-xs text-[#777777] mt-0.5 leading-relaxed">{s.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 bg-[#111111] text-white rounded-[24px] border border-[#D6B46A]/25 shadow-lg">
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-7 h-7 rounded-full bg-[#D6B46A]/20 flex items-center justify-center text-[#D6B46A]">
                  <MessageCircle size={15} />
                </div>
                <span className="text-sm font-semibold text-[#F8F5EF]">WhatsApp Direct Support</span>
              </div>
              <p className="text-xs text-[#A09080] leading-relaxed">
                Our bespoke tailoring team responds quickly on WhatsApp. Submit your enquiry and we will reach out directly to discuss fabrics and fits.
              </p>
            </div>
          </div>

          {/* Luxury Form Column */}
          <div className="lg:col-span-7">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="relative rounded-[38px] p-8 sm:p-12 text-center border border-[#E9D8B4]/70 shadow-[0_20px_60px_rgba(0,0,0,0.1),0_0_35px_rgba(214,180,106,0.18)]"
                style={{
                  background: "linear-gradient(145deg, #FDFBF7 0%, #F8F3EA 60%, #F5EDE0 100%)",
                }}
              >
                <div className="w-16 h-16 rounded-full bg-[#D6B46A]/20 border border-[#D6B46A] flex items-center justify-center mx-auto mb-4 text-[#D6B46A]">
                  <CheckCircle size={32} />
                </div>
                <h3 className="font-heading text-3xl text-[#111111] mb-2">Enquiry Submitted!</h3>
                <p className="text-[#777777] text-sm mb-6 max-w-md mx-auto leading-relaxed">
                  Thank you! We&apos;ve received your request. WhatsApp is now launching so you can continue the consultation directly with our lead master tailor.
                </p>
                <button
                  onClick={() => { setSubmitted(false); reset(); }}
                  className="btn-gold px-8 py-3.5 rounded-full text-xs uppercase tracking-widest font-medium"
                >
                  Submit Another Enquiry
                </button>
              </motion.div>
            ) : (
              <div
                className="relative rounded-[38px] p-8 sm:p-11 shadow-[0_20px_60px_rgba(0,0,0,0.12),0_0_35px_rgba(214,180,106,0.18)] border border-[#E9D8B4]/70 overflow-hidden"
                style={{
                  background: "linear-gradient(145deg, #FDFBF7 0%, #F8F3EA 60%, #F5EDE0 100%)",
                }}
              >
                {/* Botanical Line-Art in Top-Right Corner */}
                <div className="absolute top-0 right-0 w-32 h-28 pointer-events-none transform -scale-x-100 rotate-180 opacity-80">
                  <BotanicalCorner className="w-full h-full" />
                </div>

                {/* Botanical Line-Art in Bottom-Left Corner */}
                <div className="absolute bottom-0 left-0 w-32 h-28 pointer-events-none opacity-80">
                  <BotanicalCorner className="w-full h-full" />
                </div>

                <div className="relative z-10 mb-7">
                  <h2 className="font-heading text-3xl text-[#111111] mb-1">Submit Enquiry</h2>
                  <p className="text-xs text-[#8A7C6E] tracking-wider uppercase font-body font-medium">Bespoke Design & Tailoring</p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 space-y-5">
                  {/* Mobile Number */}
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Phone size={14} className="text-[#BFA15F]" />
                      <label className="text-[11px] font-body font-semibold tracking-[0.16em] text-[#332A22] uppercase">
                        MOBILE NUMBER *
                      </label>
                    </div>
                    <input
                      {...register("phone")}
                      type="tel"
                      className="w-full px-5 py-3 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]"
                      placeholder="10-digit mobile number"
                      maxLength={10}
                    />
                    {errors.phone && <p className="text-red-500 text-xs mt-1 pl-1">{errors.phone.message}</p>}
                  </div>

                  {/* Email Address */}
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <Mail size={14} className="text-[#BFA15F]" />
                      <label className="text-[11px] font-body font-semibold tracking-[0.16em] text-[#332A22] uppercase">
                        EMAIL ADDRESS (OPTIONAL)
                      </label>
                    </div>
                    <input
                      {...register("email")}
                      type="email"
                      className="w-full px-5 py-3 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]"
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1 pl-1">{errors.email.message}</p>}
                  </div>

                  {/* Requirements */}
                  <div>
                    <div className="flex items-center gap-1.5 mb-1.5">
                      <MessageCircle size={14} className="text-[#BFA15F]" />
                      <label className="text-[11px] font-body font-semibold tracking-[0.16em] text-[#332A22] uppercase">
                        YOUR REQUIREMENTS
                      </label>
                    </div>
                    <textarea
                      {...register("requirements")}
                      rows={4}
                      className="w-full px-5 py-3.5 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)] resize-none"
                      placeholder="Tell us about the outfit you'd like – style, occasion, fabric preferences, colours, etc."
                    />
                  </div>

                  {/* Submit Button */}
                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={loading}
                      className="group relative w-full py-3.5 rounded-[16px] text-white text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase transition-all duration-300 shadow-[0_6px_20px_rgba(196,154,69,0.4),inset_0_1px_1px_rgba(255,255,255,0.4)] hover:shadow-[0_8px_26px_rgba(196,154,69,0.55)] hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2 overflow-hidden"
                      style={{
                        background:
                          "linear-gradient(135deg, #DEB860 0%, #C49635 50%, #A97A20 100%)",
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
                      {loading ? (
                        <Loader2 size={18} className="animate-spin text-white" />
                      ) : (
                        <>
                          <MessageCircle size={16} className="text-white/90" />
                          <span>SUBMIT ENQUIRY & CONNECT ON WHATSAPP</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
