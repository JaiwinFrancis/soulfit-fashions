"use client";

import { useState } from "react";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { User, Phone, Mail, Lock, Eye, EyeOff, UserPlus, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { createClient } from "@/lib/supabase/client";
import { registerSchema, type RegisterInput } from "@/lib/validations";

// Botanical Golden Leaf Branch for Top-Right & Bottom-Left Corners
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

// Minimal Golden Clothes Hanger Icon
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

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setLoading(true);
    const supabase = createClient();
    const { error } = await supabase.auth.signUp({
      email: data.email,
      password: data.password,
      options: {
        data: { full_name: data.full_name, phone: data.phone },
      },
    });
    setLoading(false);
    if (error) {
      toast.error(error.message);
      return;
    }
    toast.success("Account created! Please check your email to verify.");
    router.push("/auth/login");
  };

  return (
    <div className="relative min-h-[92vh] flex items-center justify-center py-16 px-4 sm:px-6 overflow-hidden">
      {/* Full-Screen Luxury Boutique Background with Blur */}
      <div
        className="absolute inset-0 bg-cover bg-center filter blur-md scale-105"
        style={{ backgroundImage: `url('/auth-bg.jpg')` }}
      />
      {/* Warm Ambient Darkening Vignette */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/65 via-black/55 to-black/75" />
      <div className="absolute inset-0 bg-[#241B14]/30 backdrop-blur-xs" />

      {/* Centered Register Content */}
      <div className="relative z-10 w-full max-w-[510px] flex flex-col items-center">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 flex flex-col items-center"
        >
          {/* Golden Clothes Hanger Icon */}
          <GoldenHangerIcon className="w-11 h-7 mb-3 text-[#D6B46A] drop-shadow-[0_2px_8px_rgba(214,180,106,0.4)]" />

          {/* Heading */}
          <h1 className="font-heading text-4xl sm:text-5xl text-[#FFFFFF] tracking-tight mb-2 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]">
            Create Account
          </h1>

          {/* Subtitle with Golden Decorative Lines */}
          <div className="flex items-center justify-center gap-3 w-full max-w-xs mt-1">
            <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-[#D6B46A]/80" />
            <span className="text-[10px] sm:text-[11px] font-body tracking-[0.22em] text-[#E8C87A] uppercase font-light whitespace-nowrap drop-shadow-[0_1px_4px_rgba(0,0,0,0.8)]">
              JOIN SOULFIT FASHIONS TODAY
            </span>
            <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-[#D6B46A]/80" />
          </div>
        </motion.div>

        {/* Register Card: Warm Ivory with 38px Rounded Corners & Botanical Art */}
        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="relative w-full rounded-[38px] p-8 sm:p-11 shadow-[0_20px_60px_rgba(0,0,0,0.45),0_0_35px_rgba(214,180,106,0.18)] border border-[#E9D8B4]/70 overflow-hidden"
          style={{
            background:
              "linear-gradient(145deg, #FDFBF7 0%, #F8F3EA 60%, #F5EDE0 100%)",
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

          <form onSubmit={handleSubmit(onSubmit)} className="relative z-10 space-y-5">
            {/* Full Name */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <User size={14} className="text-[#BFA15F]" />
                <label className="text-[11px] font-body font-semibold tracking-[0.16em] text-[#332A22] uppercase">
                  FULL NAME *
                </label>
              </div>
              <input
                {...register("full_name")}
                type="text"
                placeholder="Your full name"
                className="w-full px-5 py-3 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]"
              />
              {errors.full_name && (
                <p className="text-red-500 text-xs mt-1 pl-1">{errors.full_name.message}</p>
              )}
            </div>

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
                placeholder="10-digit mobile number"
                className="w-full px-5 py-3 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]"
              />
              {errors.phone && (
                <p className="text-red-500 text-xs mt-1 pl-1">{errors.phone.message}</p>
              )}
            </div>

            {/* Email Address */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Mail size={14} className="text-[#BFA15F]" />
                <label className="text-[11px] font-body font-semibold tracking-[0.16em] text-[#332A22] uppercase">
                  EMAIL ADDRESS *
                </label>
              </div>
              <input
                {...register("email")}
                type="email"
                placeholder="you@example.com"
                className="w-full px-5 py-3 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)]"
              />
              {errors.email && (
                <p className="text-red-500 text-xs mt-1 pl-1">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Lock size={14} className="text-[#BFA15F]" />
                <label className="text-[11px] font-body font-semibold tracking-[0.16em] text-[#332A22] uppercase">
                  PASSWORD *
                </label>
              </div>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  placeholder="Min. 8 characters"
                  className="w-full px-5 py-3 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)] pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9E9080] hover:text-[#55473A] transition-colors p-1"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1 pl-1">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <div className="flex items-center gap-1.5 mb-1.5">
                <Lock size={14} className="text-[#BFA15F]" />
                <label className="text-[11px] font-body font-semibold tracking-[0.16em] text-[#332A22] uppercase">
                  CONFIRM PASSWORD *
                </label>
              </div>
              <div className="relative">
                <input
                  {...register("confirm_password")}
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="Repeat password"
                  className="w-full px-5 py-3 bg-[#FAF6EE] border border-[#E5DAC6] rounded-[16px] text-sm text-[#2B221A] placeholder:text-[#A89D8F] focus:outline-none focus:border-[#D6B46A] focus:ring-2 focus:ring-[#D6B46A]/25 focus:bg-white transition-all shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)] pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#9E9080] hover:text-[#55473A] transition-colors p-1"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirm_password && (
                <p className="text-red-500 text-xs mt-1 pl-1">{errors.confirm_password.message}</p>
              )}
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
                    <UserPlus size={16} className="text-white/90" />
                    <span>CREATE ACCOUNT</span>
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Divider */}
          <div className="relative my-7">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#E5DAC6]" />
            </div>
            <div className="relative flex justify-center text-[10px] tracking-widest text-[#A09384] uppercase">
              <span className="bg-[#F8F3EA] px-3 font-medium">OR</span>
            </div>
          </div>

          {/* Sign In Link */}
          <p className="text-center text-xs sm:text-sm text-[#7D7062] font-normal">
            Already have an account?{" "}
            <Link
              href="/auth/login"
              className="text-[#966E22] hover:text-[#6E4F14] font-semibold underline underline-offset-4 decoration-[#D6B46A]/60 hover:decoration-[#966E22] transition-colors"
            >
              Sign In
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
