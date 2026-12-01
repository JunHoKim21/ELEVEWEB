import type { Metadata } from "next";

/**
 * SEO / GEO 설정
 * - 배포 시 환경변수 SITE_URL(예: https://vernoa.example.com)을 지정하면 canonical·OG·sitemap이 절대경로로 생성됩니다.
 * - 포트폴리오용 가상 브랜드이므로 기본값은 noindex입니다. 실제 색인이 필요할 때만 ALLOW_INDEX=true로 설정하세요.
 */
export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");
export const ALLOW_INDEX = process.env.ALLOW_INDEX === "true";

export const SITE_NAME = "베르노아 피부과의원";
const OG_IMAGE = "/media/derm-hero-01.png";

export interface RouteSeo {
  path: string;
  title: string;
  description: string;
  /** BreadcrumbList용 상위 메뉴명 */
  section?: string;
}

export const ROUTES: Record<string, RouteSeo> = {
  index: {
    path: "/",
    title: "베르노아 피부과의원 | VERNOA Dermatology — 과하지 않은 진단, 오래 머무는 피부의 균형",
    description:
      "피부과 전문의 2인의 1:1 정밀 진단, 1인 프라이빗 룸 12실, 정품·정량 투명 공개. 리프팅·색소·스킨부스터·여드름 흉터 진료 피부과.",
  },
  "brand/philosophy": {
    path: "/brand/philosophy",
    section: "브랜드",
    title: "진료 철학 | 베르노아 피부과의원",
    description:
      "진단 우선 원칙, 정품·정량 투명 공개, 1인 프라이빗 동선. 시술 전 3D 피부 분석으로 필요한 치료만 설계하는 베르노아의 3대 진료 철학.",
  },
  "brand/space": {
    path: "/brand/space",
    section: "브랜드",
    title: "프라이빗 공간 | 베르노아 피부과의원",
    description:
      "대기부터 클렌징·시술·진정 관리까지 타인과 마주치지 않는 1인 프라이빗 룸 12실 구성과 동선을 안내합니다.",
  },
  "brand/devices": {
    path: "/brand/devices",
    section: "브랜드",
    title: "보유 장비 | 베르노아 피부과의원",
    description:
      "피부층과 병변별 맞춤 파장을 위한 정품 장비 24대. 모든 팁과 바이알은 시술 직전 환자 앞에서 개봉합니다.",
  },
  "clinic/lifting": {
    path: "/clinic/lifting",
    section: "진료클리닉",
    title: "리프팅 · 탄력 클리닉 | 베르노아 피부과의원",
    description:
      "초음파로 피부 두께와 지방 분포를 먼저 측정하고 근막층(SMAS)부터 진피까지 에너지를 배분하는 맞춤 리프팅 진료 안내.",
  },
  "clinic/pigment": {
    path: "/clinic/pigment",
    section: "진료클리닉",
    title: "색소 · 미백 클리닉 | 베르노아 피부과의원",
    description:
      "기미·잡티·난치성 색소를 층별 타깃팅과 회복 주기 중심의 저자극 복합 파장 프로토콜로 관리합니다.",
  },
  "clinic/booster": {
    path: "/clinic/booster",
    section: "진료클리닉",
    title: "스킨부스터 클리닉 | 베르노아 피부과의원",
    description:
      "콜라겐 저하와 얇아진 피부 장벽의 회복을 위한 스킨부스터 진료. 정품 바이알을 시술 직전 환자 앞에서 개봉합니다.",
  },
  "clinic/acne-scar": {
    path: "/clinic/acne-scar",
    section: "진료클리닉",
    title: "여드름 · 흉터 클리닉 | 베르노아 피부과의원",
    description:
      "피지선 조절부터 패인 여드름 흉터의 단계별 조직 재건까지, 재발 원인을 함께 관리하는 여드름·흉터 진료 안내.",
  },
  doctors: {
    path: "/doctors",
    section: "의료진",
    title: "전문의 소개 | 베르노아 피부과의원",
    description:
      "한서윤 대표원장, 정민재 원장 — 피부과 전문의 2인이 상담부터 진단·시술까지 직접 책임지고 진료합니다.",
  },
  "doctors/academic": {
    path: "/doctors/academic",
    section: "의료진",
    title: "학술 · 논문 · 미디어 | 베르노아 피부과의원",
    description: "피부과 전문의가 전하는 근거 중심의 피부 의학 칼럼과 학술 활동을 소개합니다.",
  },
  "guide/location": {
    path: "/guide/location",
    section: "진료안내",
    title: "오시는 길 · 진료시간 | 베르노아 피부과의원",
    description:
      "수인분당선 압구정로데오역 도보 4분, 건물 내 지하 주차장 및 발렛파킹 지원. 평일·야간·토요일 진료시간 안내.",
  },
  "guide/notice": {
    path: "/guide/notice",
    section: "진료안내",
    title: "공지사항 | 베르노아 피부과의원",
    description: "베르노아 피부과의원의 운영 안내와 전문의 칼럼 소식을 전해드립니다.",
  },
  "guide/faq": {
    path: "/guide/faq",
    section: "진료안내",
    title: "자주 묻는 질문 (FAQ) | 베르노아 피부과의원",
    description:
      "초진 상담, 시술 통증, 다운타임, 주차, 온라인 예약 확정 절차 등 내원 전 가장 자주 묻는 8가지 질문과 답변.",
  },
  "guide/nonbenefit": {
    path: "/guide/nonbenefit",
    section: "진료안내",
    title: "비급여 진료비용 안내 | 베르노아 피부과의원",
    description: "의료법 제45조에 따른 베르노아 피부과의원 비급여 진료비용 안내입니다.",
  },
  reservation: {
    path: "/reservation",
    section: "예약",
    title: "온라인 진료 예약 | 베르노아 피부과의원",
    description:
      "진료 항목·담당 전문의·희망 일시를 선택해 온라인 진료 예약을 접수하세요. 코디네이터가 일정 확인 후 확정 안내드립니다.",
  },
  consultation: {
    path: "/consultation",
    section: "예약",
    title: "1:1 비공개 피부 상담 | 베르노아 피부과의원",
    description: "피부 고민을 남겨주시면 전문의 진단 전 1:1 비공개 상담으로 안내해 드립니다.",
  },
};

