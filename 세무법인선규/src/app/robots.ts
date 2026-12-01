import type { MetadataRoute } from "next";
import { ALLOW_INDEX, SITE_URL } from "@/lib/servePage";

// 배포 환경변수(SITE_URL, ALLOW_INDEX)를 요청 시점에 반영
export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  // noindex 메타가 검색엔진에 읽히도록 크롤링은 허용하고, 색인 여부는 meta robots / X-Robots-Tag로 제어합니다.
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/search"] },
    ...(ALLOW_INDEX && SITE_URL ? { sitemap: `${SITE_URL}/sitemap.xml` } : {}),
  };
}
