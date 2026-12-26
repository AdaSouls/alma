import type { Metadata } from "next";
import { manrope } from "@/lib/fonts";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const TITLE = "ALMA · Know what your agents can spend.";
const DESCRIPTION = "On every rail.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: TITLE,
    template: "%s · ALMA",
  },
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml", sizes: "any" },
      { url: "/brand/favicon-32.png", type: "image/png", sizes: "32x32" },
    ],
    apple: "/brand/apple-touch-icon.png",
  },
  openGraph: {
    type: "website",
    siteName: "ALMA",
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
    // Link previews (WhatsApp and others) use this, not the favicon. Its dark background is fixed on purpose.
    images: [{ url: "/brand/alma-open-graph.png", type: "image/png", width: 1200, height: 630, alt: "ALMA" }],
  },
  twitter: { card: "summary_large_image", images: ["/brand/alma-open-graph.png"] },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={manrope.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
