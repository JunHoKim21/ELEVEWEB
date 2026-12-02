import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { COMPANY_INFO, FAQ_ITEMS } from "@/data/siteContent";
import "./globals.css";

const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://eleveweb.jk-str.com"
).replace(/\/+$/, "");

const geist = Geist({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-geist",
  display: "swap",
});

const googleVerification = process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION;
const naverVerification = process.env.NEXT_PUBLIC_NAVER_SITE_VERIFICATION;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "일레브웹 (ELEVEWEB) | 하청 없는 직접 제작 웹 스튜디오",
  description:
    "병·의원, 법무·세무 전문직, 인테리어·건축, B2B 브랜드를 위한 100% 비대면 온라인 웹 스튜디오. 라이브 웹 1차 검수, 단계별 투명 정산, 100% 독립 소유권, SEO·GEO 기본 탑재.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "일레브웹 (ELEVEWEB) | 하청 없는 직접 제작 웹 스튜디오",
    description:
      "정적 JPG 대신 실제 라이브 웹 1차 검수, 임대형 종속 없는 100% 독립 소유권, 오픈 후 6개월 무상 하자보수.",
    url: SITE_URL,
    siteName: "일레브웹 (ELEVEWEB)",
    locale: "ko_KR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "일레브웹 (ELEVEWEB) | 하청 없는 직접 제작 웹 스튜디오",
    description:
      "라이브 웹 1차 검수, 100% 독립 소유권, SEO·AI 검색(GEO) 기본 탑재 웹 스튜디오.",
    images: ["/opengraph-image.png"],
  },
  ...(googleVerification || naverVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(naverVerification
            ? { other: { "naver-site-verification": naverVerification } }
            : {}),
        },
      }
    : {}),
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE_URL}/#organization`,
      name: "일레브웹 (ELEVEWEB)",
      alternateName: "ELEVEWEB",
      url: SITE_URL,
      logo: `${SITE_URL}/brand/eleveweb-logo-dark.svg`,
      image: `${SITE_URL}/opengraph-image.png`,
      email: COMPANY_INFO.email,
      priceRange: "₩2,750,000 - ₩6,490,000+",
      sameAs: [COMPANY_INFO.kakaoUrl],
      founder: {
        "@type": "Person",
        name: COMPANY_INFO.ceo,
      },
      areaServed: "KR",
      serviceType: [
        "반응형 웹사이트 제작",
        "병·의원 홈페이지 구축",
        "전문직·B2B 브랜드 리뉴얼",
        "경량 관리자 페이지(CMS)",
        "SEO 및 AI 검색(GEO) 최적화",
      ],
    },
    {
      "@type": "FAQPage",
      "@id": `${SITE_URL}/#faq`,
      mainEntity: FAQ_ITEMS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answers.join(" "),
        },
      })),
    },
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
