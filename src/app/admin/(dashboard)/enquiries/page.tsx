import { createAdminClient } from "@/lib/supabase/server";
import { formatDate } from "@/lib/utils";
import AdminEnquiryActions from "@/components/admin/AdminEnquiryActions";

export const metadata = { title: "Enquiries – Admin" };

export default async function AdminEnquiriesPage() {
  const admin = await createAdminClient();
  const { data: enquiries } = await admin
    .from("enquiries")
    .select("*")
    .order("created_at", { ascending: false });

  const whatsapp = process.env.NEXT_PUBLIC_BUSINESS_WHATSAPP || "919345977432";

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Custom Stitching Enquiries</h1>
        <p className="text-[#777777] text-sm mt-1">{enquiries?.length ?? 0} total enquiries</p>
      </div>

      <div className="space-y-4">
        {(!enquiries || enquiries.length === 0) ? (
          <div className="bg-white shadow-card p-12 text-center">
            <p className="text-[#777777]">No enquiries yet</p>
          </div>
        ) : enquiries.map((enquiry) => (
          <div key={enquiry.id} className="bg-white shadow-card p-5">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <span className={`text-[10px] font-medium px-2 py-0.5 rounded-full capitalize ${
                    enquiry.status === "completed" ? "bg-green-100 text-green-700" :
                    enquiry.status === "contacted" ? "bg-blue-100 text-blue-700" :
                    "bg-orange-100 text-orange-700"
                  }`}>
                    {enquiry.status}
                  </span>
                  <span className="text-xs text-[#777777]">{formatDate(enquiry.created_at)}</span>
                </div>
                <p className="font-medium text-[#111111]">📱 {enquiry.phone}</p>
                {enquiry.email && <p className="text-sm text-[#777777] mt-0.5">✉️ {enquiry.email}</p>}
                {enquiry.requirements && (
                  <div className="mt-3 p-3 bg-[#F8F5EF] text-sm text-[#777777] leading-relaxed">
                    {enquiry.requirements}
                  </div>
                )}
              </div>
              <AdminEnquiryActions enquiryId={enquiry.id} phone={enquiry.phone} currentStatus={enquiry.status} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
