"use client";

import { Check } from "lucide-react";
import { RD_PORTFOLIO_ITEMS } from "@/data/siteContent";

interface PortfolioSectionProps {
  scale: number;
  radiusPx: number;
  pinned: boolean;
}

export default function PortfolioSection({
  scale,
  radiusPx,
  pinned,
}: PortfolioSectionProps) {
  return (
    <section
      aria-labelledby="portfolio-heading"
      className={`ev_reveal_layer ev_portfolio${pinned ? " is-pinned" : ""}`}
      data-ev-theme="light"
      id="portfolio-section"
    >
      <div
        className="ev_reveal_card"
        style={{
          transform: `scale(${scale})`,
          borderRadius: `${radiusPx}px`,
        }}
      >
        <div className="ev_container">
          <div className="ev_portfolio_top">
            <div>
              <p className="ev_kicker" style={{ color: "var(--ev-navy)" }}>
                CONCEPT / R&amp;D ARCHIVE
              </p>
              <h2 className="ev_portfolio_title" id="portfolio-heading">
                <span>DESIGNED FOR TRUST</span>
                R&amp;D SHOWCASE
              </h2>
            </div>
            <p className="ev_portfolio_note">
              아래 시안은 고객 수주 사례가 아닌 일레브웹 자체 설계{" "}
              <strong>CONCEPT / R&amp;D</strong> 작업물입니다. 병·의원 및
              프리미엄 브랜드의 정보 계층과 법적 컴플라이언스 기준을 미리
              확인하실 수 있습니다.
            </p>
          </div>

          <div className="ev_rd_grid">
            {RD_PORTFOLIO_ITEMS.map((item) => (
              <article key={item.id} className="ev_rd_card">
                <div className="ev_rd_media">
                  <span className="ev_rd_badge">{item.badge}</span>
                  <img
                    src={item.image}
                    alt={`${item.title} (${item.badge})`}
                    loading="eager"
                    decoding="async"
                  />
                </div>

                <div className="ev_rd_body">
                  <span className="ev_rd_type">{item.conceptType}</span>
                  <h3>{item.title}</h3>
                  <p className="ev_rd_summary">{item.summary}</p>
                  <ul className="ev_rd_points">
                    {item.points.map((pt) => (
                      <li key={pt}>
                        <Check size={16} />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
