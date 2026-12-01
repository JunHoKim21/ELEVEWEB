export const COMPANY_INFO = {
  brandKo: "일레브웹",
  brandEn: "ELEVEWEB",
  ceo: "김준호",
  bizNo: "449-14-03005",
  email: "elevewebpage@gmail.com",
  operationMode: "100% 비대면 온라인 스튜디오 (전국 지원)",
  taxInfo: "일반과세자 · 전자세금계산서 100% 발행 · 정부 바우처 증빙 지원",
  responseSla: "영업일 기준 24시간 내 실무자 직접 회신",
  kakaoUrl: "https://pf.kakao.com/_AqlvX/chat",
  copyright: "ⓒ 2026 ELEVEWEB. ALL RIGHTS RESERVED.",
};

export interface NavItem {
  label: string;
  href: string;
}

export const HEADER_NAV: NavItem[] = [
  { label: "STANDARDS", href: "#standards-section" },
  { label: "WHY ELEVEWEB", href: "#why-section" },
  { label: "R&D WORK", href: "#portfolio-section" },
  { label: "PACKAGE", href: "#package-section" },
  { label: "PROCESS", href: "#process-section" },
];

export const HERO_CONTENT = {
  srTitle: "하청 없는 실무진 직접 제작 웹 스튜디오 일레브웹(ELEVEWEB)",
  eyebrowBefore: "하청 없는 실무진 직접 제작 · ",
  eyebrowStrong: "라이브 웹 1차 검수",
  eyebrowAfter: " 스튜디오",
  displayLine1: "WEB STUDIO",
  displayLine2: "ELEVEWEB",
  subtitle:
    "신뢰도와 문의 전환율이 핵심인 병·의원, 법무·세무 전문직, 인테리어·건축, B2B 브랜드를 위해 100% 독립 소유권 웹사이트를 구축합니다.",
  poster: "/media/hero-poster.png",
  videoMp4: "/media/hero-bg.mp4",
};

export const MARQUEE_ITEMS = [
  "병·의원 전문 웹 구축",
  "법무·세무 전문직 스튜디오",
  "인테리어·건축 포트폴리오",
  "B2B 브랜드 리뉴얼",
  "외주 하청 없는 실무진 직접 제작",
  "라이브 웹 1차 검수 · 미확정 시 100% 환불",
  "임대형 종속 없는 100% 독립 소유권",
  "의료법 제56조 · 개인정보 분리 동의",
  "SEO · AI 검색(GEO) 기본 탑재",
  "오픈 후 6개월 무상 A/S",
];

export const STANDARD_CARDS = [
  {
    index: "01",
    tag: "DIRECT EXECUTION",
    title: "외주 하청 없는 실무진 직접 제작",
    desc: "기획·디자인·개발 전 과정을 하청 없이 실무진이 직접 수행해 커뮤니케이션 왜곡과 품질 편차를 차단합니다.",
    image: "/media/standard-card-1.png",
  },
  {
    index: "02",
    tag: "LIVE WEB REVIEW",
    title: "정적 JPG 대신 '라이브 웹' 1차 검수",
    desc: "실제 PC·모바일 브라우저 테스트 URL로 1차 시안을 검수하며, 1차 시안 확정 전 취소 시 100% 환불을 보장합니다.",
    image: "/media/standard-card-2.png",
  },
  {
    index: "03",
    tag: "100% OWNERSHIP",
    title: "임대형 종속 없는 독립 소유권 & 경량 CMS",
    desc: "월 구독료나 기능 제약 없이 소스·도메인·서버 소유권을 100% 귀속시키며, 관리비 없는 경량 관리자를 제공합니다.",
    image: "/media/standard-card-3.png",
  },
];

