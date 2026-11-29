import { createAdminClient } from "@/lib/supabase/server";
import { formatPrice, formatDate } from "@/lib/utils";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, User, MapPin, CreditCard, Clock, Phone, Mail } from "lucide-react";
import AdminOrderActions from "@/components/admin/AdminOrderActions";

export const metadata = { title: "Order Details – Admin" };

export default async function AdminOrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const admin = await createAdminClient();

  const { data: order } = await admin
    .from("orders")
    .select("*, items:order_items(*)")
    .eq("id", id)
    .single();

  if (!order) notFound();

  const statusColors: Record<string, string> = {
    pending: "bg-orange-100 text-orange-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-purple-100 text-purple-700",
    shipped: "bg-cyan-100 text-cyan-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div className="space-y-6 max-w-5xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link
            href="/admin/orders"
            className="inline-flex items-center gap-2 text-sm text-[#777777] hover:text-[#111111] mb-2"
          >
            <ArrowLeft size={16} /> Back to Orders
          </Link>
          <div className="flex items-center gap-3">
            <h1 className="font-heading text-3xl text-[#111111]">
              Order #{order.order_number}
            </h1>
            <span
              className={`text-xs font-medium px-2.5 py-0.5 rounded-full capitalize ${
                statusColors[order.status] || "bg-gray-100"
              }`}
            >
              {order.status}
            </span>
          </div>
          <p className="text-xs text-[#777777] mt-1">Placed on {formatDate(order.created_at)}</p>
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#777777] uppercase font-medium">Update Status:</span>
          <AdminOrderActions orderId={order.id} currentStatus={order.status} />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 shadow-card">
            <h2 className="font-heading text-xl text-[#111111] mb-4">Ordered Items</h2>
            <div className="divide-y divide-[#EDE5D8]">
              {order.items?.map((item: any) => (
                <div key={item.id} className="py-4 flex gap-4">
                  <div className="w-16 h-20 bg-[#F8F5EF] relative overflow-hidden flex-shrink-0">
                    {item.image_url ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={item.image_url} alt={item.product_name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full bg-[#EDE5D8]" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm text-[#111111]">{item.product_name}</p>
                    <p className="text-xs text-[#777777] mt-0.5">
                      {[item.size && `Size: ${item.size}`, item.colour && `Colour: ${item.colour}`]
                        .filter(Boolean)
                        .join(" | ")}
                    </p>
                    <p className="text-xs text-[#777777] mt-1">
                      Qty: {item.quantity} × {formatPrice(item.unit_price)}
                    </p>
                  </div>
                  <div className="text-right font-medium text-sm text-[#111111]">
                    {formatPrice(item.total_price)}
                  </div>
                </div>
              ))}
            </div>

            {/* Calculations */}
            <div className="border-t border-[#EDE5D8] pt-4 space-y-2 text-sm mt-4">
              <div className="flex justify-between text-[#777777]">
                <span>Subtotal</span>
                <span>{formatPrice(order.subtotal)}</span>
              </div>
              <div className="flex justify-between text-[#777777]">
                <span>Delivery Charge</span>
                <span>{order.delivery_charge === 0 ? "FREE" : formatPrice(order.delivery_charge)}</span>
              </div>
              {order.discount_amount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-{formatPrice(order.discount_amount)}</span>
                </div>
              )}
              <div className="flex justify-between font-heading text-lg text-[#111111] pt-2 border-t border-[#EDE5D8]">
                <span>Total Amount</span>
                <span className="text-[#D6B46A]">{formatPrice(order.total)}</span>
              </div>
            </div>
          </div>

          {order.notes && (
            <div className="bg-white p-6 shadow-card">
              <h2 className="font-heading text-lg text-[#111111] mb-2">Customer Order Notes</h2>
              <p className="text-sm text-[#777777] leading-relaxed bg-[#F8F5EF] p-4">
                {order.notes}
              </p>
            </div>
          )}
        </div>

        {/* Right Column: Customer & Delivery Details */}
        <div className="space-y-6">
          {/* Customer */}
          <div className="bg-white p-6 shadow-card space-y-3">
            <div className="flex items-center gap-2 font-heading text-lg text-[#111111]">
              <User size={18} className="text-[#D6B46A]" /> Customer Details
            </div>
            <div>
              <p className="font-medium text-sm text-[#111111]">{order.customer_name}</p>
              <div className="flex items-center gap-2 text-xs text-[#777777] mt-1">
                <Phone size={12} /> {order.customer_phone}
              </div>
              {order.customer_email && (
                <div className="flex items-center gap-2 text-xs text-[#777777] mt-1">
                  <Mail size={12} /> {order.customer_email}
                </div>
              )}
            </div>
          </div>

          {/* Delivery Address */}
          <div className="bg-white p-6 shadow-card space-y-3">
            <div className="flex items-center gap-2 font-heading text-lg text-[#111111]">
              <MapPin size={18} className="text-[#D6B46A]" /> Shipping Address
            </div>
            <p className="text-sm text-[#777777] leading-relaxed">
              <strong className="text-[#111111]">{order.address_full_name}</strong>
              <br />
              {order.address_line1}
              {order.address_line2 ? `, ${order.address_line2}` : ""}
              <br />
              {order.address_city}, {order.address_state} - {order.address_pincode}
              <br />
              Phone: {order.address_phone}
            </p>
          </div>

          {/* Payment */}
          <div className="bg-white p-6 shadow-card space-y-3">
            <div className="flex items-center gap-2 font-heading text-lg text-[#111111]">
              <CreditCard size={18} className="text-[#D6B46A]" /> Payment Information
            </div>
            <div className="text-sm space-y-1.5">
              <div className="flex justify-between">
                <span className="text-[#777777]">Method:</span>
                <span className="font-medium uppercase">{order.payment_method.replace("_", " ")}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#777777]">Payment Status:</span>
                <span className={`text-xs font-semibold uppercase ${order.payment_status === "paid" ? "text-green-600" : "text-orange-600"}`}>
                  {order.payment_status}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
