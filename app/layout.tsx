import type { Metadata, Viewport } from "next";
import Script from "next/script";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import WipBanner from "@/components/WipBanner";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://edgewoodfilmfest.com"),
  title: {
    default: "Edgewood Art Village Independent Film Festival",
    template: "%s | Edgewood Art Village Independent Film Festival",
  },
  description:
    "A new independent film festival idea for the Edgewood Art Village in Vero Beach, Florida. Dates, venues, films, and tickets are still to be announced.",
  alternates: {
    canonical: "https://edgewoodfilmfest.com",
  },
  openGraph: {
    type: "website",
    url: "https://edgewoodfilmfest.com",
    title: "Edgewood Art Village Independent Film Festival",
    description:
      "A new independent film festival idea for the Edgewood Art Village in Vero Beach, Florida. Work in progress, dates to be announced.",
    siteName: "Edgewood Art Village Independent Film Festival",
  },
  robots: {
    index: false,
    follow: true,
  },
};

export const viewport: Viewport = {
  themeColor: "#1f3d2b",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-US">
      <head>
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-9WJGDH0TYZ"
          strategy="afterInteractive"
        />
        <Script id="ga4-init" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-9WJGDH0TYZ');
          `}
        </Script>
      </head>
      <body className="flex min-h-screen flex-col bg-cream font-body text-ink antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-2 focus:left-2 focus:z-50 focus:rounded-sm focus:bg-pine focus:px-4 focus:py-2 focus:text-white focus:outline-2 focus:outline-clay"
        >
          Skip to main content
        </a>
        <WipBanner />
        <SiteHeader />
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <SiteFooter />
      </body>
    </html>
  );
}
