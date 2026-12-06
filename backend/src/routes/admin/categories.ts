import { Router } from "express";
import crypto from "crypto";
import { isSupabaseConfigured } from "../../config/env";
import { createAdminClient } from "../../lib/supabase";
import { categorySchema } from "../../lib/validations";
import { requireAdmin } from "../../middleware/auth";
import { getLocalCategories, saveLocalCategories } from "../../services/localStore";

const router = Router();

router.get("/", async (_req, res) => {
  if (isSupabaseConfigured()) {
    try {
      const adminClient = createAdminClient();
      const { data: categories, error } = await adminClient
        .from("categories")
        .select("*, products:products(id)")
        .order("sort_order", { ascending: true });

      if (!error && categories && categories.length > 0) {
        res.json({ categories });
        return;
      }
    } catch {
      // fallback
    }
  }

  res.json({ categories: getLocalCategories() });
});

router.post("/", requireAdmin, async (req, res) => {
  const parsed = categorySchema.safeParse(req.body);
  if (!parsed.success) {
    res
      .status(400)
      .json({ error: "Invalid data", details: parsed.error.flatten() });
    return;
  }

  if (!isSupabaseConfigured()) {
    const now = new Date().toISOString();
    const categories = getLocalCategories();
    const category = {
      id: crypto.randomUUID(),
      name: parsed.data.name,
      slug: parsed.data.slug,
      description: parsed.data.description ?? null,
      image_url: parsed.data.image_url || null,
      is_active: parsed.data.is_active,
      sort_order: parsed.data.sort_order,
      created_at: now,
      updated_at: now,
      products: [],
    };
    categories.push(category);
    saveLocalCategories(categories);
    res.status(201).json({ category });
    return;
  }

  const adminClient = createAdminClient();
  const { data: category, error } = await adminClient
    .from("categories")
    .insert({
      ...parsed.data,
      image_url: parsed.data.image_url || null,
    })
    .select()
    .single();

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }
  res.status(201).json({ category });
});

router.patch("/", requireAdmin, async (req, res) => {
  const { id, ...categoryData } = req.body;
  if (!id) {
    res.status(400).json({ error: "Category ID is required" });
    return;
  }

  const parsed = categorySchema.partial().safeParse(categoryData);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data" });
    return;
  }

  if (!isSupabaseConfigured()) {
    const categories = getLocalCategories();
    const idx = categories.findIndex((c) => c.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Category not found" });
      return;
    }
    categories[idx] = {
      ...categories[idx],
      ...parsed.data,
      image_url:
        parsed.data.image_url === ""
          ? null
          : parsed.data.image_url ?? categories[idx].image_url,
      updated_at: new Date().toISOString(),
    };
    saveLocalCategories(categories);
    res.json({ category: categories[idx] });
    return;
  }

  const adminClient = createAdminClient();
  const { data: category, error } = await adminClient
    .from("categories")
    .update({
      ...parsed.data,
      image_url: parsed.data.image_url === "" ? null : parsed.data.image_url,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }
  res.json({ category });
});

router.delete("/", requireAdmin, async (req, res) => {
  const { id } = req.body;
  if (!id) {
    res.status(400).json({ error: "Category ID is required" });
    return;
  }

  if (!isSupabaseConfigured()) {
    const categories = getLocalCategories().filter((c) => c.id !== id);
    saveLocalCategories(categories);
    res.json({ success: true });
    return;
  }

  const adminClient = createAdminClient();
  const { error } = await adminClient.from("categories").delete().eq("id", id);
  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }
  res.json({ success: true });
});

export default router;
