"use client";

import { useEffect, useRef } from "react";
import {
  COMMON_INCLUDED_ITEMS,
  MARQUEE_ITEMS,
  STANDARD_CARDS,
} from "@/data/siteContent";

export default function StandardsSection() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let rafId = 0;
    let posX = 0;

    const tick = () => {
      const halfWidth = track.scrollWidth / 2;
      if (halfWidth > 0) {
        posX -= 0.65;
        if (posX <= -halfWidth) posX = 0;
        track.style.transform = `translate3d(${posX}px, 0, 0)`;
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const repeated = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <section
      aria-labelledby="standards-heading"
      className="ev_standards"
      data-ev-theme="light"
      id="standards-section"
    >
      <div className="ev_marquee_wrap" aria-hidden="true">
        <div className="ev_marquee_track" ref={trackRef}>
          {repeated.map((text, idx) => (
            <div key={`${text}-${idx}`} className="ev_marquee_item">
              <span>{text}</span>
              <span className="ev_marquee_dot" />
            </div>
          ))}
        </div>
      </div>

      <div className="ev_arch_inner">
        <div className="ev_bg_round" aria-hidden="true" />

        <div className="ev_container ev_standards_content">
          <div className="ev_section_head_center">
            <h2 className="ev_display_title" id="standards-heading">
              <span>ELEVEWEB</span> STANDARDS
            </h2>
            <p className="ev_section_lead">
              템플릿 찍어내기나 재하청 없이,{" "}
              <strong>제작 책임자가 직접 기획·디자인·개발</strong>하고{" "}
              <strong>실제 라이브 웹 검수와 100% 독립 소유권</strong>을
              기준으로 구축합니다.
            </p>
          </div>

          <div className="ev_standard_grid">
            {STANDARD_CARDS.map((card) => (
              <article key={card.index} className="ev_standard_card">
                <div className="ev_standard_media">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="eager"
                    decoding="async"
                  />
                </div>
                <div className="ev_standard_body">
                  <span className="ev_standard_meta">
                    {card.index} / {card.tag}
                  </span>
                  <h3>{card.title}</h3>
                  <p>{card.desc}</p>
                </div>
              </article>
            ))}
          </div>

          <div className="ev_included_strip">
            <div className="ev_included_header">
              <h3>전 패키지 공통 기본 제공 항목</h3>
              <span>추가 옵션 강요 없이 오픈에 필요한 핵심 항목을 기본 탑재합니다.</span>
            </div>

            <div className="ev_included_grid">
              {COMMON_INCLUDED_ITEMS.map((item) => (
                <div key={item.num} className="ev_included_cell">
                  <span className="ev_included_num">{item.num}</span>
                  <strong>{item.title}</strong>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
