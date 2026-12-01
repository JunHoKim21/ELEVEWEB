import type { MetadataRoute } from "next";
import { ALLOW_INDEX, SITE_URL } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  // noindex 메타가 검색엔진에 읽히도록 크롤링 자체는 허용하고, 색인 여부는 meta robots로 제어합니다.
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
    ...(ALLOW_INDEX ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
