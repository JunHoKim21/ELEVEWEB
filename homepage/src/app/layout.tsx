import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

export const metadata: Metadata = {
  title: "일레브웹 (ELEVEWEB) | 하청 없는 실무진 직접 제작 웹 스튜디오",
  description:
    "병·의원, 법무·세무 전문직, 인테리어·건축, B2B 브랜드를 위한 100% 비대면 온라인 웹 스튜디오. 라이브 웹 1차 검수, 미확정 시 100% 환불 보장, 100% 독립 소유권, SEO·GEO 기본 탑재.",
  openGraph: {
    title: "일레브웹 (ELEVEWEB) | 실무진 직접 제작 웹 스튜디오",
    description:
      "정적 JPG 대신 실제 라이브 웹 1차 검수, 임대형 종속 없는 100% 독립 소유권, 오픈 후 6개월 무상 A/S.",
    locale: "ko_KR",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "일레브웹 (ELEVEWEB)",
  alternateName: "ELEVEWEB",
  email: "elevewebpage@gmail.com",
  founder: {
    "@type": "Person",
    name: "김준호",
  },
  areaServed: "KR",
  serviceType: [
    "반응형 웹사이트 제작",
    "병·의원 홈페이지 구축",
    "전문직·B2B 브랜드 리뉴얼",
    "경량 관리자 페이지(CMS)",
    "SEO 및 AI 검색(GEO) 최적화",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={geist.variable}>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}
