import { Router } from "express";
import crypto from "crypto";
import { z } from "zod";
import { isSupabaseConfigured } from "../config/env";
import { createAdminClient, createUserClient } from "../lib/supabase";
import { checkoutSchema } from "../lib/validations";
import { requireUser, resolveUserFromRequest } from "../middleware/auth";
import {
  getLocalOrders,
  getMergedCatalogProducts,
  saveLocalOrders,
} from "../services/localStore";
import type { Order } from "../types";

const router = Router();

const orderRequestSchema = checkoutSchema.extend({
  items: z.array(
    z.object({
      productId: z.string(),
      variantId: z.string().nullable(),
      quantity: z.number().int().positive(),
      unitPrice: z.number().positive(),
      name: z.string(),
      size: z.string().nullable().optional(),
      colour: z.string().nullable().optional(),
      imageUrl: z.string().optional(),
    })
  ),
  subtotal: z.number().positive(),
  deliveryCharge: z.number().min(0),
  total: z.number().positive(),
});

router.post("/", async (req, res) => {
  try {
    const parsed = orderRequestSchema.safeParse(req.body);
    if (!parsed.success) {
      res.status(400).json({
        error: "Invalid request data",
        details: parsed.error.flatten(),
      });
      return;
    }

    const data = parsed.data;

    if (!isSupabaseConfigured()) {
      const catalog = getMergedCatalogProducts();
      for (const item of data.items) {
        const product = catalog.find((p) => p.id === item.productId);
        if (!product || !product.is_published) {
          res.status(400).json({
            error: `Product ${item.name} is no longer available`,
          });
          return;
        }
        const expectedPrice = product.sale_price ?? product.price;
        if (Math.abs(item.unitPrice - expectedPrice) > 1) {
          res.status(400).json({
            error: `Price mismatch for ${item.name}. Please refresh and try again.`,
          });
          return;
        }
      }

      const now = new Date().toISOString();
      const orderId = crypto.randomUUID();
      const orderNumber = `SF-${Date.now().toString().slice(-6)}`;
      const newOrder: Order = {
        id: orderId,
        order_number: orderNumber,
        user_id: null,
        status: "pending",
        payment_method: data.payment_method,
        payment_status: "pending",
        subtotal: data.subtotal,
        discount_amount: 0,
        delivery_charge: data.deliveryCharge,
        total: data.total,
        coupon_code: data.coupon_code ?? null,
        address_full_name: data.customer_name,
        address_phone: data.customer_phone,
        address_line1: data.address_line1,
        address_line2: data.address_line2 ?? null,
        address_city: data.city,
        address_state: data.state,
        address_pincode: data.pincode,
        customer_name: data.customer_name,
        customer_email: data.customer_email || null,
        customer_phone: data.customer_phone,
        notes: data.notes ?? null,
        created_at: now,
        updated_at: now,
        items: data.items.map((item) => ({
          id: crypto.randomUUID(),
          order_id: orderId,
          product_id: item.productId,
          variant_id: item.variantId ?? null,
          product_name: item.name,
          size: item.size ?? null,
          colour: item.colour ?? null,
          quantity: item.quantity,
          unit_price: item.unitPrice,
          total_price: item.unitPrice * item.quantity,
          image_url: item.imageUrl ?? null,
          created_at: now,
        })),
      };

      const orders = getLocalOrders();
      orders.unshift(newOrder);
      saveLocalOrders(orders);

      res.json({ orderNumber: newOrder.order_number, orderId: newOrder.id });
      return;
    }

    const resolved = await resolveUserFromRequest(req);
    const adminClient = createAdminClient();

    for (const item of data.items) {
      const { data: product } = await adminClient
        .from("products")
        .select("price, sale_price, total_stock, is_published")
        .eq("id", item.productId)
        .single();

      if (!product || !product.is_published) {
        res.status(400).json({
          error: `Product ${item.name} is no longer available`,
        });
        return;
      }

      const expectedPrice = product.sale_price ?? product.price;
      if (Math.abs(item.unitPrice - expectedPrice) > 1) {
        res.status(400).json({
          error: `Price mismatch for ${item.name}. Please refresh and try again.`,
        });
        return;
      }

      let availableStock = product.total_stock;
      if (item.variantId) {
        const { data: variant } = await adminClient
          .from("product_variants")
          .select("stock")
          .eq("id", item.variantId)
          .eq("product_id", item.productId)
          .single();
        if (variant) availableStock = variant.stock;
      }

      if (availableStock < item.quantity) {
        res.status(400).json({
          error: `Insufficient stock for ${item.name}`,
        });
        return;
      }
    }

    const { data: orderNum } = await adminClient.rpc("generate_order_number");

    const { data: order, error: orderError } = await adminClient
      .from("orders")
      .insert({
        order_number: orderNum,
        user_id: resolved?.user.id ?? null,
        status: "pending",
        payment_method: data.payment_method,
        payment_status: "pending",
        subtotal: data.subtotal,
        discount_amount: 0,
        delivery_charge: data.deliveryCharge,
        total: data.total,
        address_full_name: data.customer_name,
        address_phone: data.customer_phone,
        address_line1: data.address_line1,
        address_line2: data.address_line2 ?? null,
        address_city: data.city,
        address_state: data.state,
        address_pincode: data.pincode,
        customer_name: data.customer_name,
        customer_email: data.customer_email || null,
        customer_phone: data.customer_phone,
        notes: data.notes ?? null,
      })
      .select()
      .single();

    if (orderError || !order) {
      console.error("Order creation error:", orderError);
      res.status(500).json({ error: "Failed to create order" });
      return;
    }

    const orderItems = data.items.map((item) => ({
      order_id: order.id,
      product_id: item.productId,
      variant_id: item.variantId ?? null,
      product_name: item.name,
      size: item.size ?? null,
      colour: item.colour ?? null,
      quantity: item.quantity,
      unit_price: item.unitPrice,
      total_price: item.unitPrice * item.quantity,
      image_url: item.imageUrl ?? null,
    }));

    await adminClient.from("order_items").insert(orderItems);

    for (const item of data.items) {
      if (item.variantId) {
        const { data: variant } = await adminClient
          .from("product_variants")
          .select("stock")
          .eq("id", item.variantId)
          .single();
        if (variant) {
          await adminClient
            .from("product_variants")
            .update({ stock: variant.stock - item.quantity })
            .eq("id", item.variantId);
        }
      } else {
        const { data: product } = await adminClient
          .from("products")
          .select("total_stock")
          .eq("id", item.productId)
          .single();
        if (product) {
          await adminClient
            .from("products")
            .update({ total_stock: product.total_stock - item.quantity })
            .eq("id", item.productId);
        }
      }
    }

    res.json({ orderNumber: order.order_number, orderId: order.id });
  } catch (error) {
    console.error("Order API error:", error);
    res.status(500).json({ error: "Internal server error" });
  }
});

router.get("/", requireUser, async (req, res) => {
  const resolved = await resolveUserFromRequest(req);
  if (!resolved) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  const supabase = createUserClient(resolved.token);
  const { data: orders } = await supabase
    .from("orders")
    .select("*, items:order_items(*)")
    .eq("user_id", resolved.user.id)
    .order("created_at", { ascending: false });

  res.json({ orders: orders ?? [] });
});

router.get("/number/:orderNumber", async (req, res) => {
  const { orderNumber } = req.params;

  if (!isSupabaseConfigured()) {
    const order = getLocalOrders().find((o) => o.order_number === orderNumber);
    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json({ order });
    return;
  }

  try {
    const adminClient = createAdminClient();
    const { data: order } = await adminClient
      .from("orders")
      .select("*, items:order_items(*)")
      .eq("order_number", orderNumber)
      .single();

    if (!order) {
      res.status(404).json({ error: "Order not found" });
      return;
    }
    res.json({ order });
  } catch {
    res.status(404).json({ error: "Order not found" });
  }
});

export default router;
