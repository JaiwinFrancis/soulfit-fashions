import { Router } from "express";
import { env, isSupabaseConfigured } from "../config/env";
import { createAdminClient, createAnonClient } from "../lib/supabase";
import { loginSchema } from "../lib/validations";
import { verifyAdminRequest } from "../middleware/auth";

const router = Router();

router.post("/admin/login", async (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid credentials format" });
    return;
  }

  const { email, password } = parsed.data;

  if (!isSupabaseConfigured()) {
    const validEmail =
      email === env.adminEmail || email === "admin@soulfitfashions.com";
    if (validEmail && password === env.adminPassword) {
      res.cookie("soulfit_admin_session", "authenticated", {
        httpOnly: false,
        path: "/",
        maxAge: 86400 * 1000,
        sameSite: "lax",
      });
      res.json({
        success: true,
        user: { id: "local-admin", email },
      });
      return;
    }

    res.status(401).json({
      error:
        "Invalid credentials. For local preview, use admin@soulfit.com / admin123",
    });
    return;
  }

  try {
    const supabase = createAnonClient();
    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error || !data.user) {
      res.status(401).json({ error: "Invalid credentials" });
      return;
    }

    const adminClient = createAdminClient();
    const { data: role } = await adminClient
      .from("user_roles")
      .select("role")
      .eq("user_id", data.user.id)
      .single();

    if (role?.role !== "admin") {
      res
        .status(403)
        .json({ error: "Access denied. Admin privileges required." });
      return;
    }

    res.cookie("soulfit_admin_session", "authenticated", {
      httpOnly: false,
      path: "/",
      maxAge: 86400 * 1000,
      sameSite: "lax",
    });

    res.json({
      success: true,
      user: { id: data.user.id, email: data.user.email },
      accessToken: data.session?.access_token,
    });
  } catch {
    res.status(500).json({ error: "Authentication failed" });
  }
});

router.post("/admin/logout", (_req, res) => {
  res.clearCookie("soulfit_admin_session", { path: "/" });
  res.json({ success: true });
});

router.get("/admin/session", async (req, res) => {
  const admin = await verifyAdminRequest(req);
  if (!admin) {
    res.status(401).json({ authenticated: false });
    return;
  }
  res.json({ authenticated: true, user: admin });
});

export default router;
