import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteContent } from "@/data/siteContent";
import SideRailNav from "@/components/SideRailNav";
import Footer from "@/components/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

// 포트폴리오용 가상 브랜드: 기본 noindex (ALLOW_INDEX=true일 때만 색인 허용)
const ALLOW_INDEX = process.env.ALLOW_INDEX === "true";

export const metadata: Metadata = {
  title: siteContent.meta.title,
  description: siteContent.meta.description,
  robots: ALLOW_INDEX
    ? { index: true, follow: true }
    : { index: false, follow: false, googleBot: { index: false, follow: false } },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "HomeAndConstructionBusiness",
  name: siteContent.brand.ko,
  alternateName: siteContent.brand.en,
  disambiguatingDescription: "포트폴리오용 가상 브랜드 (CONCEPT / R&D) — 실존 업체가 아닙니다.",
  description: siteContent.meta.description,
  email: siteContent.brand.email,
  telephone: siteContent.brand.phone,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteContent.brand.address,
    addressLocality: "Seoul",
    addressCountry: "KR",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={plusJakartaSans.variable}>
      <head>
        <link
          rel="stylesheet"
          as="style"
          crossOrigin="anonymous"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <SideRailNav />
        <div className="teron-shell">
          <div className="teron-main">{children}</div>
          <Footer />
        </div>
      </body>
    </html>
  );
}
