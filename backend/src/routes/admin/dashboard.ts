import { Router } from "express";
import { isSupabaseConfigured } from "../../config/env";
import { createAdminClient } from "../../lib/supabase";
import { requireAdmin } from "../../middleware/auth";
import {
  getLocalCategories,
  getLocalEnquiries,
  getLocalOrders,
  getMergedCatalogProducts,
} from "../../services/localStore";

const router = Router();

router.get("/", requireAdmin, async (_req, res) => {
  if (!isSupabaseConfigured()) {
    const orders = getLocalOrders();
    const enquiries = getLocalEnquiries();
    const products = getMergedCatalogProducts();
    const categories = getLocalCategories();

    res.json({
      stats: {
        totalProducts: products.length,
        totalCategories: categories.length,
        totalOrders: orders.length,
        totalCustomers: 0,
        totalEnquiries: enquiries.length,
        totalRevenue: orders
          .filter((o) => o.payment_status === "paid")
          .reduce((sum, o) => sum + o.total, 0),
      },
      recentOrders: orders.slice(0, 5),
      recentEnquiries: enquiries.slice(0, 5),
    });
    return;
  }

  try {
    const admin = createAdminClient();
    const [
      { count: totalProducts },
      { count: totalCategories },
      { count: totalOrders },
      { count: totalCustomers },
      { count: totalEnquiries },
      { data: recentOrders },
      { data: recentEnquiries },
      { data: salesData },
    ] = await Promise.all([
      admin.from("products").select("*", { count: "exact", head: true }),
      admin.from("categories").select("*", { count: "exact", head: true }),
      admin.from("orders").select("*", { count: "exact", head: true }),
      admin.from("profiles").select("*", { count: "exact", head: true }),
      admin.from("enquiries").select("*", { count: "exact", head: true }),
      admin
        .from("orders")
        .select("*, items:order_items(product_name, quantity)")
        .order("created_at", { ascending: false })
        .limit(5),
      admin
        .from("enquiries")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(5),
      admin
        .from("orders")
        .select("total, created_at")
        .eq("payment_status", "paid")
        .order("created_at", { ascending: false })
        .limit(30),
    ]);

    const totalRevenue = (salesData ?? []).reduce(
      (sum: number, o: { total: number }) => sum + o.total,
      0
    );

    res.json({
      stats: {
        totalProducts: totalProducts ?? 0,
        totalCategories: totalCategories ?? 0,
        totalOrders: totalOrders ?? 0,
        totalCustomers: totalCustomers ?? 0,
        totalEnquiries: totalEnquiries ?? 0,
        totalRevenue,
      },
      recentOrders: recentOrders ?? [],
      recentEnquiries: recentEnquiries ?? [],
    });
  } catch {
    res.json({
      stats: {
        totalProducts: getMergedCatalogProducts().length,
        totalCategories: getLocalCategories().length,
        totalOrders: 0,
        totalCustomers: 0,
        totalEnquiries: 0,
        totalRevenue: 0,
      },
      recentOrders: [],
      recentEnquiries: [],
    });
  }
});

export default router;
