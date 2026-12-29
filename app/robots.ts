import type { MetadataRoute } from "next";
import { site } from "@/content/site";

// Before launch every page carries "noindex". Crawling stays allowed so that search engines can read that instruction.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: "/api/" }, sitemap: `${site.url}/sitemap.xml` };
}
