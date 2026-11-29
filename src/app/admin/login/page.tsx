"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Eye, EyeOff, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { loginSchema, type LoginInput } from "@/lib/validations";

export default function AdminLoginPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

    const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "admin@soulfit.com",
      password: "admin123",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    setLoading(true);

    const url = process.env.NEXT_PUBLIC_SUPABASE_URL;

    // Check default / local credentials if Supabase is in placeholder mode
    if (!url || url.includes("your-project")) {
      if (
        (data.email === "admin@soulfit.com" || data.email === "admin@soulfitfashions.com") &&
        data.password === "admin123"
      ) {
        document.cookie = "soulfit_admin_session=authenticated; path=/; max-age=86400; SameSite=Lax";
        toast.success("Welcome, Admin!");
        router.push("/admin");
        router.refresh();
        return;
      } else {
        setLoading(false);
        toast.error("Invalid credentials. For local preview, use admin@soulfit.com / admin123");
        return;
      }
    }

    const supabase = createClient();
    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    });

    if (error) {
      setLoading(false);
      toast.error("Invalid credentials");
      return;
    }

    // Verify admin role
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { setLoading(false); toast.error("Authentication failed"); return; }

    const { data: role } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", user.id)
      .single();

    if (role?.role !== "admin") {
      await supabase.auth.signOut();
      setLoading(false);
      toast.error("Access denied. Admin privileges required.");
      return;
    }

    document.cookie = "soulfit_admin_session=authenticated; path=/; max-age=86400; SameSite=Lax";
    toast.success("Welcome, Admin!");
    router.push("/admin");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-[#111111] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <h1 className="font-heading text-3xl font-bold tracking-wider text-[#111111]">
            SOULFIT
          </h1>
          <p className="text-xs uppercase tracking-[0.2em] text-[#D6B46A] -mt-1 mb-4 font-body">
            Admin Portal
          </p>
          <h1 className="font-heading text-3xl text-white">Admin Login</h1>
          <p className="text-[#777777] text-sm mt-1">Soulfit Fashions Admin Panel</p>
        </div>

        <div className="bg-[#1a1a1a] border border-[#D6B46A]/20 p-8">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            <div>
              <label className="block text-xs font-medium text-[#D6B46A] mb-2 uppercase tracking-wider">Email</label>
              <input
                {...register("email")}
                type="email"
                className="input-luxury bg-[#242424] border-[#333] !text-white placeholder:!text-white/80"
                placeholder="admin@soulfit.com"
              />
              {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
            </div>
            <div>
              <label className="block text-xs font-medium text-[#D6B46A] mb-2 uppercase tracking-wider">Password</label>
              <div className="relative">
                <input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  className="input-luxury bg-[#242424] border-[#333] !text-white pr-10 placeholder:!text-white/80"
                  placeholder="admin123"
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#D6B46A]">
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && <p className="text-red-400 text-xs mt-1">{errors.password.message}</p>}
            </div>
            <button type="submit" disabled={loading} className="btn-gold w-full py-4 rounded-sm flex items-center justify-center gap-2">
              {loading ? <Loader2 size={18} className="animate-spin" /> : "Sign In to Admin"}
            </button>
          </form>
        </div>

        <p className="text-center mt-6">
          <Link href="/" className="text-xs text-[#777777] hover:text-[#D6B46A]">← Back to Store</Link>
        </p>
      </div>
    </div>
  );
}
