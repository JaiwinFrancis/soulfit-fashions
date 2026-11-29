export const metadata = { title: "Shipping Policy – Soulfit Fashions" };

export default function ShippingPolicyPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16 text-[#777777] space-y-6">
      <h1 className="font-heading text-4xl text-[#111111] mb-8">Shipping & Delivery Policy</h1>
      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-[#111111]">1. Delivery Timeframes</h2>
        <p>All ready-to-ship orders are dispatched within 24 to 48 business hours. Domestic orders typically arrive within 3 to 7 business days depending on location.</p>
        <p>Custom stitching orders require 7 to 14 days of tailoring before dispatch.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-[#111111]">2. Shipping Charges</h2>
        <p>We offer <strong>Free Standard Shipping</strong> across India on all prepaid and COD orders above ₹999. For orders below ₹999, a nominal shipping fee of ₹99 is applied at checkout.</p>
      </section>
      <section className="space-y-3">
        <h2 className="font-heading text-2xl text-[#111111]">3. Order Tracking</h2>
        <p>Once dispatched, tracking details and updates will be communicated via WhatsApp and Email.</p>
      </section>
    </div>
  );
}
