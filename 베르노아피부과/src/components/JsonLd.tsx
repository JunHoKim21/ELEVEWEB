import { buildJsonLd } from "@/lib/seo";

/** 서버 렌더링 시 페이지별 schema.org 구조화 데이터를 출력합니다. */
export default function JsonLd({ routeKey }: { routeKey: string }) {
  const json = JSON.stringify(buildJsonLd(routeKey)).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
