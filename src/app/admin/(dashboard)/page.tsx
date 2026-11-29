import { createAdminClient } from "@/lib/supabase/server";
import { Package, ShoppingBag, Users, Scissors, Tag, TrendingUp } from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import Link from "next/link";

export const metadata = { title: "Admin Dashboard – Soulfit Fashions" };

async function getDashboardData() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url || url.includes("your-project")) {
    return {
      stats: {
        totalProducts: 10,
        totalCategories: 10,
        totalOrders: 0,
        totalCustomers: 0,
        totalEnquiries: 0,
        totalRevenue: 0,
      },
      recentOrders: [],
      recentEnquiries: [],
    };
  }

  try {
    const admin = await createAdminClient();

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
      admin.from("orders").select("*, items:order_items(product_name, quantity)").order("created_at", { ascending: false }).limit(5),
      admin.from("enquiries").select("*").order("created_at", { ascending: false }).limit(5),
      admin.from("orders").select("total, created_at").eq("payment_status", "paid").order("created_at", { ascending: false }).limit(30),
    ]);

    const totalRevenue = (salesData ?? []).reduce((sum: number, o: { total: number }) => sum + o.total, 0);

    return {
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
    };
  } catch {
    return {
      stats: {
        totalProducts: 10,
        totalCategories: 10,
        totalOrders: 0,
        totalCustomers: 0,
        totalEnquiries: 0,
        totalRevenue: 0,
      },
      recentOrders: [],
      recentEnquiries: [],
    };
  }
}

export default async function AdminDashboard() {
  const { stats, recentOrders, recentEnquiries } = await getDashboardData();

  const statCards = [
    { label: "Total Products", value: stats.totalProducts, icon: Package, href: "/admin/products", color: "text-blue-600 bg-blue-50" },
    { label: "Total Orders", value: stats.totalOrders, icon: ShoppingBag, href: "/admin/orders", color: "text-green-600 bg-green-50" },
    { label: "Total Customers", value: stats.totalCustomers, icon: Users, href: "/admin/customers", color: "text-purple-600 bg-purple-50" },
    { label: "Enquiries", value: stats.totalEnquiries, icon: Scissors, href: "/admin/enquiries", color: "text-orange-600 bg-orange-50" },
    { label: "Categories", value: stats.totalCategories, icon: Tag, href: "/admin/categories", color: "text-pink-600 bg-pink-50" },
    { label: "Revenue (Paid)", value: formatPrice(stats.totalRevenue), icon: TrendingUp, href: "/admin/orders", color: "text-[#D6B46A] bg-[#F8F5EF]" },
  ];

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl text-[#111111]">Dashboard</h1>
        <p className="text-[#777777] text-sm mt-1">Welcome back, Admin</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 mb-10">
        {statCards.map((card) => (
          <Link
            key={card.label}
            href={card.href}
            className="bg-white p-5 shadow-card hover:shadow-card-hover transition-shadow"
          >
            <div className={`w-10 h-10 rounded-sm flex items-center justify-center mb-3 ${card.color}`}>
              <card.icon size={20} />
            </div>
            <p className="font-heading text-2xl text-[#111111]">{card.value}</p>
            <p className="text-xs text-[#777777] mt-1">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Orders */}
        <div className="bg-white shadow-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading text-xl text-[#111111]">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs text-[#D6B46A] hover:underline">
              View All
            </Link>
          </div>
          {recentOrders.length === 0 ? (
            <p className="text-sm text-[#777777] text-center py-6">No orders yet</p>
          ) : (
            <div className="space-y-3">
              {recentOrders.map((order: { id: string; order_number: string; customer_name: string; total: number; status: string; created_at: string }) => (
                <div key={order.id} className="flex items-center justify-between py-3 border-b border-[#EDE5D8] last:border-0">
                  <div>
                    <p className="text-sm font-medium text-[#111111]">#{order.order_number}</p>
                    <p className="text-xs text-[#777777]">{order.customer_name}</p>
                    <p className="text-xs text-[#777777]">{formatDate(order.created_at)}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-[#111111]">{formatPrice(order.total)}</p>
                    <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${
                      order.status === "delivered" ? "bg-green-100 text-green-700" :
                      order.status === "cancelled" ? "bg-red-100 text-red-700" :
                      order.status === "shipped" ? "bg-blue-100 text-blue-700" :
                      "bg-orange-100 text-orange-700"
                    }`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Recent Enquiries */}
        <div className="bg-white shadow-card p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-heading text-xl text-[#111111]">Recent Enquiries</h2>
            <Link href="/admin/enquiries" className="text-xs text-[#D6B46A] hover:underline">
              View All
            </Link>
          </div>
          {recentEnquiries.length === 0 ? (
            <p className="text-sm text-[#777777] text-center py-6">No enquiries yet</p>
          ) : (
            <div className="space-y-3">
              {recentEnquiries.map((enquiry: { id: string; phone: string; email?: string; requirements?: string; status: string; created_at: string }) => (
                <div key={enquiry.id} className="flex items-center justify-between py-3 border-b border-[#EDE5D8] last:border-0">
                  <div>
                    <p className="text-sm font-medium text-[#111111]">{enquiry.phone}</p>
                    {enquiry.email && <p className="text-xs text-[#777777]">{enquiry.email}</p>}
                    {enquiry.requirements && (
                      <p className="text-xs text-[#777777] mt-0.5 line-clamp-1">{enquiry.requirements}</p>
                    )}
                    <p className="text-xs text-[#777777]">{formatDate(enquiry.created_at)}</p>
                  </div>
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize flex-shrink-0 ${
                    enquiry.status === "completed" ? "bg-green-100 text-green-700" :
                    enquiry.status === "contacted" ? "bg-blue-100 text-blue-700" :
                    "bg-orange-100 text-orange-700"
                  }`}>
                    {enquiry.status}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
