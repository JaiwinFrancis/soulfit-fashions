import { createAdminClient } from "@/lib/supabase/server";
import { formatDate, formatPrice } from "@/lib/utils";
import AdminOrderActions from "@/components/admin/AdminOrderActions";

export const metadata = { title: "Orders – Admin" };

export default async function AdminOrdersPage() {
  const admin = await createAdminClient();
  const { data: orders } = await admin
    .from("orders")
    .select("*, items:order_items(*)")
    .order("created_at", { ascending: false });

  const statusColors: Record<string, string> = {
    pending: "bg-orange-100 text-orange-700",
    confirmed: "bg-blue-100 text-blue-700",
    processing: "bg-purple-100 text-purple-700",
    shipped: "bg-cyan-100 text-cyan-700",
    delivered: "bg-green-100 text-green-700",
    cancelled: "bg-red-100 text-red-700",
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Orders</h1>
        <p className="text-[#777777] text-sm mt-1">{orders?.length ?? 0} total orders</p>
      </div>

      <div className="bg-white shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F8F5EF] border-b border-[#EDE5D8]">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Order #</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Customer</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Total</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Payment</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Status</th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Date</th>
                <th className="text-right px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE5D8]">
              {(!orders || orders.length === 0) ? (
                <tr><td colSpan={7} className="text-center py-12 text-[#777777]">No orders yet</td></tr>
              ) : orders.map((order) => (
                <tr key={order.id} className="hover:bg-[#F8F5EF] transition-colors">
                  <td className="px-4 py-3 font-medium text-[#D6B46A]">#{order.order_number}</td>
                  <td className="px-4 py-3">
                    <p className="font-medium text-[#111111]">{order.customer_name}</p>
                    <p className="text-xs text-[#777777]">{order.customer_phone}</p>
                  </td>
                  <td className="px-4 py-3 font-semibold">{formatPrice(order.total)}</td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${
                      order.payment_status === "paid" ? "bg-green-100 text-green-700" :
                      order.payment_status === "failed" ? "bg-red-100 text-red-700" :
                      "bg-orange-100 text-orange-700"
                    }`}>
                      {order.payment_status}
                    </span>
                    <p className="text-xs text-[#777777] mt-0.5 capitalize">{order.payment_method.replace("_", " ")}</p>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}>
                      {order.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs text-[#777777]">{formatDate(order.created_at)}</td>
                  <td className="px-4 py-3">
                    <AdminOrderActions orderId={order.id} currentStatus={order.status} showLink={true} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
