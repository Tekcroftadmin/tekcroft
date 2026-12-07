import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Inter, Sora } from "next/font/google";
import assets from "@/lib/asset-manifest.json";
import NoHashScroll from "@/components/NoHashScroll";
import JsonLd from "@/components/JsonLd";
import { sitewideSchema } from "@/lib/schema";

/* Self-hosted via next/font — same families/weights, no render-blocking Google CSS */
const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
  display: "swap",
  variable: "--font-inter",
  adjustFontFallback: true,
  preload: true,
});

const sora = Sora({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
  variable: "--font-sora",
  adjustFontFallback: true,
  preload: true,
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.tekcroft.com"),
  title: {
    default: "Tekcroft",
    template: "%s",
  },
  icons: {
    icon: [
      { url: "/favicon-light.png", media: "(prefers-color-scheme: light)" },
      { url: "/favicon-dark.png", media: "(prefers-color-scheme: dark)" },
    ],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    google: "55SBbG2s3JANKrrNjf58StaMCCdjNs1v5y8EcnU6mrA",
    other: {
      "p:domain_verify": "caf79341ee347e1e923582eba0902829",
    },
  },
};

export const viewport: Viewport = {
  themeColor: "#0096D5",
  colorScheme: "light dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${inter.variable} ${sora.variable}`}
      suppressHydrationWarning
    >
      <head>
        <meta charSet="utf-8" />
        {/* Google Tag Manager — as high in <head> as possible */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TKG86CG3');window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());`,
          }}
        />
      </head>
      <body className={inter.className} suppressHydrationWarning>
        {/* Google Tag Manager (noscript) — immediately after <body> */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-TKG86CG3"
            height={0}
            width={0}
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        {/* Capture #section before paint, strip it from the URL, stay at top;
            NoHashScroll then smooth-scrolls to the matching element id. */}
        <Script id="no-hash-scroll-boot" strategy="beforeInteractive">
          {`(function(){try{if("scrollRestoration"in history)history.scrollRestoration="manual";var h=location.hash;if(h&&h.length>1){window.__tekcroftHash=decodeURIComponent(h.slice(1));history.replaceState(null,"",location.pathname+location.search)}scrollTo(0,0)}catch(e){}})();`}
        </Script>
        <NoHashScroll />
        <JsonLd data={sitewideSchema} />
        {children}
        {/* All site JS off the interactive path — cuts TBT; ATF reveals are
            handled by PageBodyEffects / critical CSS (opacity unlocked). */}
        <Script src={assets.rv || "/tekcroft-rv.js"} strategy="lazyOnload" />
        <Script src={assets.leadSubmit || "/tekcroft-lead-submit.js"} strategy="lazyOnload" />
        <Script src="/tekcroft-ask-modal.js" strategy="lazyOnload" />
        <Script src={assets.egScroll || "/tekcroft-eg-scroll.js"} strategy="lazyOnload" />
        <Script src={assets.vsHalo} strategy="lazyOnload" />
        <Script src={assets.mm} strategy="lazyOnload" />
        <Script src={assets.pfMarquee || "/tekcroft-pf-marquee.js"} strategy="lazyOnload" />
      </body>
    </html>
  );
}