export function buildMetadata(key: string, fallbackTitle?: string): Metadata {
  const r = ROUTES[key];
  const title = r?.title ?? fallbackTitle ?? SITE_NAME;
  const description = r?.description;
  const path = r?.path ?? "/";
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      locale: "ko_KR",
      siteName: SITE_NAME,
      url: path,
      title,
      description,
      images: [{ url: OG_IMAGE, width: 1200, height: 630, alt: SITE_NAME }],
    },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE] },
  };
}

/* ---------------- JSON-LD ---------------- */

const ORG_ID = `${SITE_URL}/#clinic`;

const DOCTORS = [
  {
    id: "han",
    name: "한서윤",
    jobTitle: "대표원장 · 피부과 전문의",
    image: "/media/derm-doctor-01.png",
    knowsAbout: ["안티에이징 리프팅", "HIFU", "고주파 RF", "스킨부스터", "피부장벽"],
  },
  {
    id: "jung",
    name: "정민재",
    jobTitle: "원장 · 피부과 전문의",
    image: "/media/derm-doctor-02.png",
    knowsAbout: ["난치성 색소", "기미", "여드름", "여드름 흉터 재건", "민감성 피부질환"],
  },
];

const FAQ: [string, string][] = [
  ["초진 상담만 먼저 받고 시술은 다음에 결정해도 되나요?", "네, 가능합니다. 3D 피부 분석과 전문의 1:1 진단 후 충분한 설명을 들으신 뒤 당일 시술 또는 추후 일정을 자유롭게 선택하실 수 있습니다."],
  ["상담실장이 아닌 피부과 전문의와 직접 상담하나요?", "베르노아 피부과의원은 피부 상태를 진단하고 시술 계획을 수립하는 핵심 과정을 모두 피부과 전문의가 직접 진행합니다."],
  ["리프팅 시술 후 바로 세안이나 메이크업이 가능한가요?", "비침습 초음파·고주파 리프팅은 시술 당일부터 가벼운 세안과 메이크업이 가능합니다. 다만 사우나·격한 운동·음주는 1주일간 피하시는 것을 권장합니다."],
  ["통증이 걱정되는데 수면마취도 가능한가요?", "기본적으로 연고 마취와 국소 냉각 시스템을 통해 통증을 줄이며, 통증에 매우 민감하신 경우 사전 문진 및 안전 평가를 거쳐 진정 마취 옵션을 안내해 드립니다."],
  ["스킨부스터 시술 후 엠보싱(올록볼록함)은 얼마나 가나요?", "개인 피부 두께와 성분에 따라 차이가 있으나 보통 24~48시간 내에 자연스럽게 가라앉습니다. 중요한 일정이 있다면 최소 4~5일 전에 시술받으시는 것이 좋습니다."],
  ["기미 레이저는 몇 회 정도 받아야 변화를 느끼나요?", "기미는 자극을 주면 쉽게 악화되므로 저출력으로 5~10회 이상 꾸준히 관리하는 것이 일반적입니다. 개인 색소 깊이에 따라 주기와 횟수를 조정합니다."],
  ["주차는 편리한가요?", "건물 내 지하 주차장 및 발렛파킹 서비스를 지원합니다. 예약 확정 시 주차 안내 문자를 함께 보내드립니다."],
  ["온라인으로 예약 신청하면 바로 확정되나요?", "온라인 신청은 '예약 접수(확인 대기)' 상태이며, 전담 코디네이터가 의료진 일정 확인 후 대표전화(02-0000-1100)로 확정 안내를 드립니다."],
];

