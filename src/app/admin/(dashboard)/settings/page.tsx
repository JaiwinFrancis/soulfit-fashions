import SettingsForm from "@/components/admin/SettingsForm";
import { getSiteSettings } from "@/lib/settings";

export const metadata = { title: "Website Settings – Admin" };
export const dynamic = "force-dynamic";

export default async function AdminSettingsPage() {
  const settings = await getSiteSettings();

  const initialSettings = {
    general: settings.general,
    shipping: settings.shipping,
    payment: settings.payment,
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-heading text-3xl text-[#111111]">Website Settings</h1>
        <p className="text-[#777777] text-sm mt-1">
          Manage brand details, WhatsApp business contact, shipping thresholds, and policies
        </p>
      </div>

      <SettingsForm initialSettings={initialSettings} />
    </div>
  );
}
