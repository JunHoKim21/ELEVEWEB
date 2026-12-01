import type { NextConfig } from "next";

// 포트폴리오용 가상 브랜드: 기본 noindex (ALLOW_INDEX=true일 때만 색인 허용)
const ALLOW_INDEX = process.env.ALLOW_INDEX === "true";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
  },
  async headers() {
    if (ALLOW_INDEX) return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
};

export default nextConfig;
