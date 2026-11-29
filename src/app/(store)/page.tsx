import { Suspense } from "react";
import {
  HeroSection,
  ShopByCategorySection,
  AboutSnippetSection,
  CustomStitchingBanner,
  WhatsAppFloat,
} from "@/components/home/HomeSections";
import FeaturedProducts from "@/components/products/FeaturedProducts";
import NewArrivalsMagneticSection from "@/components/home/NewArrivalsMagneticSection";
import { createClient } from "@/lib/supabase/server";
import { CATALOG_PRODUCTS } from "@/lib/data/catalog";
import { getMergedCatalogProducts } from "@/lib/productOverrides";

export const revalidate = 0;

export const metadata = {
  title: "Soulfit Fashions – Premium Women's Fashion Boutique",
  description:
    "Discover premium women's fashion at Soulfit Fashions. Shop elegant ethnic wear, contemporary styles, and custom stitching services.",
};

async function getProducts(filter: string) {
  const mergedCatalog = getMergedCatalogProducts();

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes("your-project")) {
    if (filter === "featured") return mergedCatalog.filter((p) => p.is_featured);
    if (filter === "new") return mergedCatalog.filter((p) => p.is_new_arrival);
    if (filter === "bestsellers") return mergedCatalog.filter((p) => p.is_best_seller);
    return mergedCatalog;
  }

  try {
    const supabase = await createClient();
    let query = supabase
      .from("products")
      .select(
        `*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)`
      )
      .eq("is_published", true)
      .order("created_at", { ascending: false })
      .limit(12);

    if (filter === "featured") query = query.eq("is_featured", true);
    if (filter === "new") query = query.eq("is_new_arrival", true);
    if (filter === "bestsellers") query = query.eq("is_best_seller", true);

    const { data } = await query;
    if (data && data.length > 0) return data;

    // Fallback if DB table is empty
    if (filter === "featured") return mergedCatalog.filter((p) => p.is_featured);
    if (filter === "new") return mergedCatalog.filter((p) => p.is_new_arrival);
    if (filter === "bestsellers") return mergedCatalog.filter((p) => p.is_best_seller);
    return mergedCatalog;
  } catch {
    return mergedCatalog;
  }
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
      <WhatsAppFloat />
    </>
  );
}
