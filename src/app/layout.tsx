import type { Metadata } from "next";
import { Amiri, Plus_Jakarta_Sans } from "next/font/google";
import { siteConfig } from "@/content/navigation";
import { defaultOpenGraph, resolveRouteMeta } from "@/content/site-meta";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-fitrah-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const amiri = Amiri({
  variable: "--font-amiri",
  subsets: ["arabic", "latin"],
  weight: ["400", "700"],
  display: "swap",
});

const homeMeta = resolveRouteMeta("/");
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.fitrah-academy.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: homeMeta.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: homeMeta.description,
  openGraph: {
    title: homeMeta.title,
    description: homeMeta.description,
    siteName: defaultOpenGraph.siteName,
    type: defaultOpenGraph.type,
    locale: defaultOpenGraph.locale,
  },
  twitter: {
    card: "summary_large_image",
    title: homeMeta.title,
    description: homeMeta.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${amiri.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans">{children}</body>
    </html>
  );
}