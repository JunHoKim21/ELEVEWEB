# ELEVEWEB

웹 제작 스튜디오 **일레브웹(ELEVEWEB)** 홈페이지와 포트폴리오 사이트 3종을 모은 저장소입니다.

| 폴더 | 사이트 | 업종 |
| --- | --- | --- |
| `homepage/` | ELEVEWEB 공식 홈페이지 | 웹 제작 스튜디오 |
| `베르노아피부과/` | VERNOA Dermatology | 피부과 |
| `세무법인선규/` | SEONGYU Tax Partners | 세무법인 |
| `인테리어/` | Studio TERON | 인테리어 |

> 포트폴리오 3종은 제작 시연용 **가상 브랜드**입니다. 상호·주소·연락처·의료진·금액은 모두 창작된 정보입니다.

## 기술 스택
Next.js 15 (App Router) · React 19 · TypeScript

## 로컬 실행
```bash
cd 베르노아피부과   # 실행할 사이트 폴더
npm install
npm run dev
```

## 배포
Vercel에서 사이트별로 프로젝트를 만들고 **Root Directory**를 해당 폴더로 지정합니다.

**포트폴리오 사이트**

| 환경변수 | 설명 |
| --- | --- |
| `SITE_URL` | 배포 도메인 (canonical · sitemap · OG 경로) |
| `ALLOW_INDEX` | `true`일 때만 검색 색인 허용 (기본값: noindex) |

**홈페이지 (`homepage/`)**

| 환경변수 | 설명 |
| --- | --- |
| `RESEND_API_KEY` | 견적 문의 메일 발송용 Resend API 키 (필수) |
| `INQUIRY_TO_EMAIL` | 문의 수신 주소 (선택, 기본값: 대표 이메일) |
| `INQUIRY_FROM_EMAIL` | 발신 주소 (선택, 도메인 인증 후 지정) |

## 기타 폴더
`docs/` 기획·운영 문서 · `brand/` 로고·브랜드 가이드 · `img/` 원본 이미지 · `포트폴리오 사이트 회사정보/` 가상 브랜드 기획서
