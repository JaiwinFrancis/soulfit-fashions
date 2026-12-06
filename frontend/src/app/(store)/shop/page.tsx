import { Suspense } from "react";
import ShopClient from "@/components/shop/ShopClient";
import { CATALOG_PRODUCTS, WOMEN_CATEGORIES } from "@/lib/data/catalog";
import { serverApiFetch } from "@/lib/server-api";
import type { Category, Product } from "@/types";

export const metadata = {
  title: "Shop – Soulfit Fashions",
  description:
    "Browse our premium women's fashion collection. Filter by category, price, and style.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const { category, filter, q, sort, minPrice, maxPrice } = params;

  const qs = new URLSearchParams();
  if (category) qs.set("category", category);
  if (filter) qs.set("filter", filter);
  if (q) qs.set("q", q);
  if (sort) qs.set("sort", sort);
  if (minPrice) qs.set("minPrice", minPrice);
  if (maxPrice) qs.set("maxPrice", maxPrice);
  qs.set("limit", "60");

  const [catRes, prodRes] = await Promise.all([
    serverApiFetch<{ categories?: Category[] }>("/api/categories"),
    serverApiFetch<{ products?: Product[] }>(`/api/products?${qs.toString()}`),
  ]);

  let categories: Category[] = catRes.data?.categories ?? [];
  let products: Product[] = prodRes.data?.products ?? [];

  if (categories.length === 0) {
    categories = WOMEN_CATEGORIES.map((cat, idx) => ({
      id: cat.id,
      name: cat.name,
      slug: cat.slug,
      description: cat.description,
      image_url: cat.image,
      is_active: true,
      sort_order: idx + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }));
  }

  if (!prodRes.ok && products.length === 0) {
    let filtered = [...CATALOG_PRODUCTS];
    if (category) {
      filtered = filtered.filter(
        (p) => p.category?.slug === category || p.tags?.includes(category)
      );
    }
    if (filter === "new") filtered = filtered.filter((p) => p.is_new_arrival);
    if (filter === "bestsellers")
      filtered = filtered.filter((p) => p.is_best_seller);
    if (filter === "featured") filtered = filtered.filter((p) => p.is_featured);
    if (filter === "sale")
      filtered = filtered.filter((p) => p.sale_price !== null);
    if (q) {
      const queryLower = q.toLowerCase();
      filtered = filtered.filter((p) =>
        p.name.toLowerCase().includes(queryLower)
      );
    }
    products = filtered;
  }

  return (
    <Suspense fallback={<div className="min-h-screen" />}>
      <ShopClient
        initialProducts={products}
        categories={categories}
        currentCategory={category}
        currentFilter={filter}
        searchQuery={q}
        currentSort={sort}
      />
    </Suspense>
  );
}
