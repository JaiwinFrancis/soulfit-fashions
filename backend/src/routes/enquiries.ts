import { Router } from "express";
import crypto from "crypto";
import { isSupabaseConfigured } from "../config/env";
import { createAdminClient } from "../lib/supabase";
import { enquirySchema } from "../lib/validations";
import { requireAdmin } from "../middleware/auth";
import { getLocalEnquiries, saveLocalEnquiries } from "../services/localStore";
import type { Enquiry } from "../types";

const router = Router();

const submissionCache = new Map<string, number>();
const COOLDOWN_MS = 60_000;

router.post("/", async (req, res) => {
  try {
    const forwarded = req.headers["x-forwarded-for"];
    const ip =
      (typeof forwarded === "string"
        ? forwarded.split(",")[0]?.trim()
        : undefined) ||
      req.ip ||
      "unknown";

    const lastSubmit = submissionCache.get(ip);
    if (lastSubmit && Date.now() - lastSubmit < COOLDOWN_MS) {
      res
        .status(429)
        .json({ error: "Please wait before submitting another enquiry" });
      return;
    }

    const parsed = enquirySchema.safeParse(req.body);
    if (!parsed.success) {
      res
        .status(400)
        .json({ error: "Invalid data", details: parsed.error.flatten() });
      return;
    }

    const { phone, email, requirements } = parsed.data;

    if (isSupabaseConfigured()) {
      try {
        const adminClient = createAdminClient();
        const fiveMinutesAgo = new Date(Date.now() - 5 * 60 * 1000).toISOString();
        const { data: existing } = await adminClient
          .from("enquiries")
          .select("id")
          .eq("phone", phone)
          .gte("created_at", fiveMinutesAgo)
          .single();

        if (existing) {
          res.status(409).json({
            error: "An enquiry from this number was already submitted recently",
          });
          return;
        }

        const { error } = await adminClient.from("enquiries").insert({
          phone,
          email: email || null,
          requirements: requirements || null,
          status: "pending",
        });

        if (error) {
          console.warn(
            "Supabase enquiry insertion note (fallback enabled):",
            error.message
          );
        }
      } catch (dbErr) {
        console.warn("Database connection note:", dbErr);
      }
    } else {
      const now = new Date().toISOString();
      const enquiries = getLocalEnquiries();
      const newEnquiry: Enquiry = {
        id: crypto.randomUUID(),
        phone,
        email: email || null,
        requirements: requirements || null,
        status: "pending",
        admin_notes: null,
        created_at: now,
        updated_at: now,
      };
      enquiries.unshift(newEnquiry);
      saveLocalEnquiries(enquiries);
    }

    submissionCache.set(ip, Date.now());
    res.json({ success: true });
  } catch (error) {
    console.error("Enquiry API error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/", requireAdmin, async (req, res) => {
  const status = req.query.status as string | undefined;

  if (!isSupabaseConfigured()) {
    let enquiries = getLocalEnquiries();
    if (status) enquiries = enquiries.filter((e) => e.status === status);
    res.json({ enquiries });
    return;
  }

  const adminClient = createAdminClient();
  let query = adminClient
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  if (status) query = query.eq("status", status);

  const { data } = await query;
  res.json({ enquiries: data ?? [] });
});

export default router;
