import { Suspense } from "react";
import { createClient } from "@/lib/supabase/server";
import ShopClient from "@/components/shop/ShopClient";
import { CATALOG_PRODUCTS, WOMEN_CATEGORIES } from "@/lib/data/catalog";
import { Category, Product } from "@/types";

export const metadata = {
  title: "Shop – Soulfit Fashions",
  description: "Browse our premium women's fashion collection. Filter by category, price, and style.",
};

export default async function ShopPage({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | undefined }>;
}) {
  const params = await searchParams;
  const { category, filter, q, sort, minPrice, maxPrice } = params;

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  let categories: Category[] = [];
  let products: Product[] = [];

  if (url && !url.includes("your-project")) {
    try {
      const supabase = await createClient();

      // Get categories
      const { data: dbCategories } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");

      if (dbCategories && dbCategories.length > 0) {
        categories = dbCategories;
      }

      // Get products
      let query = supabase
        .from("products")
        .select("*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)")
        .eq("is_published", true);

      if (category) {
        const { data: cat } = await supabase.from("categories").select("id").eq("slug", category).single();
        if (cat) query = query.eq("category_id", cat.id);
      }
      if (filter === "new") query = query.eq("is_new_arrival", true);
      if (filter === "bestsellers") query = query.eq("is_best_seller", true);
      if (filter === "featured") query = query.eq("is_featured", true);
      if (filter === "sale") query = query.not("sale_price", "is", null);
      if (q) query = query.ilike("name", `%${q}%`);
      if (minPrice) query = query.gte("price", Number(minPrice));
      if (maxPrice) query = query.lte("price", Number(maxPrice));

      const sortField = sort === "price_asc" ? "price" : sort === "price_desc" ? "price" : "created_at";
      const sortAsc = sort === "price_asc" ? true : false;
      query = query.order(sortField, { ascending: sortAsc });

      const { data: dbProducts } = await query.limit(60);
      if (dbProducts && dbProducts.length > 0) {
        products = dbProducts;
      }
    } catch {
      // fallback
    }
  }

  // Fallback to built-in women's categories and products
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

  if (products.length === 0) {
    let filtered = [...CATALOG_PRODUCTS];
    if (category) {
      filtered = filtered.filter((p) => p.category?.slug === category || p.tags?.includes(category));
    }
    if (filter === "new") filtered = filtered.filter((p) => p.is_new_arrival);
    if (filter === "bestsellers") filtered = filtered.filter((p) => p.is_best_seller);
    if (filter === "featured") filtered = filtered.filter((p) => p.is_featured);
    if (filter === "sale") filtered = filtered.filter((p) => p.sale_price !== null);
    if (q) {
      const queryLower = q.toLowerCase();
      filtered = filtered.filter((p) => p.name.toLowerCase().includes(queryLower));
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
