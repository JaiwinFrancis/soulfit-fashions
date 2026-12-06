import { Router } from "express";
import { isSupabaseConfigured } from "../config/env";
import { createAnonClient } from "../lib/supabase";
import { getLocalCategories } from "../services/localStore";

const router = Router();

router.get("/", async (_req, res) => {
  if (isSupabaseConfigured()) {
    try {
      const supabase = createAnonClient();
      const { data } = await supabase
        .from("categories")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true });

      if (data && data.length > 0) {
        res.json({ categories: data });
        return;
      }
    } catch {
      // fallback to local categories
    }
  }

  const localCategories = getLocalCategories().filter((c) => c.is_active);
  res.json({ categories: localCategories });
});

export default router;
