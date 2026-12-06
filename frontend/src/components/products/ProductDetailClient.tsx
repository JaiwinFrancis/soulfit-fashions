"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Heart, ShoppingBag, Star, ChevronRight, Minus, Plus, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { useCartStore } from "@/store/cart";
import { useWishlistStore } from "@/store/wishlist";
import { formatPrice, getProductPrice, getPrimaryImage, getWhatsAppUrl, formatPhoneForWhatsApp } from "@/lib/utils";
import FeaturedProducts from "@/components/products/FeaturedProducts";
import type { Product, ProductVariant } from "@/types";

interface ProductDetailClientProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const rawImages = product.images ?? [];
  const primaryFallback = getPrimaryImage(rawImages, product.category?.name || product.name);
  const images = rawImages.length > 0 
    ? rawImages 
    : [{ id: "fallback-img", product_id: product.id, url: primaryFallback, alt_text: product.name, sort_order: 0, is_primary: true, created_at: "" }];
  const variants = product.variants ?? [];

  // Standard size ordering from least to largest
  const sizeOrder = ["XS", "S", "M", "L", "XL", "2XL", "3XL", "Free Size", "Semi-Stitched", "Unstitched"];

  // Get unique sizes and colours
  const rawSizes = [...new Set(variants.map((v) => v.size).filter(Boolean))] as string[];
  const sizes = [...rawSizes].sort((a, b) => {
    const idxA = sizeOrder.indexOf(a);
    const idxB = sizeOrder.indexOf(b);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return a.localeCompare(b);
  });

  const colours = [...new Set(variants.map((v) => v.colour).filter(Boolean))] as string[];

  const [selectedImage, setSelectedImage] = useState(0);
  // Default to the least size and first available colour
  const [selectedSize, setSelectedSize] = useState<string | null>(sizes[0] ?? null);
  const [selectedColour, setSelectedColour] = useState<string | null>(colours[0] ?? null);
  const [quantity, setQuantity] = useState(1);

  const addItem = useCartStore((s) => s.addItem);
  const { toggle, hasItem } = useWishlistStore();
  const isWishlisted = hasItem(product.id);

  const { current, original, discount } = getProductPrice(product);

  // Get available stock for selected combination
  const getVariantForSelection = (size: string | null, colour: string | null) => {
    return variants.find(
      (v) =>
        (sizes.length === 0 || v.size === size) &&
        (colours.length === 0 || v.colour === colour)
    );
  };

  const currentVariant = getVariantForSelection(selectedSize, selectedColour);
  const stock = currentVariant?.stock ?? product.total_stock ?? 0;
  const inStock = stock > 0;

  const handleAddToCart = () => {
    if (sizes.length > 0 && !selectedSize) {
      toast.error("Please select a size");
      return;
    }
    if (colours.length > 0 && !selectedColour) {
      toast.error("Please select a colour");
      return;
    }
    if (!inStock) {
      toast.error("This item is out of stock");
      return;
    }

    addItem({
      productId: product.id,
      variantId: currentVariant?.id ?? null,
      quantity,
      name: product.name,
      price: product.price,
      salePrice: product.sale_price,
      imageUrl: images[0]?.url ?? "/placeholder-product.jpg",
      size: selectedSize,
      colour: selectedColour,
      slug: product.slug,
    });
    toast.success(`${product.name} added to cart`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    setTimeout(() => {
      window.location.href = "/checkout";
    }, 300);
  };

  const phone = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "919345977432";
  const whatsappUrl = getWhatsAppUrl(
    formatPhoneForWhatsApp(phone),
    `Hi! I'm interested in: ${product.name} (${formatPrice(current)}). Link: ${process.env.NEXT_PUBLIC_APP_URL}/shop/${product.slug}`
  );

  return (
    <>
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-[#777777] mb-8">
          <Link href="/" className="hover:text-[#D6B46A]">Home</Link>
          <ChevronRight size={14} />
          <Link href="/shop" className="hover:text-[#D6B46A]">Shop</Link>
          {product.category && (
            <>
              <ChevronRight size={14} />
              <Link href={`/shop?category=${(product.category as { slug: string }).slug}`} className="hover:text-[#D6B46A]">
                {(product.category as { name: string }).name}
              </Link>
            </>
          )}
          <ChevronRight size={14} />
          <span className="text-[#111111] line-clamp-1">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Images */}
          <div className="flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            {images.length > 1 && (
              <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto sm:max-h-[600px]">
                {images.map((img, i) => (
                  <button
                    key={img.id}
                    onClick={() => setSelectedImage(i)}
                    className={`flex-shrink-0 w-16 h-20 sm:w-20 sm:h-24 relative overflow-hidden border-2 transition-all ${
                      selectedImage === i ? "border-[#D6B46A]" : "border-transparent"
                    }`}
                  >
                    <Image src={img.url} alt={img.alt_text || product.name} fill sizes="80px" className="object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main image */}
            <div className="flex-1 relative aspect-[3/4] bg-[#F8F5EF] overflow-hidden">
              {images.length > 0 ? (
                <motion.div
                  key={selectedImage}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <Image
                    src={images[selectedImage]?.url ?? getPrimaryImage(images)}
                    alt={product.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                    priority
                  />
                </motion.div>
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-[#EDE5D8]">
                  <ShoppingBag size={64} />
                </div>
              )}

              {/* Badges */}
              <div className="absolute top-4 left-4 flex flex-col gap-2">
                {product.is_new_arrival && (
                  <span className="bg-[#111111] text-[#D6B46A] text-[10px] font-medium tracking-widest uppercase px-2 py-1">
                    New
                  </span>
                )}
                {discount && (
                  <span className="bg-[#D6B46A] text-[#111111] text-[10px] font-semibold px-2 py-1">
                    -{discount}% OFF
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="py-2">
            {product.category && (
              <Link
                href={`/shop?category=${(product.category as { slug: string }).slug}`}
                className="text-xs font-medium tracking-widest uppercase text-[#D6B46A] hover:underline"
              >
                {(product.category as { name: string }).name}
              </Link>
            )}

            <h1 className="font-heading text-3xl sm:text-4xl text-[#111111] mt-2 mb-4">
              {product.name}
            </h1>

            {/* Price */}
            <div className="flex items-center gap-3 mb-6">
              <span className="font-heading text-3xl text-[#111111]">
                {formatPrice(current)}
              </span>
              {discount && (
                <>
                  <span className="text-[#777777] line-through text-lg">
                    {formatPrice(original)}
                  </span>
                  <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-sm">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2 mb-6">
              <div className={`w-2 h-2 rounded-full ${inStock ? "bg-green-500" : "bg-red-400"}`} />
              <span className="text-sm text-[#777777]">
                {inStock ? `In Stock (${stock} available)` : "Out of Stock"}
              </span>
            </div>

            {/* Sizes */}
            {sizes.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-[#111111]">Size</span>
                  {selectedSize && (
                    <span className="text-sm text-[#D6B46A]">{selectedSize}</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size as string)}
                      className={`px-4 py-2 text-sm border transition-all ${
                        selectedSize === size
                          ? "border-[#D6B46A] bg-[#D6B46A] text-[#111111] font-medium"
                          : "border-[#EDE5D8] text-[#777777] hover:border-[#D6B46A]"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Colours */}
            {colours.length > 0 && (
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-sm font-medium text-[#111111]">Colour</span>
                  {selectedColour && (
                    <span className="text-sm text-[#D6B46A]">{selectedColour}</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {colours.map((colour) => {
                    const colourVariant = variants.find((v) => v.colour === colour);
                    return (
                      <button
                        key={colour}
                        onClick={() => setSelectedColour(colour as string)}
                        className={`px-4 py-2 text-sm border transition-all flex items-center gap-2 ${
                          selectedColour === colour
                            ? "border-[#D6B46A]"
                            : "border-[#EDE5D8] hover:border-[#D6B46A]"
                        }`}
                      >
                        {colourVariant?.colour_hex && (
                          <span
                            className="w-4 h-4 rounded-full border border-[#EDE5D8]"
                            style={{ background: colourVariant.colour_hex }}
                          />
                        )}
                        {colour}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Quantity */}
            <div className="mb-6">
              <span className="text-sm font-medium text-[#111111] block mb-3">Quantity</span>
              <div className="flex items-center border border-[#EDE5D8] w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="p-3 hover:text-[#D6B46A] transition-colors"
                >
                  <Minus size={14} />
                </button>
                <span className="px-6 font-medium text-[#111111]">{quantity}</span>
                <button
                  onClick={() => setQuantity(Math.min(stock, quantity + 1))}
                  className="p-3 hover:text-[#D6B46A] transition-colors"
                  disabled={quantity >= stock}
                >
                  <Plus size={14} />
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 mb-6">
              <button
                onClick={handleAddToCart}
                disabled={!inStock}
                className="btn-gold flex-1 flex items-center justify-center gap-2 py-4 rounded-sm disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <ShoppingBag size={18} />
                Add to Cart
              </button>
              <button
                onClick={handleBuyNow}
                disabled={!inStock}
                className="flex-1 flex items-center justify-center gap-2 py-4 rounded-sm border-2 border-[#111111] text-[#111111] font-medium text-xs tracking-widest uppercase hover:bg-[#111111] hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Buy Now
              </button>
            </div>

            {/* Wishlist + WhatsApp */}
            <div className="flex gap-3 mb-8">
              <button
                onClick={() => toggle(product.id)}
                className={`flex items-center gap-2 text-sm transition-colors ${
                  isWishlisted ? "text-[#D6B46A]" : "text-[#777777] hover:text-[#D6B46A]"
                }`}
              >
                <Heart size={16} fill={isWishlisted ? "currentColor" : "none"} />
                {isWishlisted ? "Wishlisted" : "Add to Wishlist"}
              </button>
              <span className="text-[#EDE5D8]">|</span>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-[#777777] hover:text-[#25D366] transition-colors"
              >
                <MessageCircle size={16} />
                Enquire on WhatsApp
              </a>
            </div>

            {/* Description */}
            {product.description && (
              <div className="border-t border-[#EDE5D8] pt-6">
                <h3 className="font-heading text-lg text-[#111111] mb-3">Description</h3>
                <p className="text-sm text-[#777777] leading-relaxed whitespace-pre-wrap">
                  {product.description}
                </p>
              </div>
            )}

            {/* Product details */}
            <div className="border-t border-[#EDE5D8] pt-6 mt-6">
              <div className="grid grid-cols-2 gap-4 text-sm">
                {product.sku && (
                  <div>
                    <span className="text-[#777777]">SKU:</span>
                    <span className="ml-2 text-[#111111]">{product.sku}</span>
                  </div>
                )}
                {product.tags && product.tags.length > 0 && (
                  <div className="col-span-2">
                    <span className="text-[#777777]">Tags:</span>
                    <span className="ml-2 text-[#111111]">{product.tags.join(", ")}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <FeaturedProducts
          title="You May Also Like"
          subtitle="Related products"
          products={relatedProducts}
          viewAllHref="/shop"
          bgColor="bg-[#F8F5EF]"
        />
      )}
    </>
  );
}
