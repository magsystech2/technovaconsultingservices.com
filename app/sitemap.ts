import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/about", "/services", "/careers", "/contact", "/privacy"].map((p) => ({ url: `${site.url}${p}` }));
}
