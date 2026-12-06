import { Router } from "express";
import { isSupabaseConfigured } from "../../config/env";
import { createAdminClient } from "../../lib/supabase";
import { requireAdmin } from "../../middleware/auth";
import { getLocalEnquiries, saveLocalEnquiries } from "../../services/localStore";

const router = Router();

router.get("/", requireAdmin, async (req, res) => {
  const status = req.query.status as string | undefined;

  if (!isSupabaseConfigured()) {
    let enquiries = getLocalEnquiries();
    if (status) enquiries = enquiries.filter((e) => e.status === status);
    res.json({ enquiries });
    return;
  }

  try {
    const admin = createAdminClient();
    let query = admin
      .from("enquiries")
      .select("*")
      .order("created_at", { ascending: false });

    if (status) query = query.eq("status", status);

    const { data } = await query;
    res.json({ enquiries: data ?? [] });
  } catch {
    res.json({ enquiries: [] });
  }
});

router.patch("/", requireAdmin, async (req, res) => {
  const { id, status, admin_notes } = req.body;
  if (!id) {
    res.status(400).json({ error: "Enquiry ID required" });
    return;
  }

  if (!isSupabaseConfigured()) {
    const enquiries = getLocalEnquiries();
    const idx = enquiries.findIndex((e) => e.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Enquiry not found" });
      return;
    }
    if (status) enquiries[idx].status = status;
    if (admin_notes !== undefined) enquiries[idx].admin_notes = admin_notes;
    enquiries[idx].updated_at = new Date().toISOString();
    saveLocalEnquiries(enquiries);
    res.json({ enquiry: enquiries[idx] });
    return;
  }

  const admin = createAdminClient();
  const updateData: Record<string, unknown> = {};
  if (status) updateData.status = status;
  if (admin_notes !== undefined) updateData.admin_notes = admin_notes;

  const { data, error } = await admin
    .from("enquiries")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }
  res.json({ enquiry: data });
});

export default router;
