import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/servePage";

const PATHS = [
  "/",
  "/about",
  "/services",
  "/services/bookkeeping",
  "/services/tax-filing",
  "/services/wealth-tax",
  "/services/tax-refund",
  "/services/tax-audit",
  "/services/startup",
  "/services/ecommerce",
  "/services/medical",
  "/services/manufacturing",
  "/team",
  "/team/view?idx=1",
  "/team/view?idx=2",
  "/team/view?idx=3",
  "/cases",
  "/insights",
  "/insights/faq",
  "/consult",
];

// 배포 환경변수(SITE_URL, ALLOW_INDEX)를 요청 시점에 반영
export const dynamic = "force-dynamic";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_URL || "http://localhost:3000";
  return PATHS.map((p) => ({
    url: `${base}${p}`,
    changeFrequency: p === "/" ? "weekly" : "monthly",
    priority: p === "/" ? 1 : p.startsWith("/services") ? 0.8 : 0.6,
  }));
}
