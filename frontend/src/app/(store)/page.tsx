import { Suspense } from "react";
import {
  HeroSection,
  ShopByCategorySection,
  AboutSnippetSection,
  CustomStitchingBanner,
} from "@/components/home/HomeSections";
import FeaturedProducts from "@/components/products/FeaturedProducts";
import NewArrivalsMagneticSection from "@/components/home/NewArrivalsMagneticSection";
import { CATALOG_PRODUCTS } from "@/lib/data/catalog";
import { serverApiFetch } from "@/lib/server-api";
import type { Product } from "@/types";

export const revalidate = 0;

export const metadata = {
  title: "Soulfit Fashions – Premium Women's Fashion Boutique",
  description:
    "Discover premium women's fashion at Soulfit Fashions. Shop elegant ethnic wear, contemporary styles, and custom stitching services.",
};

async function getProducts(filter: string): Promise<Product[]> {
  const res = await serverApiFetch<{ products?: Product[] }>(
    `/api/products?filter=${encodeURIComponent(filter)}&limit=12`
  );

  if (res.ok && res.data?.products && res.data.products.length > 0) {
    return res.data.products;
  }

  if (filter === "featured") return CATALOG_PRODUCTS.filter((p) => p.is_featured);
  if (filter === "new") return CATALOG_PRODUCTS.filter((p) => p.is_new_arrival);
  if (filter === "bestsellers") return CATALOG_PRODUCTS.filter((p) => p.is_best_seller);
  return CATALOG_PRODUCTS;
}

export default async function HomePage() {
  const [newArrivals, bestSellers] = await Promise.all([
    getProducts("new"),
    getProducts("bestsellers"),
  ]);

  return (
    <>
      <HeroSection />
      <ShopByCategorySection />

      {newArrivals.length > 0 && (
        <Suspense fallback={null}>
          <NewArrivalsMagneticSection products={newArrivals} />
        </Suspense>
      )}

      {bestSellers.length > 0 && (
        <Suspense fallback={null}>
          <FeaturedProducts
            title="Best Sellers"
            subtitle="Most loved by our customers"
            products={bestSellers}
            viewAllHref="/shop?filter=bestsellers"
            bgColor="bg-[#F8F5EF]"
          />
        </Suspense>
      )}

      <CustomStitchingBanner />
      <AboutSnippetSection />
    </>
  );
}
