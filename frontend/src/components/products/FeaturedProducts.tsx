import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/components/products/ProductCard";
import type { Product } from "@/types";

interface FeaturedProductsProps {
  title: string;
  subtitle?: string;
  products: Product[];
  viewAllHref: string;
  bgColor?: string;
}

export default function FeaturedProducts({
  title,
  subtitle,
  products,
  viewAllHref,
  bgColor = "bg-white",
}: FeaturedProductsProps) {
  if (!products || products.length === 0) return null;

  return (
    <section className={`py-20 ${bgColor}`}>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <span className="text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase">
              {subtitle}
            </span>
            <h2 className="font-heading text-4xl sm:text-5xl text-[#111111] mt-1">
              {title}
            </h2>
          </div>
          <Link
            href={viewAllHref}
            className="inline-flex items-center gap-2 text-sm font-medium text-[#D6B46A] hover:gap-3 transition-all underline-gold"
          >
            View All
            <ArrowRight size={16} />
          </Link>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
