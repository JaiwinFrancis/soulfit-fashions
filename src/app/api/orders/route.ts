import { NextRequest, NextResponse } from "next/server";
import { createAdminClient } from "@/lib/supabase/server";
import { createClient } from "@/lib/supabase/server";
import { checkoutSchema } from "@/lib/validations";
import { z } from "zod";

const orderRequestSchema = checkoutSchema.extend({
  items: z.array(z.object({
    productId: z.string().uuid(),
    variantId: z.string().uuid().nullable(),
    quantity: z.number().int().positive(),
    unitPrice: z.number().positive(),
    name: z.string(),
    size: z.string().nullable().optional(),
    colour: z.string().nullable().optional(),
    imageUrl: z.string().optional(),
  })),
  subtotal: z.number().positive(),
  deliveryCharge: z.number().min(0),
  total: z.number().positive(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = orderRequestSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid request data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Get current user (optional)
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();

    // Server-side: re-validate prices and stock from DB
    const adminClient = await createAdminClient();

    // Validate each item price and stock
    for (const item of data.items) {
      const { data: product } = await adminClient
        .from("products")
        .select("price, sale_price, total_stock, is_published")
        .eq("id", item.productId)
        .single();

      if (!product || !product.is_published) {
        return NextResponse.json(
          { error: `Product ${item.name} is no longer available` },
          { status: 400 }
        );
      }

      // Validate price
      const expectedPrice = product.sale_price ?? product.price;
      if (Math.abs(item.unitPrice - expectedPrice) > 1) {
        return NextResponse.json(
          { error: `Price mismatch for ${item.name}. Please refresh and try again.` },
          { status: 400 }
        );
      }

      // Validate stock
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
        return NextResponse.json(
          { error: `Insufficient stock for ${item.name}` },
          { status: 400 }
        );
      }
    }

    // Generate order number
    const { data: orderNum } = await adminClient.rpc("generate_order_number");

    // Create order
    const { data: order, error: orderError } = await adminClient
      .from("orders")
      .insert({
        order_number: orderNum,
        user_id: user?.id ?? null,
        status: "pending",
        payment_method: data.payment_method,
        payment_status: data.payment_method === "cod" ? "pending" : "pending",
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
      return NextResponse.json({ error: "Failed to create order" }, { status: 500 });
    }

    // Insert order items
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

    // Update stock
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

    return NextResponse.json({ orderNumber: order.order_number, orderId: order.id });
  } catch (error) {
    console.error("Order API error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { data: orders } = await supabase
    .from("orders")
    .select("*, items:order_items(*)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return NextResponse.json({ orders: orders ?? [] });
}
