"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { apiUrl } from "@/lib/api";

const statusOptions = ["pending","confirmed","processing","shipped","delivered","cancelled"];

export default function AdminOrderActions({
  orderId,
  currentStatus,
  showLink = false,
}: {
  orderId: string;
  currentStatus: string;
  showLink?: boolean;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleStatusChange = async (newStatus: string) => {
    setLoading(true);
    const res = await fetch(apiUrl("/api/admin/orders"), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id: orderId, status: newStatus }),
    });
    setLoading(false);
    if (res.ok) {
      toast.success("Order status updated");
      router.refresh();
    } else {
      toast.error("Failed to update status");
    }
  };

  return (
    <div className="flex items-center justify-end gap-2">
      {showLink && (
        <a
          href={`/admin/orders/${orderId}`}
          className="text-xs text-[#D6B46A] hover:underline whitespace-nowrap"
        >
          View Details
        </a>
      )}
      <select
        value={currentStatus}
        onChange={(e) => handleStatusChange(e.target.value)}
        disabled={loading}
        className="text-xs border border-[#EDE5D8] px-2 py-1.5 bg-white outline-none focus:border-[#D6B46A] capitalize"
      >
        {statusOptions.map((s) => (
          <option key={s} value={s} className="capitalize">{s}</option>
        ))}
      </select>
    </div>
  );
}
