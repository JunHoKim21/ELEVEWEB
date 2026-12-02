export const COMPANY_INFO = {
  brandKo: "일레브웹",
  brandEn: "ELEVEWEB",
  ceo: "김준호",
  bizNo: "449-14-03005",
  email: "elevewebpage@gmail.com",
  operationMode: "100% 비대면 온라인 스튜디오 (전국 지원)",
  taxInfo: "일반과세자 · 전자세금계산서 100% 발행 · 지원사업 증빙 서류 발급",
  responseSla: "영업일 기준 24시간 내 제작 책임자 직접 회신",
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
  srTitle: "하청 없는 직접 제작 웹 스튜디오 일레브웹(ELEVEWEB)",
  eyebrowBefore: "하청 없는 직접 제작 · ",
  eyebrowStrong: "라이브 웹 1차 검수",
  eyebrowAfter: " 스튜디오",
  displayLine1: "WEB STUDIO",
  displayLine2: "ELEVEWEB",
  subtitle:
    "신뢰도와 문의 전환율이 핵심인 병·의원, 법무·세무 전문직, 인테리어·건축, B2B 브랜드를 위해 100% 독립 소유권 웹사이트를 구축합니다.",
  poster: "/media/hero-poster.webp",
  videoMp4: "/media/hero-bg.mp4",
};

export const MARQUEE_ITEMS = [
  "병·의원 전문 웹 구축",
  "법무·세무 전문직 스튜디오",
  "인테리어·건축 포트폴리오",
  "B2B 브랜드 리뉴얼",
  "외주 하청 없는 직접 제작",
  "라이브 웹 1차 검수 · 단계별 투명 정산",
  "임대형 종속 없는 100% 독립 소유권",
  "의료광고 가이드라인 반영 · 개인정보 분리 동의",
  "SEO · AI 검색(GEO) 기본 탑재",
  "오픈 후 6개월 무상 하자보수",
];

export const STANDARD_CARDS = [
  {
    index: "01",
    tag: "DIRECT EXECUTION",
    title: "외주 하청 없는 직접 제작",
    desc: "기획부터 개발까지 제작 책임자가 하청 없이 직접 수행해 커뮤니케이션 왜곡과 품질 편차를 차단합니다.",
    image: "/media/standard-card-1.webp",
  },
  {
    index: "02",
    tag: "LIVE WEB REVIEW",
    title: "정적 JPG 대신 '라이브 웹' 1차 검수",
    desc: "실제 PC·모바일 브라우저 테스트 URL로 1차 시안을 직접 확인하고 결정하며, 단계별 정산 기준을 계약서에 명시합니다.",
    image: "/media/standard-card-2.webp",
  },
  {
    index: "03",
    tag: "100% OWNERSHIP",
    title: "임대형 종속 없는 독립 소유권 & 경량 CMS",
    desc: "월 구독료나 기능 제약 없이 소스·도메인·서버 소유권을 100% 귀속시키며, 표준 기술 기반이라 어떤 개발자든 이어서 관리할 수 있습니다.",
    image: "/media/standard-card-3.webp",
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
    title: "6개월 무상 하자보수",
    desc: "제작 오류 6개월 무상 수정 + 오픈 후 1개월 콘텐츠 교체 지원으로 안정적인 초기 운영",
  },
];

