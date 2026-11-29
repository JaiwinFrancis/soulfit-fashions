"use client";

import { useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { Filter, X, ChevronDown, ChevronUp } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import { cn } from "@/lib/utils";
import type { Product, Category } from "@/types";

interface ShopClientProps {
  initialProducts: Product[];
  categories: Category[];
  currentCategory?: string;
  currentFilter?: string;
  searchQuery?: string;
  currentSort?: string;
}

const sortOptions = [
  { label: "Newest First", value: "newest" },
  { label: "Price: Low to High", value: "price_asc" },
  { label: "Price: High to Low", value: "price_desc" },
];

const filterOptions = [
  { label: "All", value: "" },
  { label: "New Arrivals", value: "new" },
  { label: "Best Sellers", value: "bestsellers" },
];

export default function ShopClient({
  initialProducts,
  categories,
  currentCategory,
  currentFilter,
  searchQuery,
  currentSort,
}: ShopClientProps) {
  const router = useRouter();
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [priceExpanded, setPriceExpanded] = useState(true);
  const [categoryExpanded, setCategoryExpanded] = useState(true);

  const updateFilter = (key: string, value: string) => {
    const params = new URLSearchParams(window.location.search);
    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }
    router.push(`/shop?${params.toString()}`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Page Header */}
      <div className="bg-[#FCF9E8] py-12 border-b border-[#EDE5D8]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading text-4xl sm:text-5xl text-[#111111]">
            {searchQuery
              ? `Results for "${searchQuery}"`
              : currentCategory
              ? categories.find((c) => c.slug === currentCategory)?.name ?? "Shop"
              : currentFilter
              ? filterOptions.find((f) => f.value === currentFilter)?.label ?? "Shop"
              : "Shop All"}
          </h1>
          <p className="text-[#777777] mt-2">
            {initialProducts.length} product{initialProducts.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Mobile filter toggle */}
        <div className="flex items-center justify-between mb-6 lg:hidden">
          <button
            onClick={() => setFiltersOpen(!filtersOpen)}
            className="flex items-center gap-2 text-sm font-medium border border-[#EDE5D8] px-4 py-2"
          >
            <Filter size={16} />
            Filters
          </button>
          <select
            value={currentSort || "newest"}
            onChange={(e) => updateFilter("sort", e.target.value)}
            className="text-sm border border-[#EDE5D8] px-3 py-2 bg-white outline-none focus:border-[#D6B46A]"
          >
            {sortOptions.map((o) => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
        </div>

        <div className="flex gap-8">
          {/* Sidebar Filters */}
          <aside
            className={cn(
              "w-64 flex-shrink-0",
              "lg:block",
              filtersOpen ? "block" : "hidden"
            )}
          >
            {/* Filter by Type */}
            <div className="mb-6">
              <h3 className="font-heading text-base text-[#111111] mb-3">Filter</h3>
              <div className="flex flex-col gap-1">
                {filterOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => updateFilter("filter", opt.value)}
                    className={cn(
                      "text-left text-sm py-1.5 transition-colors",
                      (currentFilter || "") === opt.value
                        ? "text-[#D6B46A] font-medium"
                        : "text-[#777777] hover:text-[#111111]"
                    )}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="divider-gold opacity-30 my-4" />

            {/* Categories */}
            <div className="mb-6">
              <button
                onClick={() => setCategoryExpanded(!categoryExpanded)}
                className="flex items-center justify-between w-full font-heading text-base text-[#111111] mb-3"
              >
                Categories
                {categoryExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {categoryExpanded && (
                <div className="flex flex-col gap-1">
                  <button
                    onClick={() => updateFilter("category", "")}
                    className={cn(
                      "text-left text-sm py-1.5 transition-colors",
                      !currentCategory ? "text-[#D6B46A] font-medium" : "text-[#777777] hover:text-[#111111]"
                    )}
                  >
                    All Categories
                  </button>
                  {categories.map((cat) => (
                    <button
                      key={cat.id}
                      onClick={() => updateFilter("category", cat.slug)}
                      className={cn(
                        "text-left text-sm py-1.5 transition-colors",
                        currentCategory === cat.slug
                          ? "text-[#D6B46A] font-medium"
                          : "text-[#777777] hover:text-[#111111]"
                      )}
                    >
                      {cat.name}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="divider-gold opacity-30 my-4" />

            {/* Price Range */}
            <div>
              <button
                onClick={() => setPriceExpanded(!priceExpanded)}
                className="flex items-center justify-between w-full font-heading text-base text-[#111111] mb-3"
              >
                Price Range
                {priceExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </button>
              {priceExpanded && (
                <div className="flex flex-col gap-1">
                  {[
                    { label: "Under ₹500", min: "", max: "500" },
                    { label: "₹500 – ₹1,000", min: "500", max: "1000" },
                    { label: "₹1,000 – ₹2,000", min: "1000", max: "2000" },
                    { label: "₹2,000 – ₹5,000", min: "2000", max: "5000" },
                    { label: "Above ₹5,000", min: "5000", max: "" },
                  ].map((range) => (
                    <button
                      key={range.label}
                      onClick={() => {
                        const params = new URLSearchParams(window.location.search);
                        if (range.min) params.set("minPrice", range.min);
                        else params.delete("minPrice");
                        if (range.max) params.set("maxPrice", range.max);
                        else params.delete("maxPrice");
                        router.push(`/shop?${params.toString()}`);
                      }}
                      className="text-left text-sm py-1.5 text-[#777777] hover:text-[#D6B46A] transition-colors"
                    >
                      {range.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </aside>

          {/* Products */}
          <div className="flex-1 min-w-0">
            {/* Desktop sort */}
            <div className="hidden lg:flex items-center justify-end mb-6">
              <div className="flex items-center gap-3">
                <span className="text-sm text-[#777777]">Sort by:</span>
                <select
                  value={currentSort || "newest"}
                  onChange={(e) => updateFilter("sort", e.target.value)}
                  className="text-sm border border-[#EDE5D8] px-3 py-2 bg-white outline-none focus:border-[#D6B46A]"
                >
                  {sortOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>

            {initialProducts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center">
                <p className="font-heading text-2xl text-[#111111] mb-2">
                  No products found
                </p>
                <p className="text-[#777777] text-sm mb-6">
                  Try adjusting your filters or search term
                </p>
                <button
                  onClick={() => router.push("/shop")}
                  className="btn-gold px-6 py-3 rounded-sm text-sm"
                >
                  View All Products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
                {initialProducts.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
