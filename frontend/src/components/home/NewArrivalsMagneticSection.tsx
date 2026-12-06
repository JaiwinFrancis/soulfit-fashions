"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import MagneticCarousel, { CarouselItem } from "@/components/ui/MagneticCarousel";
import { Product } from "@/types";
import { getPrimaryImage } from "@/lib/utils";

interface NewArrivalsMagneticSectionProps {
  products: Product[];
}

export default function NewArrivalsMagneticSection({
  products,
}: NewArrivalsMagneticSectionProps) {
  if (!products || products.length === 0) return null;

  const items: CarouselItem[] = products.slice(0, 9).map((product) => {
    const primaryImg = getPrimaryImage(product.images, product.category?.name || product.name);

    return {
      id: product.id,
      src: primaryImg,
      title: product.name,
      category: product.category?.name || "New Arrival",
      price: product.price,
      salePrice: product.sale_price,
      href: `/shop/${product.slug}`,
    };
  });

  return (
    <section className="relative py-20 bg-[#0E0E0E] text-[#F8F5EF] overflow-hidden border-t border-b border-[#D6B46A]/15">
      {/* Subtle radial backdrop glows */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[350px] bg-[#D6B46A]/5 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={14} className="text-[#D6B46A]" />
              <span className="text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase">
                Curated New In
              </span>
            </div>
            <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl text-[#F8F5EF]">
              New Arrivals
            </h2>
            <p className="text-[#A09080] text-sm sm:text-base mt-2 max-w-md">
              Hover to expand each silhouette with magnetic fluidity; click to inspect and shop.
            </p>
          </div>

          <Link
            href="/shop?filter=new"
            className="group inline-flex items-center gap-2 text-xs font-medium tracking-widest uppercase text-[#D6B46A] hover:text-[#F8F5EF] transition-colors"
          >
            <span>View All New In</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Magnetic Carousel Animation */}
        <div className="w-full flex justify-center py-4">
          <MagneticCarousel
            items={items}
            collapsedWidth={110}
            hoverWidth={220}
            collapsedHeight={400}
            hoverHeight={400}
            openSize={520}
            gap={16}
            influence={220}
          />
        </div>
      </div>
    </section>
  );
}
