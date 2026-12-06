import { Router } from "express";
import crypto from "crypto";
import { isSupabaseConfigured } from "../../config/env";
import { createAdminClient } from "../../lib/supabase";
import { productSchema } from "../../lib/validations";
import { requireAdmin } from "../../middleware/auth";
import {
  addLocalCustomProduct,
  getLocalCategories,
  getLocalProductOverrides,
  getMergedCatalogProducts,
  markLocalProductDeleted,
  saveLocalProductOverride,
} from "../../services/localStore";
import type { Product } from "../../types";

const router = Router();

router.get("/", async (req, res) => {
  const page = parseInt((req.query.page as string) || "1", 10);
  const limit = parseInt((req.query.limit as string) || "100", 10);
  const offset = (page - 1) * limit;
  const adminOnly = req.query.admin === "true";

  const localOverrides = getLocalProductOverrides();

  if (isSupabaseConfigured()) {
    try {
      const adminClient = createAdminClient();
      let query = adminClient
        .from("products")
        .select(
          "*, images:product_images(*), variants:product_variants(*), category:categories(name, slug)",
          { count: "exact" }
        )
        .order("created_at", { ascending: false })
        .range(offset, offset + limit - 1);

      if (!adminOnly) query = query.eq("is_published", true);

      const { data: products, count } = await query;
      if (products && products.length > 0) {
        const merged = products.map((p: Product) => {
          const ov = localOverrides[p.id];
          return ov ? { ...p, ...ov } : p;
        });
        res.json({ products: merged, total: count ?? merged.length });
        return;
      }
    } catch {
      // fallback
    }
  }

  let localProducts = getMergedCatalogProducts().map((p) => ({
    ...p,
    category: p.category || { name: "Apparel" },
  }));
  if (!adminOnly) localProducts = localProducts.filter((p) => p.is_published);

  const sliced = localProducts.slice(offset, offset + limit);
  res.json({ products: sliced, total: localProducts.length });
});

router.post("/", requireAdmin, async (req, res) => {
  const { images, variants, ...productData } = req.body;
  const parsed = productSchema.safeParse(productData);
  if (!parsed.success) {
    res
      .status(400)
      .json({ error: "Invalid data", details: parsed.error.flatten() });
    return;
  }

  if (!isSupabaseConfigured()) {
    const now = new Date().toISOString();
    const productId = crypto.randomUUID();
    const categories = getLocalCategories();
    const cat = categories.find((c) => c.id === parsed.data.category_id);

    const newProduct: Product = {
      id: productId,
      category_id: parsed.data.category_id ?? null,
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description ?? null,
      price: parsed.data.price,
      sale_price: parsed.data.sale_price ?? null,
      sku: parsed.data.sku ?? null,
      is_featured: parsed.data.is_featured,
      is_published: parsed.data.is_published,
      is_new_arrival: parsed.data.is_new_arrival,
      is_best_seller: parsed.data.is_best_seller,
      total_stock: parsed.data.total_stock,
      meta_title: parsed.data.meta_title ?? null,
      meta_description: parsed.data.meta_description ?? null,
      tags: parsed.data.tags ?? null,
      created_at: now,
      updated_at: now,
      category: cat ? { id: cat.id, name: cat.name, slug: cat.slug } : undefined,
      images: Array.isArray(images)
        ? images.map((img: { url: string }, i: number) => ({
            id: crypto.randomUUID(),
            product_id: productId,
            url: typeof img === "string" ? img : img.url,
            alt_text: parsed.data.name,
            sort_order: i,
            is_primary: i === 0,
            created_at: now,
          }))
        : [],
      variants: Array.isArray(variants)
        ? variants.map(
            (v: { size?: string; colour?: string; stock?: number; sku?: string }) => ({
              id: crypto.randomUUID(),
              product_id: productId,
              size: v.size || null,
              colour: v.colour || null,
              colour_hex: null,
              stock: v.stock || 0,
              sku: v.sku || null,
              created_at: now,
              updated_at: now,
            })
          )
        : [],
    };

    addLocalCustomProduct(newProduct);
    res.status(201).json({ product: newProduct });
    return;
  }

  const adminClient = createAdminClient();
  const { data: product, error } = await adminClient
    .from("products")
    .insert(parsed.data)
    .select()
    .single();
  if (error || !product) {
    res.status(500).json({ error: error?.message || "Failed to create product" });
    return;
  }

  if (images && Array.isArray(images) && images.length > 0) {
    const imagesToInsert = images.map((img: { url: string }, i: number) => ({
      product_id: product.id,
      url: typeof img === "string" ? img : img.url,
      alt_text: product.name,
      sort_order: i,
      is_primary: i === 0,
    }));
    await adminClient.from("product_images").insert(imagesToInsert);
  }

  if (variants && Array.isArray(variants) && variants.length > 0) {
    const variantsToInsert = variants.map(
      (v: { size?: string; colour?: string; stock?: number; sku?: string }) => ({
        product_id: product.id,
        size: v.size || null,
        colour: v.colour || null,
        stock: v.stock || 0,
        sku: v.sku || null,
      })
    );
    await adminClient.from("product_variants").insert(variantsToInsert);
  }

  res.status(201).json({ product });
});

