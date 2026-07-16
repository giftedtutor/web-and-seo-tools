import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import {
  AdSenseScript,
  CookieConsent,
} from "@/components/layout/ClientDeferred";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleConsent } from "@/components/ads/GoogleConsent";
import {
  createMetadata,
  createOrganizationJsonLd,
  createWebSiteJsonLd,
} from "@/lib/seo";
import { siteConfig } from "@/lib/site-config";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
  preload: true,
});

export const metadata: Metadata = createMetadata({
  title: siteConfig.name,
  description: siteConfig.description,
  path: "/",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <head>
        <GoogleConsent />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/logo.svg" />
        <meta name="theme-color" content="#4f46e5" />
        <JsonLd data={[createWebSiteJsonLd(), createOrganizationJsonLd()]} />
      </head>
      <body className="flex min-h-full flex-col bg-white text-slate-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CookieConsent />
        <AdSenseScript />
      </body>
    </html>
  );
}
