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
  title: site.title,
  description: site.description,
  openGraph: {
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
