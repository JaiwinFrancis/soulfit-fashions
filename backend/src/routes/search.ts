import { Router } from "express";
import { isSupabaseConfigured } from "../config/env";
import { createAnonClient } from "../lib/supabase";
import { getMergedCatalogProducts } from "../services/localStore";

const router = Router();

router.get("/", async (req, res) => {
  const q = String(req.query.q || "").trim();
  if (q.length < 2) {
    res.json({ products: [] });
    return;
  }

  if (isSupabaseConfigured()) {
    try {
      const supabase = createAnonClient();
      const { data } = await supabase
        .from("products")
        .select("*, images:product_images(*), category:categories(name)")
        .eq("is_published", true)
        .ilike("name", `%${q}%`)
        .limit(6);

      if (data && data.length > 0) {
        res.json({ products: data });
        return;
      }
    } catch {
      // fallback
    }
  }

  const lower = q.toLowerCase();
  const matches = getMergedCatalogProducts()
    .filter(
      (p) =>
        p.is_published &&
        (p.name.toLowerCase().includes(lower) ||
          p.category?.name?.toLowerCase().includes(lower))
    )
    .slice(0, 6);

  res.json({ products: matches });
});

export default router;
