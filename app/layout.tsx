import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import type { ReactNode } from "react";
import "./globals.css";
import { site } from "@/content/site";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";

const head = localFont({ src: "./fonts/red-hat-display.woff2", weight: "300 900", variable: "--font-head", display: "swap" });
const text = localFont({ src: "./fonts/red-hat-text.woff2", weight: "300 700", variable: "--font-text", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  applicationName: site.name,
  robots: site.live ? { index: true, follow: true } : { index: false, follow: false },
  formatDetection: { telephone: false },
};
export const viewport: Viewport = { themeColor: "#ffffff" };

// Tells search engines who the company is. Only confirmed facts are included.
const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${site.url}/#organization`,
  name: site.name,
  url: site.url,
  logo: `${site.url}/images/logo.png`,
  description: "IT consulting, technology staffing, recruitment and talent solutions for companies in the United States.",
  areaServed: { "@type": "Country", name: "United States" },
  knowsAbout: ["IT consulting", "IT staffing", "Technical recruiting", "Contract IT staffing", "Direct hire technology staffing"],
  ...(site.legalName && { legalName: site.legalName }),
  ...(site.linkedin && { sameAs: [site.linkedin] }),
  ...((site.email || site.phone) && { contactPoint: { "@type": "ContactPoint", contactType: "sales", areaServed: "US", ...(site.email && { email: site.email }), ...(site.phone && { telephone: site.phone }) } }),
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-US" data-scroll-behavior="smooth" className={`${head.variable} ${text.variable}`}>
      <body>
        <a href="#main" className="sr-only z-50 rounded-md bg-navy px-5 py-3 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3">Skip to content</a>
        <Header />
        <main id="main" tabIndex={-1} className="outline-none">{children}</main>
        <Footer />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization).replace(/</g, "\\u003c") }} />
      </body>
    </html>
  );
}
