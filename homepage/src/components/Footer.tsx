"use client";

import { COMPANY_INFO, HEADER_NAV } from "@/data/siteContent";

interface FooterProps {
  onOpenPrivacy: () => void;
}

export default function Footer({ onOpenPrivacy }: FooterProps) {
  return (
    <footer className="ev_footer">
      <div className="ev_container">
        <div className="ev_footer_top">
          <div className="ev_footer_brand">
            <img src="/brand/eleveweb-logo-light.svg" alt="ELEVEWEB" height={24} />
            <address className="ev_footer_info" style={{ fontStyle: "normal" }}>
              <div className="ev_footer_inline">
                <span>
                  <strong>상호</strong>
                  {COMPANY_INFO.brandKo} ({COMPANY_INFO.brandEn})
                </span>
                <span>
                  <strong>대표자</strong>
                  {COMPANY_INFO.ceo}
                </span>
                <span>
                  <strong>사업자등록번호</strong>
                  {COMPANY_INFO.bizNo}
                </span>
              </div>
              <div>
                <strong>운영 형태</strong>
                {COMPANY_INFO.operationMode}
              </div>
              <div>
                <strong>세무·증빙</strong>
                {COMPANY_INFO.taxInfo}
              </div>
              <div>
                <strong>대표 이메일</strong>
                <a href={`mailto:${COMPANY_INFO.email}`}>{COMPANY_INFO.email}</a>
              </div>
            </address>
          </div>

          <div className="ev_footer_links">
            <div className="ev_footer_col">
              <h4>NAVIGATION</h4>
              <ul>
                {HEADER_NAV.map((item) => (
                  <li key={item.label}>
                    <a href={item.href}>{item.label}</a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="ev_footer_col">
              <h4>CONTACT</h4>
              <ul>
                <li>
                  <a href="#contact-section">홈페이지 견적 문의</a>
                </li>
                <li>
                  <a
                    href={COMPANY_INFO.kakaoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    카카오톡 1:1 채팅
                  </a>
                </li>
                <li>
                  <a href={`mailto:${COMPANY_INFO.email}`}>
                    {COMPANY_INFO.email}
                  </a>
                </li>
                <li>
                  <button type="button" onClick={onOpenPrivacy}>
                    개인정보처리방침
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="ev_footer_wordmark" aria-hidden="true">
          ELEVEWEB
        </div>

        <div className="ev_footer_bottom">
          <span>{COMPANY_INFO.copyright}</span>
          <span>{COMPANY_INFO.responseSla}</span>
        </div>
      </div>
    </footer>
  );
}
