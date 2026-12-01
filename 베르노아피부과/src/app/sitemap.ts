import type { MetadataRoute } from "next";
import { ROUTES, SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return Object.values(ROUTES).map((r) => ({
    url: `${SITE_URL}${r.path}`,
    changeFrequency: r.path === "/" ? "weekly" : "monthly",
    priority: r.path === "/" ? 1 : r.path.startsWith("/clinic") ? 0.8 : 0.6,
  }));
}