export const COMMON_INCLUDED_ITEMS = [
  {
    num: "01",
    title: "PC·태블릿·모바일 반응형",
    desc: "1440px 데스크톱부터 390px 모바일까지 가로 깨짐 없는 반응형 최적화",
  },
  {
    num: "02",
    title: "도메인 연결 및 SSL 적용",
    desc: "고객사 명의 도메인 세팅 및 HTTPS 보안 인증서 기본 적용",
  },
  {
    num: "03",
    title: "SEO · AI 검색(GEO) 탑재",
    desc: "JSON-LD 구조화 데이터, 시맨틱 마크업, 메타태그 표준 구현",
  },
  {
    num: "04",
    title: "검색엔진 공식 등록 지원",
    desc: "네이버 서치어드바이저 및 구글 서치콘솔 사이트맵 등록 지원",
  },
  {
    num: "05",
    title: "운영 가이드 PDF 제공",
    desc: "오픈 후 내부 담당자가 직접 관리할 수 있는 맞춤형 운영 매뉴얼 전달",
  },
  {
    num: "06",
    title: "오픈 후 6개월 무상 A/S",
    desc: "제작 오류 기준 6개월 무상 유지보수 지원으로 안정적인 초기 운영 보장",
  },
];

export const WHY_CARDS = [
  {
    num: "01",
    title: "외주 하청 없는 실무진 직접 제작",
    desc: "영업 대행이나 재하청 없이 기획·디자인·프론트엔드·백엔드 실무진이 직접 소통하고 구현합니다.",
  },
  {
    num: "02",
    title: "라이브 웹 1차 검수 & 100% 환불 보장",
    desc: "정적 시안 이미지 대신 실제 구동되는 테스트 URL로 검수하며, 1차 확정 전 취소 요청 시 100% 환불합니다.",
  },
  {
    num: "03",
    title: "100% 독립 소유권 & 경량 관리자",
    desc: "아임웹·카페24 등 임대형 월 구독료와 종속성을 없애 3년 관점 이중 지출을 막고 경량 CMS를 제공합니다.",
  },
  {
    num: "04",
    title: "업종별 컴플라이언스 & GEO 기본 탑재",
    desc: "의료법 제56조 광고 주의 기준과 개인정보·민감정보 분리 동의 UI, AI 검색(GEO) 구조화 데이터를 기본 설계합니다.",
  },
];

export interface RdPortfolioItem {
  id: string;
  badge: string;
  conceptType: string;
  title: string;
  summary: string;
  points: string[];
  image: string;
  /** 실제 동작하는 라이브 사이트 주소 */
  url: string;
}

export const RD_PORTFOLIO_ITEMS: RdPortfolioItem[] = [
  {
    id: "vernoa",
    badge: "CONCEPT / R&D",
    conceptType: "피부과 · 프라이빗 메디컬 에스테틱",
    title: "베르노아 피부과의원",
    summary:
      "중앙 로고 분할 헤더와 절제된 아이보리 톤으로 전문의 중심 진료 신뢰를 설계한 피부과 라이브 사이트입니다.",
    points: [
      "의료법 제45조 비급여 고지 · 제56조 광고 기준 반영",
      "일반 · 민감정보 분리 동의 진료 예약 폼",
      "MedicalClinic · FAQ 구조화 데이터(GEO) 탑재",
    ],
    image: "/media/portfolio-vernoa.webp",
    url: "https://vernoa-derm.vercel.app",
  },
  {
    id: "seongyu",
    badge: "CONCEPT / R&D",
    conceptType: "세무법인 · B2B 전문직",
    title: "세무법인 선규",
    summary:
      "업종 · 성장 단계별 세무 서비스를 메가메뉴와 통합 검색으로 탐색하고, 무료 절세진단으로 전환하는 전문직 사이트입니다.",
    points: [
      "사업자 유형 · 매출 구간 선택형 절세진단 폼",
      "9개 서비스 상세 · 사례 검색 · 파트너 프로필",
      "개인정보처리방침 · 면책공고 등 정책 모달 완비",
    ],
    image: "/media/portfolio-seongyu.webp",
    url: "https://seongyu-tax.vercel.app",
  },
  {
    id: "teron",
    badge: "CONCEPT / R&D",
    conceptType: "인테리어 · 공간 디자인 스튜디오",
    title: "스튜디오 테르온",
    summary:
      "좌측 고정 사이드 레일과 풀블리드 히어로로 시공 사례를 주인공으로 세운 인테리어 포트폴리오 사이트입니다.",
    points: [
      "프로젝트 아카이브 필터 · 상세 페이지",
      "공간 · 평수 · 예산 단계별 견적 의뢰 폼",
      "스티키 클립 스택 · 아카이브 마키 시그니처 모션",
    ],
    image: "/media/portfolio-teron.webp",
    url: "https://teron-interior.vercel.app",
  },
];

