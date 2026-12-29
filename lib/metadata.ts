import type { Metadata } from "next";
import { site } from "@/content/site";

const share = { url: "/images/share.jpg", width: 1200, height: 630, alt: "TechNova Consulting Services: IT Consulting & Technology Staffing" };

/** Title, description, canonical address and sharing details for one page. */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_US", siteName: site.name, url: path, title, description, images: [share] },
    twitter: { card: "summary_large_image", title, description, images: [share] },
  };
}
