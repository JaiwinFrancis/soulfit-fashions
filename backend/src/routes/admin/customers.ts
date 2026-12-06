import { Router } from "express";
import { isSupabaseConfigured } from "../../config/env";
import { createAdminClient } from "../../lib/supabase";
import { requireAdmin } from "../../middleware/auth";

const router = Router();

router.get("/", requireAdmin, async (_req, res) => {
  if (!isSupabaseConfigured()) {
    res.json({ profiles: [] });
    return;
  }

  try {
    const admin = createAdminClient();
    const { data: profiles } = await admin
      .from("profiles")
      .select("*, orders:orders(id, total, status, created_at)")
      .order("created_at", { ascending: false });

    res.json({ profiles: profiles ?? [] });
  } catch {
    res.json({ profiles: [] });
  }
});

export default router;