export interface PackagePlan {
  id: string;
  tier: string;
  subtitle: string;
  recommended?: boolean;
  regularPrice: string;
  launchPrice: string;
  duration: string;
  pages: string;
  revisions: string;
  highlights: string[];
}

export const PACKAGE_PLANS: PackagePlan[] = [
  {
    id: "standard",
    tier: "STANDARD",
    subtitle: "브랜드 소개형",
    regularPrice: "3,300,000원",
    launchPrice: "2,750,000원",
    duration: "약 3주",
    pages: "5~7P",
    revisions: "수정 2회",
    highlights: [
      "PC·태블릿·모바일 반응형 맞춤 구축",
      "문의 폼 및 실시간 알림 연동",
      "100% 독립 소유권 (도메인·소스 귀속)",
      "SEO · AI 검색(GEO) 기본 탑재",
    ],
  },
  {
    id: "deluxe",
    tier: "DELUXE",
    subtitle: "관리자 연동형",
    recommended: true,
    regularPrice: "4,950,000원",
    launchPrice: "3,960,000원",
    duration: "약 4~5주",
    pages: "10P",
    revisions: "수정 3회",
    highlights: [
      "STANDARD 전체 포함",
      "별도 월 관리비 없는 경량 관리자 페이지(CMS)",
      "게시판·포트폴리오·공지/문의 내역 직접 관리",
      "업종별 컴플라이언스·분리 동의 UI 기본 설계",
    ],
  },
  {
    id: "premium",
    tier: "PREMIUM",
    subtitle: "맞춤 기능·확장형",
    regularPrice: "7,700,000원",
    launchPrice: "6,490,000원~",
    duration: "약 6~8주",
    pages: "15P+",
    revisions: "수정 5회",
    highlights: [
      "DELUXE 전체 포함",
      "다국어·예약·외부 API 연동 등 전용 맞춤 기능",
      "복합 콘텐츠 아키텍처 및 고도화 인터랙션 설계",
      "전담 실무진 밀착 QA 및 초기 안정화 지원",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    step: "01",
    title: "상담 및 견적 확정",
    desc: "업종, 레퍼런스, 필요 기능을 확인한 뒤 적합한 패키지와 정확한 제작 일정을 확정합니다.",
  },
  {
    step: "02",
    title: "기획 및 자료 수령",
    desc: "회사·병원 소개서, 보유 이미지, 필수 문구 등 기초 자료를 전달받아 정보 구조를 설계합니다.",
  },
  {
    step: "03",
    title: "1차 라이브 웹 시안 제작 및 검수",
    desc: "정적 이미지가 아닌 실제 PC·모바일 테스트 URL로 검수합니다. (1차 확정 전 취소 시 100% 환불)",
  },
  {
    step: "04",
    title: "전체 페이지 구현 및 반응형·SEO/GEO 세팅",
    desc: "서브 페이지 구현, 문의·경량 관리자 연동, 모바일·태블릿 최적화 및 검색 구조화를 완료합니다.",
  },
  {
    step: "05",
    title: "최종 검수 및 오픈 이관",
    desc: "고객사 명의 도메인·SSL 연결, 서치콘솔/어드바이저 등록, 운영 가이드 PDF 전달 후 오픈합니다.",
  },
];

export const CLIENT_PREP_ITEMS = [
  "사업자등록증 (전자세금계산서 발행용) 및 로고 원본 (AI / SVG / 고해상도 PNG)",
  "브랜드·진료·서비스 소개 텍스트 및 핵심 강점 정리 자료",
  "보유 사진·영상 자료 (미보유 시 기본 스톡 또는 커스텀 비주얼 가이드 협의)",
  "지향하는 분위기의 레퍼런스 사이트 URL 1~3개",
];

export const GUARANTEE_CONTENT = {
  backdrop: "/media/trust-backdrop.png",
  eyebrow: "100% REFUND GUARANTEE BEFORE FIRST SIGN-OFF",
  title: "1차 라이브 웹 시안을 직접 보고 결정하세요.",
  subtitle:
    "실제 브라우저에서 동작하는 테스트 URL로 검수하며, 1차 시안 확정 전 취소 요청 시 100% 환불을 보장합니다.",
};

export const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "1차 시안 검수와 100% 환불 보장은 어떻게 적용되나요?",
    answers: [
      "일레브웹은 포토샵 JPG 시안 대신 실제 PC·모바일 브라우저에서 스크롤하고 클릭해 볼 수 있는 테스트 URL로 1차 시안을 전달합니다.",
      "1차 시안을 확인하신 뒤 방향이 맞지 않아 확정 전 취소를 요청하시면 결제 금액을 100% 환불해 드립니다.",
    ],
  },
  {
    id: "faq-2",
    question: "아임웹·카페24 같은 임대형 빌더와 무엇이 다르며 월 관리비가 있나요?",
    answers: [
      "임대형 빌더는 매월 구독료가 발생하고 플랫폼 종속 및 기능 제약이 따릅니다. 일레브웹은 소스코드·도메인·서버 소유권을 100% 고객사에 귀속시킵니다.",
      "숨겨진 월 관리비는 없으며, 도메인·서버 호스팅 실비만 고객사 명의로 투명하게 직접 결제합니다.",
    ],
  },
  {
    id: "faq-3",
    question: "패키지 가격에 부가세와 세금계산서 발행이 포함되나요?",
    answers: [
      "안내된 런칭 특가(STANDARD 275만 / DELUXE 396만 / PREMIUM 649만~)는 부가가치세(VAT) 포함 금액이며, 초기 5건 포트폴리오 공개 동의 기준입니다.",
      "일반과세자 사업자로 전자세금계산서 100% 발행 및 정부 지원사업·바우처 증빙 서류를 지원합니다.",
    ],
  },
  {
    id: "faq-4",
    question: "오픈 후 유지보수와 무상 A/S 기간은 어떻게 되나요?",
    answers: [
      "오픈 후 6개월간 제작 오류 기준 무상 A/S를 기본 제공합니다.",
      "DELUXE 이상 패키지에는 별도 관리비 없는 경량 관리자 페이지(CMS)와 운영 가이드 PDF가 포함되어 텍스트·이미지·게시물을 직접 수정하실 수 있습니다.",
    ],
  },
  {
    id: "faq-5",
    question: "병·의원 및 전문직 홈페이지의 법적 기준과 SEO/GEO도 반영되나요?",
    answers: [
      "네. 의료법 제56조 광고 주의 기준과 개인정보·민감정보(건강정보) 분리 동의 UI를 기본 설계에 반영합니다.",
      "또한 JSON-LD 구조화 데이터, 시맨틱 마크업, 네이버 서치어드바이저·구글 서치콘솔 등록까지 기본으로 지원합니다.",
    ],
  },
];

export const INDUSTRY_OPTIONS = [
  "병·의원 / 클리닉",
  "법무·세무·회계 전문직",
  "인테리어·건축",
  "B2B 기업·브랜드",
  "기타 업종",
];

export const PLAN_OPTIONS = [
  "STANDARD — 브랜드 소개형 (275만원)",
  "DELUXE — 관리자 연동형 ★추천 (396만원)",
  "PREMIUM — 맞춤 기능·확장형 (649만원~)",
  "상담 후 패키지 추천 요청",
];
