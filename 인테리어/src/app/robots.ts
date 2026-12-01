import type { MetadataRoute } from "next";

// noindex 메타·헤더가 검색엔진에 읽히도록 크롤링은 허용하고, 색인 여부는 meta robots / X-Robots-Tag로 제어합니다.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/api/"] },
  };
}
