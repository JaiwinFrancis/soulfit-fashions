"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Sparkles, Flame, Check } from "lucide-react";
import { apiUrl } from "@/lib/api";

interface ProductHomeTogglesProps {
  productId: string;
  isNewArrival: boolean;
  isBestSeller: boolean;
}

export default function ProductHomeToggles({
  productId,
  isNewArrival: initialNew,
  isBestSeller: initialBest,
}: ProductHomeTogglesProps) {
  const router = useRouter();
  const [isNew, setIsNew] = useState(initialNew);
  const [isBest, setIsBest] = useState(initialBest);
  const [loading, setLoading] = useState(false);

  const toggleStatus = async (field: "is_new_arrival" | "is_best_seller", currentVal: boolean) => {
    const newVal = !currentVal;
    if (field === "is_new_arrival") setIsNew(newVal);
    if (field === "is_best_seller") setIsBest(newVal);

    setLoading(true);
    try {
      const res = await fetch(apiUrl("/api/admin/products"), {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({
          id: productId,
          [field]: newVal,
        }),
      });

      if (!res.ok) {
        throw new Error("Failed to update status");
      }

      toast.success(
        field === "is_new_arrival"
          ? newVal
            ? "Added to New Arrivals!"
            : "Removed from New Arrivals"
          : newVal
          ? "Added to Best Sellers!"
          : "Removed from Best Sellers"
      );
      router.refresh();
    } catch {
      // revert on error
      if (field === "is_new_arrival") setIsNew(currentVal);
      if (field === "is_best_seller") setIsBest(currentVal);
      toast.error("Failed to update section placement");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center gap-2">
      {/* New Arrival Badge Button */}
      <button
        type="button"
        disabled={loading}
        onClick={() => toggleStatus("is_new_arrival", isNew)}
        title="Toggle New Arrivals display on homepage"
        className={`px-2.5 py-1 text-xs rounded-full inline-flex items-center gap-1.5 font-medium transition-all ${
          isNew
            ? "bg-[#111111] text-[#D6B46A] border border-[#D6B46A] shadow-sm hover:bg-black"
            : "bg-gray-100 text-gray-400 border border-transparent hover:border-gray-300 hover:text-gray-600"
        }`}
      >
        <Sparkles size={11} className={isNew ? "text-[#D6B46A]" : "text-gray-400"} />
        <span>New Arrival</span>
        {isNew && <Check size={11} className="text-[#D6B46A] stroke-[2.5]" />}
      </button>

      {/* Best Seller Badge Button */}
      <button
        type="button"
        disabled={loading}
        onClick={() => toggleStatus("is_best_seller", isBest)}
        title="Toggle Best Sellers display on homepage"
        className={`px-2.5 py-1 text-xs rounded-full inline-flex items-center gap-1.5 font-medium transition-all ${
          isBest
            ? "bg-[#D6B46A]/20 text-[#967425] border border-[#D6B46A]/80 shadow-sm hover:bg-[#D6B46A]/30"
            : "bg-gray-100 text-gray-400 border border-transparent hover:border-gray-300 hover:text-gray-600"
        }`}
      >
        <Flame size={11} className={isBest ? "text-[#D6B46A]" : "text-gray-400"} />
        <span>Best Seller</span>
        {isBest && <Check size={11} className="text-[#967425] stroke-[2.5]" />}
      </button>
    </div>
  );
}
