import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Sparkles, Heart, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "About Us – Soulfit Fashions",
  description: "Discover the story, vision, and craftsmanship behind Soulfit Fashions boutique.",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-[#111111] text-white py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase mb-4 inline-block">
            Our Journey & Heritage
          </span>
          <h1 className="font-heading text-4xl sm:text-6xl text-[#F8F5EF] mb-6">
            Fashion Crafted to Fit Your <span className="text-[#D6B46A] italic">Soul</span>
          </h1>
          <p className="text-[#A09080] text-lg max-w-2xl mx-auto leading-relaxed">
            Founded with a passion for timeless aesthetics, Soulfit Fashions brings together exquisite Indian craftsmanship and modern contemporary silhouettes.
          </p>
        </div>
      </div>

      {/* Story */}
      <div className="max-w-5xl mx-auto px-4 py-16 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-4 text-[#777777] leading-relaxed">
            <h2 className="font-heading text-3xl text-[#111111]">The Soulfit Story</h2>
            <p>
              At Soulfit Fashions, we believe that what you wear is an intimate reflection of your inner spirit. Every thread, fabric selection, and delicate hand-embroidery is curated with meticulous attention to detail.
            </p>
            <p>
              Whether you are looking for an ethereal wedding lehenga, a regal anarkali, or everyday elegance in breathable cotton kurtis, we tailor experiences that celebrate you in all your grace.
            </p>
          </div>
          <div className="relative aspect-square rounded-sm overflow-hidden bg-[#F8F5EF] flex items-center justify-center p-8 border border-[#EDE5D8]">
            <div className="relative w-72 h-80 rounded-2xl overflow-hidden shadow-2xl border border-[#D6B46A]/20">
              <Image
                src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?q=80&w=800&auto=format&fit=crop"
                alt="Soulfit Fashions Studio"
                fill
                sizes="288px"
                className="object-cover"
              />
            </div>
          </div>
        </div>

        {/* Core Pillars */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 pt-8 border-t border-[#EDE5D8]">
          <div className="p-6 bg-[#F8F5EF] border border-[#EDE5D8]">
            <Sparkles className="text-[#D6B46A] mb-3" size={28} />
            <h3 className="font-heading text-xl text-[#111111] mb-2">Artisan Craft</h3>
            <p className="text-sm text-[#777777]">Handpicked fabrics, authentic weaves, and master tailoring in every stitch.</p>
          </div>
          <div className="p-6 bg-[#F8F5EF] border border-[#EDE5D8]">
            <Heart className="text-[#D6B46A] mb-3" size={28} />
            <h3 className="font-heading text-xl text-[#111111] mb-2">Custom Stitching</h3>
            <p className="text-sm text-[#777777]">Personalized fit adjustments and bespoke tailoring to make every outfit uniquely yours.</p>
          </div>
          <div className="p-6 bg-[#F8F5EF] border border-[#EDE5D8]">
            <ShieldCheck className="text-[#D6B46A] mb-3" size={28} />
            <h3 className="font-heading text-xl text-[#111111] mb-2">Uncompromised Quality</h3>
            <p className="text-sm text-[#777777]">Pure silk, organza, georgette, and finest cottons tested for longevity and comfort.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
