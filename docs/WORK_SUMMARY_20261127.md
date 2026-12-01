# 일레브웹(ELEVEWEB) 홈페이지 작업 정리 (2026-11-27)

## 1. 작업 개요
- **레퍼런스 기반 비교 시안 1차 구축**: `https://aitech.soijeong.com/` 레퍼런스 구조와 인터랙션을 참고하여 `C:\jun\일레브웹\hompage-soijeong` 프로젝트 구축 완료
- **회사 정보 마스터 문서화**: 공식 사업자 정보, 브랜드 가이드, 패키지 단가, 보유 에셋 경로를 단일 기준 문서로 통합 저장
- **비교 시안 2차 준비**: `https://homepagekorea.com/`을 REA(`reverse-engineer-anything`)로 분석해 새 대화에서 바로 재구축할 수 있는 프롬프트 작성

---

## 2. `hompage-soijeong` 구축 및 개선 내역

### 기술 스택 및 기본 구성
- **경로**: `C:\jun\일레브웹\hompage-soijeong`
- **스택**: Next.js 15 (`15.5.29`), Tailwind CSS v4, TypeScript, `gsap`, `lenis`, `swiper`, `lucide-react`
- **API 라우트**: `POST /api/inquiry` 견적/상담 문의 엔드포인트 구현

### 주요 개선 사항
1. **브랜드 정체성 및 컬러 교정**
   - 영문 브랜드 표기 공식화 (`ELEVEWEB`, 오타 `elevweb` 제거)
   - 기존 베이지/샌드(`#D6C7B2`) 톤을 제거하고 공식 컬러 시스템(`#141518` 딥 차콜, `#1B365D` 딥 네이비, `#FFFFFF`/`#FAFAF8`, `#E8EEF5` 쿨 실버) 적용
   - `C:\jun\일레브웹\brand\`의 공식 SVG 로고(`eleveweb-logo-dark.svg`, `eleveweb-logo-light.svg`) 및 파비콘(`icon.svg`) 적용
2. **전용 미디어 & R&D 에셋 반영**
   - `C:\jun\일레브웹\img\homepage\`의 8종 전용 에셋(`hero-bg.mp4`, `hero-poster.png`, `standard-card-1~3.png`, `trust-backdrop.png`, `process-workflow.png`, `process-qa.png`)을 `public/media/`로 복사하여 적용
   - R&D 컨셉 포트폴리오 2종(`case-trust.png`, `case-premium.png`)을 `public/images/`에 배치하고 `CONCEPT / R&D` 표기 원칙 준수
3. **레퍼런스 인터랙션 구현 및 섹션 다이어트**
   - 스크롤 연동 모션(GSAP/Lenis) 및 카드 슬라이드(Swiper), 1→3 카드 분할 전환 등 핵심 인터랙션 재현
   - 과도했던 텍스트·섹션 밀도를 10개 핵심 섹션 중심으로 정리
   - `opacity: 0` 고착 트랩 및 전체 화면 캡처를 가리는 배경 오버레이 이슈 회피
4. **빌드 검증 결과**
   - `npm run typecheck && npm run lint && npm run build` 실행 결과 종료 코드 `0` 확인 (`tsc --noEmit` 오류 없음, `next lint` 경고/오류 없음, `next build` 정상 빌드)

---

## 3. 산출물 및 기준 문서

| 구분 | 경로 | 설명 |
| --- | --- | --- |
| **1차 비교 시안** | `C:\jun\일레브웹\hompage-soijeong` | `aitech.soijeong.com` 레퍼런스 기반 Next.js 15 사이트 |
| **회사 정보 마스터** | `C:\jun\일레브웹\docs\ELEVEWEB_COMPANY_MASTER.md` | 사업자 정보, 브랜드 컬러/폰트, 4대 차별점, 스튜디오 패키지 단가(275만/396만/649만~), 프로세스, 에셋 인벤토리 통합본 |
| **작업 정리 문서** | `C:\jun\일레브웹\docs\WORK_SUMMARY_20261127.md` | 금일 작업 내역 및 다음 단계 정리 (본 문서) |

---

## 4. 다음 단계 (비교 시안 2차)
- 새 대화 창에서 [ELEVEWEB_COMPANY_MASTER.md](file:///c:/jun/일레브웹/docs/ELEVEWEB_COMPANY_MASTER.md)를 기준으로 `reverse-engineer-anything` (REA)을 사용해 `https://homepagekorea.com/`의 레이아웃·그리드·인터랙션을 분석
- 기존 폴더(`hompage`, `hompage-soijeong`, `exp-*`)는 보존한 채 별도 신규 폴더에 비교용 2차 홈페이지 구축 진행
