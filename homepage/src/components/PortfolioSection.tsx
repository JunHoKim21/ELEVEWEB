"use client";

import { ArrowUpRight, Check } from "lucide-react";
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
              아래 사이트는 고객 수주 사례가 아닌 일레브웹 자체 설계{" "}
              <strong>CONCEPT / R&amp;D</strong> 작업물입니다. 정적 시안이 아닌
              실제 동작하는 라이브 웹으로, 병·의원 · 전문직 · 인테리어 업종의
              정보 구조와 상담 전환 흐름을 직접 체험해 보실 수 있습니다.
            </p>
          </div>

          <div className="ev_rd_grid">
            {RD_PORTFOLIO_ITEMS.map((item) => (
              <a
                key={item.id}
                className="ev_rd_card"
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${item.title} 라이브 사이트 새 창으로 보기`}
              >
                <div className="ev_rd_media">
                  <span className="ev_rd_badge">{item.badge}</span>
                  <img
                    src={item.image}
                    alt={`${item.title} (${item.badge})`}
                    loading="lazy"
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
                  <span className="ev_rd_link">
                    라이브 사이트 보기
                    <ArrowUpRight size={16} aria-hidden="true" />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
