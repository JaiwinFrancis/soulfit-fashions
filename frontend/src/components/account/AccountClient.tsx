"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  User,
  Package,
  Heart,
  LogOut,
  MapPin,
  ShoppingBag,
  ExternalLink,
  Clock,
  Sparkles,
} from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import { useWishlistStore } from "@/store/wishlist";
import { CATALOG_PRODUCTS } from "@/lib/data/catalog";
import { formatPrice, getPrimaryImage } from "@/lib/utils";
import { toast } from "sonner";

export default function AccountClient() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"profile" | "orders" | "wishlist">("profile");
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  const { items: wishlistIds, removeItem: removeWishlist } = useWishlistStore();

  useEffect(() => {
    const supabase = createClient();
    supabase.auth.getUser().then(({ data }) => {
      if (data?.user) {
        setUser(data.user);
        setLoading(false);
      } else {
        // Redirect to login if user is not signed in
        router.push("/auth/login?redirectTo=/account");
      }
    });
  }, [router]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center">
          <div className="w-8 h-8 border-2 border-[#D6B46A] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
          <p className="text-xs uppercase tracking-widest text-[#777777]">Checking authentication...</p>
        </div>
      </div>
    );
  }

  const handleSignOut = async () => {
    const supabase = createClient();
    await supabase.auth.signOut();
    toast.success("Signed out successfully");
    router.push("/");
  };

  const wishlistProducts = CATALOG_PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="min-h-screen bg-[#F8F5EF] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Account Header */}
        <div className="bg-[#111111] text-[#F8F5EF] p-8 rounded-sm mb-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#D6B46A]/20">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-[#D6B46A]/20 border border-[#D6B46A] flex items-center justify-center text-[#D6B46A]">
              <User size={30} />
            </div>
            <div>
              <span className="text-[#D6B46A] text-[11px] font-body tracking-[0.25em] uppercase block">
                Patron Portal
              </span>
              <h1 className="font-heading text-2xl sm:text-3xl text-[#F8F5EF]">
                {user?.user_metadata?.full_name || "My Account"}
              </h1>
              <p className="text-sm text-[#A09080] font-light">{user?.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleSignOut}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#D6B46A]/40 text-[#D6B46A] hover:bg-[#D6B46A] hover:text-[#111111] transition-all text-xs font-medium uppercase tracking-wider"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#EDE5D8] mb-8 bg-white p-2 rounded-sm shadow-xs">
          <button
            onClick={() => setActiveTab("profile")}
            className={`flex-1 py-3 px-4 text-xs sm:text-sm font-medium tracking-wider uppercase inline-flex items-center justify-center gap-2 transition-all ${
              activeTab === "profile"
                ? "bg-[#111111] text-[#D6B46A] rounded-sm shadow-sm"
                : "text-[#777777] hover:text-[#111111]"
            }`}
          >
            <User size={16} /> Personal Info
          </button>
          <button
            onClick={() => setActiveTab("orders")}
            className={`flex-1 py-3 px-4 text-xs sm:text-sm font-medium tracking-wider uppercase inline-flex items-center justify-center gap-2 transition-all ${
              activeTab === "orders"
                ? "bg-[#111111] text-[#D6B46A] rounded-sm shadow-sm"
                : "text-[#777777] hover:text-[#111111]"
            }`}
          >
            <Package size={16} /> Orders & Tracking
          </button>
          <button
            onClick={() => setActiveTab("wishlist")}
            className={`flex-1 py-3 px-4 text-xs sm:text-sm font-medium tracking-wider uppercase inline-flex items-center justify-center gap-2 transition-all ${
              activeTab === "wishlist"
                ? "bg-[#111111] text-[#D6B46A] rounded-sm shadow-sm"
                : "text-[#777777] hover:text-[#111111]"
            }`}
          >
            <Heart size={16} /> Saved Wishlist ({wishlistIds.length})
          </button>
        </div>

        {/* Tab 1: Profile */}
        {activeTab === "profile" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 bg-white p-6 sm:p-8 rounded-sm shadow-card border border-[#EDE5D8]">
              <h2 className="font-heading text-xl text-[#111111] mb-6">Profile Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777777] mb-1 font-medium">
                    Full Name
                  </label>
                  <p className="text-base text-[#111111] font-medium">
                    {user?.user_metadata?.full_name || "Valued Patron"}
                  </p>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777777] mb-1 font-medium">
                    Email Address
                  </label>
                  <p className="text-base text-[#111111]">{user?.email}</p>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777777] mb-1 font-medium">
                    Contact Phone
                  </label>
                  <p className="text-base text-[#111111]">
                    {user?.user_metadata?.phone || "+91 (Not Provided)"}
                  </p>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[#777777] mb-1 font-medium">
                    Patron Status
                  </label>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-[#D6B46A]/20 text-[#8B6E2A]">
                    <Sparkles size={12} /> Gold Tier Patron
                  </span>
                </div>
              </div>
            </div>

            <div className="bg-white p-6 rounded-sm shadow-card border border-[#EDE5D8] flex flex-col justify-between">
              <div>
                <h3 className="font-heading text-lg text-[#111111] mb-3 flex items-center gap-2">
                  <MapPin size={18} className="text-[#D6B46A]" /> Delivery Address
                </h3>
                <p className="text-sm text-[#777777] leading-relaxed">
                  Default shipping address will be automatically populated from your checkout orders.
                </p>
              </div>
              <Link
                href="/shop"
                className="mt-6 w-full btn-gold py-3 text-center text-xs font-medium tracking-widest uppercase rounded-sm block"
              >
                Continue Shopping
              </Link>
            </div>
          </div>
        )}

        {/* Tab 2: Orders */}
        {activeTab === "orders" && (
          <div className="bg-white p-8 rounded-sm shadow-card border border-[#EDE5D8] text-center">
            <div className="max-w-md mx-auto py-8">
              <div className="w-16 h-16 rounded-full bg-[#F8F5EF] border border-[#D6B46A]/30 flex items-center justify-center mx-auto mb-4 text-[#D6B46A]">
                <Package size={28} />
              </div>
              <h2 className="font-heading text-2xl text-[#111111] mb-2">No Recent Orders</h2>
              <p className="text-sm text-[#777777] mb-6 leading-relaxed">
                You haven&apos;t placed any orders yet. Once you complete checkout, your package status and live tracking info will be visible here.
              </p>
              <Link
                href="/shop"
                className="btn-gold px-8 py-3.5 rounded-full text-xs font-medium tracking-widest uppercase inline-flex items-center gap-2"
              >
                <ShoppingBag size={15} /> Explore Collections
              </Link>
            </div>
          </div>
        )}

        {/* Tab 3: Wishlist */}
        {activeTab === "wishlist" && (
          <div>
            {wishlistProducts.length === 0 ? (
              <div className="bg-white p-12 rounded-sm shadow-card border border-[#EDE5D8] text-center">
                <div className="w-16 h-16 rounded-full bg-[#F8F5EF] flex items-center justify-center mx-auto mb-4 text-[#D6B46A]">
                  <Heart size={28} />
                </div>
                <h2 className="font-heading text-2xl text-[#111111] mb-2">Your Wishlist is Empty</h2>
                <p className="text-sm text-[#777777] mb-6">
                  Save your favorite sarees, kurtis, and couture pieces by clicking the heart icon on any product.
                </p>
                <Link
                  href="/shop"
                  className="btn-gold px-8 py-3.5 rounded-full text-xs font-medium tracking-widest uppercase inline-block"
                >
                  Discover Boutique Styles
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {wishlistProducts.map((p) => {
                  const img = getPrimaryImage(p.images, p.category?.name || p.name);
                  return (
                    <div
                      key={p.id}
                      className="bg-white border border-[#EDE5D8] rounded-sm overflow-hidden flex flex-col justify-between group"
                    >
                      <div className="relative aspect-[3/4] bg-[#F8F5EF]">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img src={img} alt={p.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="p-4">
                        <p className="text-[10px] text-[#A09080] uppercase tracking-wider">
                          {p.category?.name || "Boutique"}
                        </p>
                        <h4 className="font-heading text-sm text-[#111111] line-clamp-1 mt-0.5">
                          {p.name}
                        </h4>
                        <p className="text-[#D6B46A] font-medium text-sm mt-1">
                          {formatPrice(p.sale_price ?? p.price)}
                        </p>
                        <div className="flex items-center gap-2 mt-4 pt-3 border-t border-[#EDE5D8]">
                          <Link
                            href={`/shop/${p.slug}`}
                            className="flex-1 btn-gold py-2 text-center text-[11px] font-medium tracking-wider uppercase rounded-xs"
                          >
                            View
                          </Link>
                          <button
                            onClick={() => removeWishlist(p.id)}
                            className="p-2 text-[#777777] hover:text-red-500 transition-colors"
                            title="Remove from wishlist"
                          >
                            <Heart size={16} className="fill-current text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
