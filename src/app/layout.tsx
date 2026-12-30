import type { Metadata, Viewport } from "next";
import { Alexandria } from "next/font/google";
import { site } from "@/content/site";
import "./globals.css";

const alexandria = Alexandria({
  variable: "--font-alexandria",
  subsets: ["arabic", "latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.title,
  description: site.description,
  applicationName: site.name,
  alternates: { canonical: "/" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1 },
  openGraph: {
    url: "/",
    siteName: site.name,
    title: site.title,
    description: site.description,
    locale: "ar_EG",
    type: "website",
  },
};

export const viewport: Viewport = { themeColor: "#071229" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ar-EG"
      dir="rtl"
      data-scroll-behavior="smooth"
      className={`${alexandria.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
