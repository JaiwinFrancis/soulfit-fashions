"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { apiUrl } from "@/lib/api";
import { loginSchema, type LoginInput } from "@/lib/validations";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@soulfit.com",
      password: "admin123",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setLoading(true);
    try {
      const res = await fetch(apiUrl("/api/auth/admin/login"), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => ({}));
      if (!res.ok) {
        setLoading(false);
        toast.error(result.error || "Invalid credentials");
        return;
      }

      document.cookie =
        "soulfit_admin_session=authenticated; path=/; max-age=86400; SameSite=Lax";
      toast.success("Welcome, Admin!");
      router.push("/admin");
      router.refresh();
    } catch {
      setLoading(false);
      toast.error("Unable to reach backend server");
    }
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold tracking-wider text-white">
            SOULFIT
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D6B46A] -mt-1 mb-4 font-body">
            Admin Portal
          </p>
          <h2 className="font-heading text-3xl text-white">Admin Login</h2>
          <p className="text-[#777777] text-sm mt-1">
            Soulfit Fashions Admin Panel
          </p>
        </div>

        <div className="bg-[#1a1a1a] border border-[#D6B46A]/20 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-[#D6B46A] mb-2 uppercase tracking-wider">
                Email
              </label>
              <input
                {...register("email")}
                type="email"
                className="input-luxury bg-[#242424] border-[#333] !text-white placeholder:!text-white/80"
                placeholder="admin@soulfit.com"
              />
              {errors.email && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.email.message}
                </p>
              )}
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D6B46A] mb-2 uppercase tracking-wider">
                Password
              </label>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  className="input-luxury bg-[#242424] border-[#333] !text-white pr-10 placeholder:!text-white/80"
                  placeholder="admin123"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D6B46A]"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-400 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn-gold w-full py-3.5 rounded-sm flex items-center justify-center gap-2"
            >
              {loading && <Loader2 size={16} className="animate-spin" />}
              Sign In to Admin
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