router.patch("/", requireAdmin, async (req, res) => {
  const { id, images, variants, ...productData } = req.body;
  if (!id) {
    res.status(400).json({ error: "Product ID required" });
    return;
  }

  const overridePayload: Record<string, unknown> = { ...productData };
  if (Array.isArray(images)) {
    overridePayload.images = images.map((img: { url?: string } | string, i: number) => ({
      id: `img-${i}`,
      product_id: id,
      url: typeof img === "string" ? img : img.url || "",
      alt_text: (productData.name as string) || "",
      sort_order: i,
      is_primary: i === 0,
      created_at: new Date().toISOString(),
    }));
  }
  if (Array.isArray(variants)) {
    overridePayload.variants = variants;
  }

  saveLocalProductOverride(id, overridePayload);

  if (!isSupabaseConfigured()) {
    res.json({ product: { id, ...overridePayload } });
    return;
  }

  const parsed = productSchema.partial().safeParse(productData);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data" });
    return;
  }

  try {
    const adminClient = createAdminClient();
    const { data: product, error } = await adminClient
      .from("products")
      .update(parsed.data)
      .eq("id", id)
      .select()
      .single();

    if (error || !product) {
      res.json({ product: { id, ...overridePayload } });
      return;
    }

    if (images && Array.isArray(images)) {
      await adminClient.from("product_images").delete().eq("product_id", id);
      if (images.length > 0) {
        const imagesToInsert = images.map(
          (img: { url?: string } | string, i: number) => ({
            product_id: id,
            url: typeof img === "string" ? img : img.url,
            alt_text: product.name,
            sort_order: i,
            is_primary: i === 0,
          })
        );
        await adminClient.from("product_images").insert(imagesToInsert);
      }
    }

    if (variants && Array.isArray(variants)) {
      await adminClient.from("product_variants").delete().eq("product_id", id);
      if (variants.length > 0) {
        const variantsToInsert = variants.map(
          (v: { size?: string; colour?: string; stock?: number; sku?: string }) => ({
            product_id: id,
            size: v.size || null,
            colour: v.colour || null,
            stock: v.stock || 0,
            sku: v.sku || null,
          })
        );
        await adminClient.from("product_variants").insert(variantsToInsert);
      }
    }

    res.json({ product });
  } catch {
    res.json({ product: { id, ...overridePayload } });
  }
});

router.delete("/", requireAdmin, async (req, res) => {
  const { id } = req.body;
  if (!id) {
    res.status(400).json({ error: "Product ID required" });
    return;
  }

  markLocalProductDeleted(id);

  if (!isSupabaseConfigured()) {
    res.json({ success: true });
    return;
  }

  const adminClient = createAdminClient();
  const { error } = await adminClient.from("products").delete().eq("id", id);
  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }
  res.json({ success: true });
});

export default router;
