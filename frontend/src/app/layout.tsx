import type { Metadata } from "next";
import Script from "next/script";
import { Cormorant_Garamond, DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000"),
  title: {
    default: "Soulfit Fashions – Premium Women's Fashion Boutique",
    template: "%s | Soulfit Fashions",
  },
  description:
    "Discover premium women's fashion at Soulfit Fashions. Elegant ethnic wear, contemporary styles, and custom stitching services. Shop the latest collections.",
  keywords: [
    "women fashion",
    "ethnic wear",
    "salwar suits",
    "lehengas",
    "kurti",
    "custom stitching",
    "premium fashion",
    "Indian fashion boutique",
  ],
  openGraph: {
    type: "website",
    siteName: "Soulfit Fashions",
    title: "Soulfit Fashions – Premium Women's Fashion Boutique",
    description:
      "Discover premium women's fashion at Soulfit Fashions. Shop elegant ethnic wear and contemporary styles.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Soulfit Fashions",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Soulfit Fashions",
    description: "Premium Women's Fashion Boutique",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className={`scroll-smooth ${cormorantGaramond.variable} ${dmSans.variable} ${plusJakartaSans.variable}`}>
      <body suppressHydrationWarning className="font-sans bg-[#FBF5E6] text-[#111111] antialiased selection:bg-[#E8CC8A] selection:text-[#111111]">
        <Script src="/extension-guard.js" strategy="beforeInteractive" />
        {children}
        <Toaster
          position="top-right"
          toastOptions={{
            style: {
              background: "#111111",
              color: "#F8F5EF",
              border: "1px solid #D6B46A",
              borderRadius: "4px",
            },
          }}
        />
      </body>
    </html>
  );
}
