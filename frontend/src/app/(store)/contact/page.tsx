import { Phone, Mail, MapPin, MessageCircle } from "lucide-react";
import Link from "next/link";
import { getWhatsAppUrl, formatPhoneForWhatsApp } from "@/lib/utils";
import { getSiteSettings } from "@/lib/settings";

export const metadata = {
  title: "Contact Us – Soulfit Fashions",
  description: "Get in touch with the Soulfit Fashions customer concierge team.",
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const phone = settings.general.business_phone || "+91 93459 77432";
  const whatsapp = settings.general.business_whatsapp || "919345977432";
  const email = settings.general.business_email || "soulfit.fashions@gmail.com";
  const address = settings.general.business_address || "Soulfit Fashions Boutique, Bangalore";
  const mapUrl = "https://maps.app.goo.gl/QLoMHY8PwXb9GBS39";
  const whatsappUrl = getWhatsAppUrl(formatPhoneForWhatsApp(whatsapp), "Hi! I would like to enquire about your collection.");

  return (
    <div className="bg-[#F8F5EF] min-h-screen py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <span className="text-[#D6B46A] text-xs font-body font-medium tracking-[0.25em] uppercase mb-2 inline-block">
            Customer Concierge
          </span>
          <h1 className="font-heading text-4xl sm:text-5xl text-[#111111]">Get In Touch</h1>
          <p className="text-[#777777] mt-3">We are here to assist you with order inquiries, styling, and custom stitching</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 shadow-card space-y-6">
            <h2 className="font-heading text-2xl text-[#111111]">Contact Channels</h2>
            <div className="space-y-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 bg-[#F8F5EF] hover:bg-[#D6B46A]/10 transition-colors border border-[#EDE5D8]"
              >
                <div className="w-10 h-10 rounded-full bg-[#25D366] text-white flex items-center justify-center flex-shrink-0">
                  <MessageCircle size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111111]">WhatsApp Concierge</p>
                  <p className="text-xs text-[#777777]">Instant support & order updates ({whatsapp})</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 border border-[#EDE5D8]">
                <div className="w-10 h-10 rounded-full bg-[#111111] text-[#D6B46A] flex items-center justify-center flex-shrink-0">
                  <Phone size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111111]">Direct Phone</p>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="text-xs text-[#777777] hover:text-[#D6B46A] transition-colors">{phone} (Mon - Sat 10am - 7pm IST)</a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 border border-[#EDE5D8]">
                <div className="w-10 h-10 rounded-full bg-[#111111] text-[#D6B46A] flex items-center justify-center flex-shrink-0">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111111]">Email Enquiries</p>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(email)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#777777] hover:text-[#D6B46A] transition-colors"
                    title="Compose in Gmail"
                  >
                    {email}
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 border border-[#EDE5D8]">
                <div className="w-10 h-10 rounded-full bg-[#111111] text-[#D6B46A] flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#111111]">Boutique Address</p>
                  <a
                    href={mapUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-[#777777] hover:text-[#D6B46A] transition-colors underline-offset-2 hover:underline"
                  >
                    {address} (View on Google Maps)
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 shadow-card space-y-6">
            <h2 className="font-heading text-2xl text-[#111111]">Bespoke Styling Assistance</h2>
            <p className="text-sm text-[#777777] leading-relaxed">
              Looking for matching bridal wear or custom size adjustments? Visit our dedicated custom tailoring portal:
            </p>
            <Link
              href="/custom-stitching"
              className="btn-gold block text-center py-4 rounded-sm"
            >
              Request Custom Stitching
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
