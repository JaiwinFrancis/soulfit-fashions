import { Suspense } from "react";
import { CheckCircle } from "lucide-react";
import Link from "next/link";
import { formatPrice, formatDate } from "@/lib/utils";
import { serverApiFetch } from "@/lib/server-api";
import type { Order } from "@/types";

async function OrderDetails({ orderNumber }: { orderNumber: string }) {
  const res = await serverApiFetch<{ order?: Order }>(
    `/api/orders/number/${encodeURIComponent(orderNumber)}`
  );
  const order = res.data?.order;

  if (!order) return null;

  return (
    <div className="bg-white shadow-card p-6 mt-8 max-w-lg mx-auto text-left">
      <h3 className="font-heading text-xl text-[#111111] mb-4">Order Details</h3>
      <div className="space-y-2 text-sm text-[#777777] mb-4">
        <div className="flex justify-between">
          <span>Order Number</span>
          <span className="font-semibold text-[#D6B46A]">#{order.order_number}</span>
        </div>
        <div className="flex justify-between">
          <span>Date</span>
          <span className="text-[#111111]">{formatDate(order.created_at)}</span>
        </div>
        <div className="flex justify-between">
          <span>Payment</span>
          <span className="text-[#111111] capitalize">{order.payment_method.replace("_", " ")}</span>
        </div>
        <div className="flex justify-between">
          <span>Status</span>
          <span className="text-green-600 font-medium capitalize">{order.status}</span>
        </div>
      </div>
      <div className="divider-gold opacity-30 my-4" />
      <div className="flex justify-between font-heading text-lg">
        <span>Total Paid</span>
        <span className="text-[#D6B46A]">{formatPrice(order.total)}</span>
      </div>
      <div className="mt-4 p-3 bg-[#F8F5EF] text-sm text-[#777777]">
        <strong className="text-[#111111]">Delivery to:</strong>
        <br />
        {order.address_line1}, {order.address_line2 ? `${order.address_line2}, ` : ""}
        {order.address_city}, {order.address_state} - {order.address_pincode}
      </div>
    </div>
  );
}

export default async function OrderSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ order?: string }>;
}) {
  const { order } = await searchParams;

  return (
    <div className="min-h-screen bg-[#F8F5EF] flex items-center justify-center py-20 px-4">
      <div className="text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-green-600" />
        </div>
        <h1 className="font-heading text-4xl sm:text-5xl text-[#111111] mb-3">
          Order Placed!
        </h1>
        <p className="text-[#777777] text-lg mb-2">
          Thank you for shopping with Soulfit Fashions
        </p>
        {order && (
          <p className="text-[#D6B46A] font-heading text-xl mb-4">
            Order #{order}
          </p>
        )}
        <p className="text-sm text-[#777777] max-w-sm mx-auto">
          We&apos;ve received your order and will process it soon. You&apos;ll be
          notified when it&apos;s shipped.
        </p>

        {order && (
          <Suspense fallback={null}>
            <OrderDetails orderNumber={order} />
          </Suspense>
        )}

        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
          <Link href="/shop" className="btn-gold px-8 py-3 rounded-sm inline-flex items-center gap-2">
            Continue Shopping
          </Link>
          <Link href="/account/orders" className="border border-[#111111] px-8 py-3 rounded-sm text-sm font-medium hover:bg-[#111111] hover:text-white transition-colors">
            View My Orders
          </Link>
        </div>
      </div>
    </div>
  );
}
