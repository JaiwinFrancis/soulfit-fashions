"use client";

import { useSyncExternalStore } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { toast } from "sonner";
import { cn, formatPrice, getProductPrice, getPrimaryImage } from "@/lib/utils";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import type { Product } from "@/types";

const emptySubscribe = () => () => {};

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const router = useRouter();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
  const addItem = useCartStore((s) => s.addItem);
  const { toggle, hasItem } = useWishlistStore();

  const isWishlisted = mounted && hasItem(product.id);

  const { current, original, discount } = getProductPrice(product);
  const imageUrl = getPrimaryImage(product.images, product.category?.name || product.name);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // For products with variants, navigate to PDP
    if (product.variants && product.variants.length > 0) {
      router.push(`/shop/${product.slug}`);
      return;
    }
    addItem({
      productId: product.id,
      variantId: null,
      quantity: 1,
      name: product.name,
      price: product.price,
      salePrice: product.sale_price,
      imageUrl,
      size: null,
      colour: null,
      slug: product.slug,
    });
    toast.success(`${product.name} added to cart`);
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product.id);
    toast.success(
      isWishlisted ? "Removed from wishlist" : "Added to wishlist"
    );
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.06 }}
    >
      <div className="group product-card block">
        {/* Image Container */}
        <div className="relative overflow-hidden bg-[#F8F5EF] aspect-[3/4]">
          <Link href={`/shop/${product.slug}`} className="block relative w-full h-full">
            <Image
              src={imageUrl}
              alt={product.name}
              fill
              className="product-card-img object-cover"
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            />
          </Link>

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1.5 pointer-events-none">
            {product.is_new_arrival && (
              <span className="bg-[#111111] text-[#D6B46A] text-[10px] font-medium tracking-widest uppercase px-2 py-1">
                New
              </span>
            )}
            {discount && (
              <span className="bg-[#D6B46A] text-[#111111] text-[10px] font-semibold px-2 py-1">
                -{discount}%
              </span>
            )}
            {product.total_stock === 0 && (
              <span className="bg-[#777777] text-white text-[10px] font-medium px-2 py-1">
                Sold Out
              </span>
            )}
          </div>

          {/* Action buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
            <button
              type="button"
              onClick={handleWishlist}
              className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center transition-all shadow-sm",
                isWishlisted
                  ? "bg-[#D6B46A] text-[#111111]"
                  : "bg-white text-[#242424] hover:bg-[#D6B46A] hover:text-[#111111]"
              )}
              aria-label="Add to wishlist"
            >
              <Heart size={14} fill={isWishlisted ? "currentColor" : "none"} />
            </button>
            <Link
              href={`/shop/${product.slug}`}
              className="w-8 h-8 rounded-full bg-white flex items-center justify-center hover:bg-[#D6B46A] hover:text-[#111111] transition-all shadow-sm"
              aria-label="Quick view"
            >
              <Eye size={14} />
            </Link>
          </div>

          {/* Add to cart hover overlay */}
          <div className="absolute bottom-0 left-0 right-0 bg-[#111111]/90 backdrop-blur-sm py-3 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-10">
            <button
              type="button"
              onClick={handleAddToCart}
              className="w-full flex items-center justify-center gap-2 text-[#D6B46A] text-xs font-medium tracking-widest uppercase"
            >
              <ShoppingBag size={14} />
              {product.variants && product.variants.length > 0
                ? "Select Options"
                : "Add to Cart"}
            </button>
          </div>
        </div>

        {/* Info */}
        <Link href={`/shop/${product.slug}`} className="block pt-4 pb-2">
          {product.category && (
            <p className="text-[10px] font-medium tracking-widest uppercase text-[#777777] mb-1">
              {product.category.name}
            </p>
          )}
          <h3 className="font-heading text-base text-[#111111] leading-tight mb-2 group-hover:text-[#D6B46A] transition-colors line-clamp-2">
            {product.name}
          </h3>
          <div className="flex items-center gap-2">
            <span className="font-body font-semibold text-[#111111]">
              {formatPrice(current)}
            </span>
            {discount && (
              <span className="font-body text-sm text-[#777777] line-through">
                {formatPrice(original)}
              </span>
            )}
          </div>
        </Link>
      </div>
    </motion.div>
  );
}
