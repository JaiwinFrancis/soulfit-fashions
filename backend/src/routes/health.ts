import { Router } from "express";
import { isSupabaseConfigured } from "../config/env";

const router = Router();

router.get("/", (_req, res) => {
  res.json({
    ok: true,
    service: "soulfit-fashions-backend",
    supabaseConfigured: isSupabaseConfigured(),
    timestamp: new Date().toISOString(),
  });
});

export default router;
