import { createAdminClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import { User, Phone, Mail, ShoppingBag } from "lucide-react";

export const metadata = { title: "Customers – Admin" };

export default async function AdminCustomersPage() {
  const admin = await createAdminClient();

  // Fetch profiles with their orders
  const { data: profiles } = await admin
    .from("profiles")
    .select("*, orders:orders(id, total, status, created_at)")
    .order("created_at", { ascending: false });

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Registered Customers</h1>
        <p className="text-[#777777] text-sm mt-1">
          {profiles?.length ?? 0} registered user{profiles?.length !== 1 ? "s" : ""}
        </p>
      </div>

      <div className="bg-white shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-[#F8F5EF] border-b border-[#EDE5D8]">
              <tr>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                  Customer
                </th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                  Phone
                </th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                  Joined Date
                </th>
                <th className="text-left px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                  Total Orders
                </th>
                <th className="text-right px-4 py-3 font-medium text-[#777777] uppercase tracking-wider text-xs">
                  Status
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE5D8]">
              {(!profiles || profiles.length === 0) ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-[#777777]">
                    No registered customers yet
                  </td>
                </tr>
              ) : (
                profiles.map((profile: any) => {
                  const ordersCount = profile.orders?.length || 0;
                  return (
                    <tr key={profile.id} className="hover:bg-[#F8F5EF] transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-9 h-9 rounded-full bg-[#EDE5D8] flex items-center justify-center font-heading text-xs font-semibold text-[#111111]">
                            {profile.full_name
                              ? profile.full_name.slice(0, 2).toUpperCase()
                              : "CU"}
                          </div>
                          <div>
                            <p className="font-medium text-[#111111]">
                              {profile.full_name || "Guest Customer"}
                            </p>
                            <p className="text-xs text-[#777777] font-mono">{profile.id.slice(0, 8)}...</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-[#777777]">
                        {profile.phone || "—"}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#777777]">
                        {formatDate(profile.created_at)}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#111111]">
                        {ordersCount} order{ordersCount !== 1 ? "s" : ""}
                      </td>
                      <td className="px-4 py-3 text-right">
                        <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-green-100 text-green-700">
                          Active
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
