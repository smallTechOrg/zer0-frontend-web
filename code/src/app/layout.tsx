import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import NetworkStatusBanner from "./components/common/networkStatus";
import Script from "next/script";
import { AnalyticsProvider } from "./lib/analyticsProvider";

// Fonts are self-hosted (variable woff2, Latin subset, from Google Fonts; SIL Open Font License, see
// fonts/OFL.txt): the build no longer downloads them, so it cannot fail when Google Fonts is slow or odd.
const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  weight: "300 800",
  display: "swap",
});

// Brand font for the Zer0 umbrella homepage (smallTech brand: Montserrat only).
// Only exposes a CSS variable; pages opt in via the .zer0-brand wrapper.
const montserrat = localFont({
  src: "./fonts/montserrat-latin.woff2",
  variable: "--font-montserrat",
  weight: "400 700",
  display: "swap",
});

// SEO metadata applied to every page as defaults.
// Individual route pages (e.g. /pricing/page.tsx) can override any of these
export const metadata: Metadata = {
  // Required base URL so Next.js can resolve relative canonical/OG URLs correctly.
  // Without this, alternates.canonical "/" would render as a bare "/" instead of
  // the full "https://zer0.smalltech.in/" in the <head>.
  metadataBase: new URL("https://zer0.smalltech.in"),

  title: {
    // Fallback title used when a page doesn't export its own metadata.title
    default: "Zer0 — The Multi-Agent OS for Businesses",
    // Template applied to all child page titles: e.g. "Pricing" → "Pricing | Zer0"
    template: "%s | Zer0",
  },

  description:
    "Zer0 is the multi-agent OS for businesses. Agents run your sales, website chat, data and cloud end to end. You approve what matters. Everything is audited.",

  // Keywords hint for crawlers (low ranking signal but still used by some engines)
  keywords: [
    "agentic AI for business",
    "agentic workflows",
    "multi-agent OS",
    "AI agents for business",
    "business workflow automation",
    "human-in-the-loop AI",
    "AI sales agent",
    "AI inbox agent",
    "AI data analyst",
    "AI security audit",
    "Zer0",
    "smallTech",
  ],

  // Explicitly tell crawlers to index and follow links on all pages.
  // Individual pages (e.g. /signup) can set { index: false } to override.
  robots: { index: true, follow: true },

  // Canonical URL for the homepage — prevents duplicate-content penalties
  // if the site is ever accessible via multiple URLs (www vs non-www, etc.)
  alternates: { canonical: "/" },

  // Favicon — SVG favicon (app/icon.svg is also picked up automatically by Next.js)
  // Favicons come from the file conventions in app/ (icon.svg, favicon.ico,
  // apple-icon.png): the shared 0-line mark, same as blog0.

  // Open Graph tags — used by Facebook, LinkedIn, Slack, etc. for link previews
  openGraph: {
    title: "Zer0 — The Multi-Agent OS for Businesses",
    description:
      "Zer0 is the multi-agent OS for businesses. Agents run your sales, website chat, data and cloud end to end. You approve what matters. Everything is audited.",
    url: "https://zer0.smalltech.in",
    siteName: "Zer0",
    locale: "en_US",
    type: "website",
    // opengraph-image.tsx in app/ generates this PNG automatically at build time
    images: [{ url: "/opengraph-image.png", width: 1200, height: 630, alt: "Zer0 — The Multi-Agent OS for Businesses" }],
  },

  // Twitter card — controls how links appear when shared on X/Twitter
  // "summary_large_image" shows a large banner; image comes from opengraph-image.tsx
  twitter: {
    card: "summary_large_image",
    title: "Zer0 — The Multi-Agent OS for Businesses",
    description:
      "The multi-agent OS for businesses. Agents do the busywork. You make the calls.",
    images: ["/opengraph-image.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/* JSON-LD structured data — helps Google understand what Zer0 is.
    SoftwareApplication schema is the correct type for a SaaS product.
    Validated at: https://search.google.com/test/rich-results */}
        <script
          type="application/ld+json" // Tells the browser/crawler this script contains JSON-LD data
          dangerouslySetInnerHTML={{
            // React specific attribute to inject raw strings as HTML (required for script tags)
            __html: JSON.stringify({
              "@context": "https://schema.org", // Defines the vocabulary (dictionary) being used
              "@type": "SoftwareApplication",   // Tells Google this page represents a software/SaaS product
              name: "Zer0",                     // The official name of the software
              applicationCategory: "BusinessApplication", // Categorizes it for app stores/search rankings
              description:
                "The multi-agent OS for businesses: agents that run workflows end to end, with human approval gates and an audit trail.", // High-level product summary
              operatingSystem: "Web Browser",   // Specifies this is a SaaS/Web app, not a Windows/Mac exe
              url: "https://zer0.smalltech.in", // The primary link to the software
              author: {
                "@type": "Organization",        // Links the software to a legal company/entity
                name: "smallTech",              // Name of the parent company
                url: "https://smalltech.in",     // Website of the parent company
                logo: "https://zer0.smalltech.in/logo.svg", // Brand identity for the Knowledge Graph card
                contactPoint: {
                  "@type": "ContactPoint",      // Defines how customers can reach the company
                  email: "contact@smalltech.in",   // Support email address
                  contactType: "customer support", // Labels the purpose of this email
                },
              },
            }),
          }}
        />
        {/* smallTech analytics: one GA4 property for every site (see public/st-analytics.js) */}
        <Script src="/st-analytics.js" strategy="afterInteractive" />
      </head>
      <body
        className={`${outfit.variable} ${montserrat.variable} antialiased min-h-screen flex flex-col`}
      >
        <AnalyticsProvider />
        <NetworkStatusBanner />
        <main className="flex-1">{children}</main>
      </body>
    </html>
  );
}
