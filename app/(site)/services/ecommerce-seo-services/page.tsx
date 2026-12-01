import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import { ecommerceSeoServicesSchema } from "@/lib/schema";
import Script from "next/script";
import SitePage from "@/components/SitePage";
import { readPreparedBody } from "@/lib/compose-site-html";
import assets from "@/lib/asset-manifest.json";
import meta from "@/lib/ecommerce-seo-meta.json";
import lcp from "@/lib/ecommerce-seo-lcp.json";
import "@/app/ecommerce-seo.css";
import "@/app/footer-lock.css";
/* Shared service hero shell — same style/design on every /services page */
import "@/app/service-hero-lock.css";
/* Video CTA (#watch) — same scroll-expand player as seo-services */
import "@/app/ecommerce-seo-vx.css";

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  keywords: meta.keywords,
  alternates: { canonical: meta.canonical },
  openGraph: {
    type: "website",
    siteName: "Tekcroft",
    url: meta.canonical,
    title: meta.title,
    description: meta.description,
  },
  twitter: {
    card: "summary_large_image",
    title: meta.title,
    description: meta.description,
  },
};

export default function EcommerceSeoPage() {
  const html = readPreparedBody("ecommerce-seo-body.html");

  return (
    <>
      <link
        rel="preload"
        as="image"
        href={lcp.preload}
        type="image/webp"
        media={lcp.desktopMedia}
        fetchPriority="high"
      />
      <link
        rel="preload"
        as="image"
        href={lcp.preloadMobile}
        type="image/webp"
        media={lcp.mobileMedia}
        fetchPriority="high"
      />
      <SitePage html={html} prepared />
      <Script src={assets.ecommerceSeo} strategy="lazyOnload" />
      <Script src="/tekcroft-ecommerce-seo-vx.js" strategy="lazyOnload" />
      <JsonLd data={ecommerceSeoServicesSchema} />
    </>
  );
}
