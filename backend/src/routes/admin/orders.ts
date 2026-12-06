import { Router } from "express";
import { isSupabaseConfigured } from "../../config/env";
import { createAdminClient } from "../../lib/supabase";
import { requireAdmin } from "../../middleware/auth";
import { getLocalOrders, saveLocalOrders } from "../../services/localStore";

const router = Router();

router.get("/", requireAdmin, async (req, res) => {
  const page = parseInt((req.query.page as string) || "1", 10);
  const limit = parseInt((req.query.limit as string) || "50", 10);
  const status = req.query.status as string | undefined;
  const offset = (page - 1) * limit;

  if (!isSupabaseConfigured()) {
    let orders = getLocalOrders();
    if (status) orders = orders.filter((o) => o.status === status);
    res.json({
      orders: orders.slice(offset, offset + limit),
      total: orders.length,
    });
    return;
  }

  const adminClient = createAdminClient();
  let query = adminClient
    .from("orders")
    .select("*, items:order_items(*)", { count: "exact" })
    .order("created_at", { ascending: false })
    .range(offset, offset + limit - 1);

  if (status) query = query.eq("status", status);

  const { data: orders, count } = await query;
  res.json({ orders: orders ?? [], total: count ?? 0 });
});

router.get("/:id", requireAdmin, async (req, res) => {
  const { id } = req.params;

  if (!isSupabaseConfigured()) {
    const order = getLocalOrders().find((o) => o.id === id);
    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json({ order });
    return;
  }

  const adminClient = createAdminClient();
  const { data: order } = await adminClient
    .from("orders")
    .select("*, items:order_items(*)")
    .eq("id", id)
    .single();

  if (!order) {
    res.status(404).json({ error: "Order not found" });
    return;
  }
  res.json({ order });
});

router.patch("/", requireAdmin, async (req, res) => {
  const { id, status, payment_status } = req.body;
  if (!id) {
    res.status(400).json({ error: "Order ID required" });
    return;
  }

  if (!isSupabaseConfigured()) {
    const orders = getLocalOrders();
    const idx = orders.findIndex((o) => o.id === id);
    if (idx === -1) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    if (status) orders[idx].status = status;
    if (payment_status) orders[idx].payment_status = payment_status;
    orders[idx].updated_at = new Date().toISOString();
    saveLocalOrders(orders);
    res.json({ order: orders[idx] });
    return;
  }

  const adminClient = createAdminClient();
  const updateData: Record<string, string> = {};
  if (status) updateData.status = status;
  if (payment_status) updateData.payment_status = payment_status;

  const { data, error } = await adminClient
    .from("orders")
    .update(updateData)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    res.status(500).json({ error: error.message });
    return;
  }
  res.json({ order: data });
});

export default router;
