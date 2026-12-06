import { Router } from "express";
import { isSupabaseConfigured } from "../config/env";
import { createAnonClient } from "../lib/supabase";
import { getMergedCatalogProducts } from "../services/localStore";
import type { Product } from "../types";

const router = Router();

function filterCatalogProducts(
  items: Product[],
  query: Record<string, string | undefined>
): Product[] {
  let filtered = [...items].filter((p) => p.is_published);
  const { category, filter, q, sort, minPrice, maxPrice, limit } = query;

  if (category) {
    filtered = filtered.filter(
      (p) => p.category?.slug === category || p.tags?.includes(category)
    );
  }
  if (filter === "new") filtered = filtered.filter((p) => p.is_new_arrival);
  if (filter === "bestsellers")
    filtered = filtered.filter((p) => p.is_best_seller);
  if (filter === "featured") filtered = filtered.filter((p) => p.is_featured);
  if (filter === "sale") filtered = filtered.filter((p) => p.sale_price !== null);
  if (q) {
    const queryLower = q.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.name.toLowerCase().includes(queryLower) ||
        p.description?.toLowerCase().includes(queryLower)
    );
  }
  if (minPrice) {
    const min = Number(minPrice);
    if (!Number.isNaN(min)) filtered = filtered.filter((p) => p.price >= min);
  }
  if (maxPrice) {
    const max = Number(maxPrice);
    if (!Number.isNaN(max)) filtered = filtered.filter((p) => p.price <= max);
  }

  if (sort === "price_asc") {
    filtered.sort((a, b) => (a.sale_price ?? a.price) - (b.sale_price ?? b.price));
  } else if (sort === "price_desc") {
    filtered.sort((a, b) => (b.sale_price ?? b.price) - (a.sale_price ?? a.price));
  }

  const maxLimit = limit ? parseInt(limit, 10) : 60;
  return filtered.slice(0, Number.isNaN(maxLimit) ? 60 : maxLimit);
}

router.get("/", async (req, res) => {
  const category = req.query.category as string | undefined;
  const filter = req.query.filter as string | undefined;
  const q = req.query.q as string | undefined;
  const sort = req.query.sort as string | undefined;
  const minPrice = req.query.minPrice as string | undefined;
  const maxPrice = req.query.maxPrice as string | undefined;
  const limitParam = parseInt((req.query.limit as string) || "60", 10);
  const limit = Number.isNaN(limitParam) ? 60 : limitParam;

  if (isSupabaseConfigured()) {
    try {
      const supabase = createAnonClient();
      let query = supabase
        .from("products")
        .select(
          "*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)"
        )
        .eq("is_published", true);

      if (category) {
        const { data: cat } = await supabase
          .from("categories")
          .select("id")
          .eq("slug", category)
          .single();
        if (cat) query = query.eq("category_id", cat.id);
      }
      if (filter === "new") query = query.eq("is_new_arrival", true);
      if (filter === "bestsellers") query = query.eq("is_best_seller", true);
      if (filter === "featured") query = query.eq("is_featured", true);
      if (filter === "sale") query = query.not("sale_price", "is", null);
      if (q) query = query.ilike("name", `%${q}%`);
      if (minPrice) query = query.gte("price", Number(minPrice));
      if (maxPrice) query = query.lte("price", Number(maxPrice));

      const sortField =
        sort === "price_asc" || sort === "price_desc" ? "price" : "created_at";
      const sortAsc = sort === "price_asc";
      query = query.order(sortField, { ascending: sortAsc }).limit(limit);

      const { data: dbProducts } = await query;
      if (dbProducts && dbProducts.length > 0) {
        res.json({ products: dbProducts });
        return;
      }
    } catch {
      // fallback to merged catalog
    }
  }

  const products = filterCatalogProducts(getMergedCatalogProducts(), {
    category,
    filter,
    q,
    sort,
    minPrice,
    maxPrice,
    limit: String(limit),
  });
  res.json({ products });
});

router.get("/by-id/:id", async (req, res) => {
  const { id } = req.params;

  if (isSupabaseConfigured()) {
    try {
      const supabase = createAnonClient();
      const { data } = await supabase
        .from("products")
        .select("*, images:product_images(*), variants:product_variants(*)")
        .eq("id", id)
        .single();
      if (data) {
        res.json({ product: data });
        return;
      }
    } catch {
      // fallback
    }
  }

  const product = getMergedCatalogProducts().find((p) => p.id === id);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }
  res.json({ product });
});

router.get("/:slug", async (req, res) => {
  const { slug } = req.params;

  if (isSupabaseConfigured()) {
    try {
      const supabase = createAnonClient();
      const { data: product } = await supabase
        .from("products")
        .select(
          "*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)"
        )
        .eq("slug", slug)
        .eq("is_published", true)
        .single();

      if (product) {
        const { data: related } = await supabase
          .from("products")
          .select(
            "*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)"
          )
          .eq("is_published", true)
          .eq("category_id", product.category_id ?? "")
          .neq("id", product.id)
          .limit(4);

        res.json({ product, related: related ?? [] });
        return;
      }
    } catch {
      // fallback
    }
  }

  const catalog = getMergedCatalogProducts();
  const product = catalog.find((p) => p.slug === slug);
  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const related = catalog
    .filter(
      (p) => p.id !== product.id && p.category?.slug === product.category?.slug
    )
    .slice(0, 4);

  res.json({ product, related });
});

export default router;
