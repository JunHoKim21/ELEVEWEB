import { readFile } from "node:fs/promises";
import path from "node:path";

/**
 * SEO 치환 토큰
 * - {{SITE_URL}}: 배포 도메인 (환경변수 SITE_URL, 예: https://seongyu.example.com). 미설정 시 상대경로로 출력됩니다.
 * - {{ROBOTS}}: 포트폴리오용 가상 브랜드이므로 기본 noindex. ALLOW_INDEX=true일 때만 색인 허용.
 */
export const SITE_URL = (process.env.SITE_URL ?? "").replace(/\/$/, "");
export const ALLOW_INDEX = process.env.ALLOW_INDEX === "true";
const ROBOTS = ALLOW_INDEX ? "index, follow" : "noindex, nofollow";

export async function servePageHtml(relativePath: string): Promise<Response> {
  const fullPath = path.join(process.cwd(), "public", "pages", relativePath);
  const html = (await readFile(fullPath, "utf-8"))
    .replaceAll("{{SITE_URL}}", SITE_URL)
    .replaceAll("{{ROBOTS}}", ROBOTS);
  return new Response(html, {
    status: 200,
    headers: {
      "Content-Type": "text/html; charset=utf-8",
      "Cache-Control": "no-store",
      ...(ALLOW_INDEX ? {} : { "X-Robots-Tag": "noindex, nofollow" }),
    },
  });
}
