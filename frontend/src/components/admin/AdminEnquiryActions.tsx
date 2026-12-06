"use client";

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { MessageCircle } from "lucide-react";
import { getWhatsAppUrl, formatPhoneForWhatsApp } from "@/lib/utils";
import { apiUrl } from "@/lib/api";

const statusOptions = ["pending", "contacted", "completed"];

export default function AdminEnquiryActions({
  enquiryId,
  phone,
  currentStatus,
}: {
  enquiryId: string;
  phone: string;
  currentStatus: string;
}) {
  const router = useRouter();

  const handleStatusChange = async (newStatus: string) => {
    const res = await fetch(apiUrl("/api/admin/enquiries"), {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify({ id: enquiryId, status: newStatus }),
    });
    if (res.ok) { toast.success("Status updated"); router.refresh(); }
    else toast.error("Failed to update status");
  };

  const handleWhatsApp = () => {
    const url = getWhatsAppUrl(formatPhoneForWhatsApp(phone), `Hi! This is Soulfit Fashions. We received your custom stitching enquiry and would love to help you! 😊`);
    window.open(url, "_blank");
  };

  return (
    <div className="flex flex-col gap-2 flex-shrink-0">
      <button onClick={handleWhatsApp} className="flex items-center gap-2 text-sm text-[#25D366] border border-[#25D366]/30 px-3 py-1.5 hover:bg-[#25D366] hover:text-white transition-colors">
        <MessageCircle size={14} /> WhatsApp
      </button>
      <select
        value={currentStatus}
        onChange={(e) => handleStatusChange(e.target.value)}
        className="text-xs border border-[#EDE5D8] px-2 py-1.5 bg-white outline-none focus:border-[#D6B46A] capitalize"
      >
        {statusOptions.map((s) => <option key={s} value={s} className="capitalize">{s}</option>)}
      </select>
    </div>
  );
}
