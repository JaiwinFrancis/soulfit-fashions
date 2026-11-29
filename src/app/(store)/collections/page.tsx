import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { WOMEN_CATEGORIES } from "@/lib/data/catalog";

export const metadata = {
  title: "Collections & Categories – Soulfit Fashions",
  description:
    "Explore our complete fashion collections and categories. Handcrafted ethnic wear, modern silhouettes, festive edits, and bespoke styling.",
};

export default function CollectionsPage() {
  return (
    <div className="min-h-screen bg-[#F8F5EF]">
      {/* Hero Header */}
      <section className="relative bg-[#111111] text-[#F8F5EF] py-20 px-4 sm:px-6 lg:px-8 text-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#111111] via-[#1a1a1a] to-[#111111] opacity-90" />
        <div className="relative max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase mb-4">
            <Sparkles size={14} /> Curated Catalog
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl text-[#F8F5EF] mb-4">
            All Collections & Categories
          </h1>
          <p className="font-body text-[#A09080] text-base sm:text-lg max-w-xl mx-auto leading-relaxed">
            Browse through our full spectrum of boutique categories — from heirloom sarees and regal lehengas to contemporary western silhouettes and co-ord sets.
          </p>
        </div>
      </section>

      {/* Categories Grid */}
      <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {WOMEN_CATEGORIES.map((cat) => {
            const targetHref = `/shop?category=${cat.slug}`;

            return (
              <div
                key={cat.id || cat.slug}
                className="group relative bg-white border border-[#EDE5D8] hover:border-[#D6B46A] transition-all duration-300 rounded-sm overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-md"
              >
                {/* Image Showcase */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EDE5D8]">
                  <Image
                    src={cat.image}
                    alt={cat.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />

                  {/* Emoji Tag Badge */}
                  <span className="absolute top-4 left-4 bg-[#111111]/85 backdrop-blur-sm text-[#D6B46A] border border-[#D6B46A]/30 text-xs px-3 py-1 font-body uppercase tracking-wider">
                    {cat.emoji} Collection
                  </span>

                  {/* Overlay Title */}
                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="font-heading text-2xl mb-1 text-[#F8F5EF] group-hover:text-[#D6B46A] transition-colors">
                      {cat.name}
                    </h3>
                  </div>
                </div>

                {/* Content & Subcategories */}
                <div className="p-5 flex flex-col flex-1 justify-between bg-white">
                  <div>
                    <p className="text-xs sm:text-sm text-[#777777] font-body leading-relaxed mb-4 line-clamp-2">
                      {cat.description}
                    </p>

                    {/* Subcategory tags preview */}
                    {cat.subcategories && cat.subcategories.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-5">
                        {cat.subcategories.slice(0, 3).map((sub) => (
                          <span
                            key={sub}
                            className="text-[10px] bg-[#F8F5EF] text-[#666666] px-2 py-0.5 rounded border border-[#EDE5D8]"
                          >
                            {sub}
                          </span>
                        ))}
                        {cat.subcategories.length > 3 && (
                          <span className="text-[10px] text-[#A09080] px-1 py-0.5">
                            +{cat.subcategories.length - 3} more
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <Link
                    href={targetHref}
                    className="inline-flex items-center justify-between text-xs font-body font-medium uppercase tracking-widest text-[#111111] group-hover:text-[#D6B46A] transition-colors pt-3 border-t border-[#EDE5D8]"
                  >
                    <span>Explore {cat.name}</span>
                    <ArrowRight size={15} className="transform transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Custom Stitching Callout - Full-width seamless banner */}
      <section className="w-full bg-[#111111] text-[#F8F5EF] border-t border-[#D6B46A]/20">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl text-center md:text-left">
            <span className="text-[#D6B46A] text-xs font-body uppercase tracking-widest">
              Bespoke Tailoring
            </span>
            <h2 className="font-heading text-3xl sm:text-4xl text-[#F8F5EF] mt-2 mb-3">
              Looking for Custom Stitching?
            </h2>
            <p className="text-sm sm:text-base text-[#A09080] font-light leading-relaxed">
              Have a specific silhouette or design in mind? Our master artisans offer bespoke tailoring, custom sizing, and custom designs made exclusively for you.
            </p>
          </div>
          <Link
            href="/custom-stitching"
            className="btn-gold px-8 py-3.5 rounded-full text-xs font-medium tracking-widest uppercase shadow-[0_4px_24px_rgba(214,180,106,0.3)] hover:scale-105 transition-transform whitespace-nowrap"
          >
            Request Custom Stitching
          </Link>
        </div>
      </section>
    </div>
  );
}