const abs = (p: string) => `${SITE_URL}${p}`;

function clinicLd() {
  return {
    "@type": ["MedicalClinic", "Dermatology"],
    "@id": ORG_ID,
    name: SITE_NAME,
    alternateName: "VERNOA Dermatology",
    disambiguatingDescription: "포트폴리오용 가상 브랜드 (CONCEPT / R&D) — 실존 의료기관이 아닙니다.",
    slogan: "과하지 않은 진단, 오래 머무는 피부의 균형",
    url: abs("/"),
    logo: abs("/icon.svg"),
    image: abs(OG_IMAGE),
    telephone: "+82-2-0000-1100",
    email: "hello@vernoa-derm.example",
    medicalSpecialty: "Dermatology",
    isAcceptingNewPatients: true,
    address: {
      "@type": "PostalAddress",
      addressCountry: "KR",
      addressRegion: "서울특별시",
      addressLocality: "강남구",
      streetAddress: "도산대로 000길 00, 4~5층",
    },
    openingHoursSpecification: [
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Wednesday", "Friday"], opens: "10:00", closes: "19:00" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: ["Tuesday", "Thursday"], opens: "10:00", closes: "20:30" },
      { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "15:00" },
    ],
    availableService: [
      { "@type": "MedicalProcedure", name: "리프팅 · 탄력", url: abs("/clinic/lifting") },
      { "@type": "MedicalProcedure", name: "색소 · 미백", url: abs("/clinic/pigment") },
      { "@type": "MedicalProcedure", name: "스킨부스터", url: abs("/clinic/booster") },
      { "@type": "MedicalProcedure", name: "여드름 · 흉터", url: abs("/clinic/acne-scar") },
    ],
    employee: DOCTORS.map((d) => ({ "@id": `${SITE_URL}/doctors#${d.id}` })),
  };
}

function physiciansLd() {
  return DOCTORS.map((d) => ({
    "@type": "Person",
    "@id": `${SITE_URL}/doctors#${d.id}`,
    name: d.name,
    jobTitle: d.jobTitle,
    image: abs(d.image),
    knowsAbout: d.knowsAbout,
    worksFor: { "@id": ORG_ID },
  }));
}

function breadcrumbLd(r: RouteSeo) {
  // 상위 메뉴(section)는 독립 URL이 없으므로 '홈 > 현재 페이지' 2단계로 구성
  const items = [
    { name: "홈", path: "/" },
    { name: r.title.split(" | ")[0], path: r.path },
  ];
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: abs(it.path),
    })),
  };
}

export function buildJsonLd(key: string): object {
  const r = ROUTES[key];
  const graph: object[] = [
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      url: abs("/"),
      name: SITE_NAME,
      inLanguage: "ko-KR",
      publisher: { "@id": ORG_ID },
    },
    clinicLd(),
  ];
  if (r) {
    graph.push({
      "@type": key.startsWith("clinic/") || key.startsWith("guide/") ? "MedicalWebPage" : "WebPage",
      "@id": `${abs(r.path)}#webpage`,
      url: abs(r.path),
      name: r.title,
      description: r.description,
      inLanguage: "ko-KR",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": ORG_ID },
    });
    if (r.path !== "/") graph.push(breadcrumbLd(r));
  }
  if (key === "doctors" || key === "index") graph.push(...physiciansLd());
  if (key === "guide/faq") {
    graph.push({
      "@type": "FAQPage",
      mainEntity: FAQ.map(([q, a]) => ({
        "@type": "Question",
        name: q,
        acceptedAnswer: { "@type": "Answer", text: a },
      })),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