export const WHY_CARDS = [
  {
    num: "01",
    title: "제작 책임자와 직접 소통",
    desc: "영업 담당이나 PM을 거치지 않고, 기획부터 개발까지 책임지는 제작자와 직접 소통하며 재하청 없이 구현합니다.",
  },
  {
    num: "02",
    title: "라이브 웹 1차 검수 & 투명 정산",
    desc: "정적 시안 이미지 대신 실제 구동되는 테스트 URL로 검수하며, 제작사 귀책 시 미완료분을 환불하는 단계별 정산 기준을 적용합니다.",
  },
  {
    num: "03",
    title: "100% 독립 소유권 & 경량 관리자",
    desc: "아임웹·카페24 등 임대형 월 구독료와 종속성을 없애 3년 관점 이중 지출을 막고 경량 CMS를 제공합니다.",
  },
  {
    num: "04",
    title: "업종별 가이드라인 반영 & GEO 기본 탑재",
    desc: "의료광고 가이드라인을 반영한 정보 구조와 개인정보·민감정보 분리 동의 UI, AI 검색(GEO) 구조화 데이터를 기본 설계합니다.",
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
      "비급여 진료비용 고지 · 의료광고 가이드라인 반영 구조",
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
    launchPrice: "2,750,000원",
    duration: "약 3주",
    pages: "5~7P",
    revisions: "수정 2회 (취합 기준)",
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
    launchPrice: "3,960,000원",
    duration: "약 4~5주",
    pages: "10P",
    revisions: "수정 3회 (취합 기준)",
    highlights: [
      "STANDARD 전체 포함",
      "별도 월 관리비 없는 경량 관리자 페이지(CMS)",
      "게시판·포트폴리오·공지/문의 내역 직접 관리",
      "업종별 가이드라인 반영 · 분리 동의 UI 기본 설계",
    ],
  },
  {
    id: "premium",
    tier: "PREMIUM",
    subtitle: "맞춤 기능·확장형",
    launchPrice: "6,490,000원~",
    duration: "약 6~8주",
    pages: "15P+",
    revisions: "수정 5회 (취합 기준)",
    highlights: [
      "DELUXE 전체 포함",
      "다국어·예약·외부 API 연동 등 전용 맞춤 기능",
      "복합 콘텐츠 아키텍처 및 고도화 인터랙션 설계",
      "제작 책임자 밀착 QA 및 초기 안정화 지원",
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
    desc: "정적 이미지가 아닌 실제 PC·모바일 테스트 URL로 검수하고, 전체 톤과 레이아웃 방향을 이 단계에서 확정합니다.",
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
  backdrop: "/media/trust-backdrop.webp",
  eyebrow: "SEE IT LIVE BEFORE YOU DECIDE",
  title: "1차 라이브 웹 시안을 직접 보고 결정하세요.",
  subtitle:
    "실제 브라우저에서 동작하는 테스트 URL로 검수합니다. 단계별 정산 기준을 계약서에 투명하게 명시하며, 제작사 귀책 시 미완료분을 환불해 드립니다.",
};

export const FAQ_ITEMS = [
  {
    id: "faq-1",
    question: "1차 시안 검수와 결제·환불은 어떻게 진행되나요?",
    answers: [
      "일레브웹은 포토샵 JPG 시안 대신 실제 PC·모바일 브라우저에서 스크롤하고 클릭해 볼 수 있는 테스트 URL로 1차 시안을 전달합니다.",
      "결제는 착수금 30% · 1차 시안 확정 시 40% · 오픈 전 최종 검수 후 30%로 나누어 진행하며, 취소 시점별 정산 기준은 계약서에 명시합니다.",
      "합의한 일정보다 2주 이상 지연되는 등 제작사 귀책으로 계약이 해지되면, 받은 금액 중 미완료분을 환불하고 완성된 소스를 인도해 드립니다.",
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
      "안내된 런칭가(STANDARD 275만 / DELUXE 396만 / PREMIUM 649만~)는 부가가치세(VAT) 포함 금액이며, 초기 5건 포트폴리오 공개 동의 기준입니다.",
      "일반과세자 사업자로 전자세금계산서를 100% 발행하며, 정부 지원사업 신청에 필요한 견적서 · 계약서 등 증빙 서류를 발급해 드립니다.",
    ],
  },
  {
    id: "faq-4",
    question: "오픈 후 무상 하자보수와 유지보수 범위는 어떻게 되나요?",
    answers: [
      "오픈 후 6개월간 제작 오류(깨짐 · 기능 오작동)를 무상으로 수정하며, 오픈 후 1개월간은 텍스트 · 이미지 단순 교체도 지원합니다.",
      "디자인 변경, 페이지 · 기능 추가, 이후의 콘텐츠 교체는 하자보수에 포함되지 않으며, 필요 시 월 유지보수 플랜(상담 후 안내)으로 지원합니다.",
      "DELUXE 이상 패키지에는 별도 관리비 없는 경량 관리자 페이지(CMS)와 운영 가이드 PDF가 포함되어 텍스트·이미지·게시물을 직접 수정하실 수 있습니다.",
    ],
  },
  {
    id: "faq-5",
    question: "병·의원 및 전문직 홈페이지의 법적 기준과 SEO/GEO도 반영되나요?",
    answers: [
      "네. 의료광고 가이드라인을 반영한 정보 구조와 개인정보·민감정보(건강정보) 분리 동의 UI를 기본 설계에 반영합니다. 최종 광고 문구의 법적 검토 책임은 의뢰 기관에 있습니다.",
      "또한 JSON-LD 구조화 데이터, 시맨틱 마크업, 네이버 서치어드바이저·구글 서치콘솔 등록까지 기본으로 지원합니다.",
    ],
  },
  {
    id: "faq-6",
    question: "수정은 어떻게 진행되나요?",
    answers: [
      "수정 요청을 한 번에 모아 전달해 주시면 1회로 진행합니다. 문구 · 이미지 · 색상 · 배치 조정은 패키지 수정 횟수 안에서 무상이며, 제작 오류 수정은 횟수에 포함되지 않습니다.",
      "1차 시안 확정 후 디자인 방향 변경이나 페이지 · 기능 추가는 별도 견적으로 안내해 드립니다.",
    ],
  },
  {
    id: "faq-7",
    question: "누가 제작하나요?",
    answers: [
      "10년 이상 웹 개발 경력의 제작 책임자가 기획 · 디자인 · 개발을 하청 없이 직접 진행하며, 진행 상황은 테스트 URL로 언제든 확인하실 수 있습니다.",
      "표준 기술(Next.js) 기반으로 제작하고 소스와 계정을 100% 이관해 드리므로, 오픈 이후에도 어떤 개발자든 이어서 관리할 수 있습니다.",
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
