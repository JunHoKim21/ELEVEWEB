"use client";

import { WHY_CARDS } from "@/data/siteContent";

interface WhySectionProps {
  scale: number;
  radiusPx: number;
  pinned: boolean;
}

export default function WhySection({
  scale,
  radiusPx,
  pinned,
}: WhySectionProps) {
  return (
    <section
      aria-labelledby="why-heading"
      className={`ev_reveal_layer ev_why${pinned ? " is-pinned" : ""}`}
      data-ev-theme="dark"
      id="why-section"
    >
      <div
        className="ev_reveal_card"
        style={{
          transform: `scale(${scale})`,
          borderRadius: `${radiusPx}px`,
        }}
      >
        <div className="ev_container">
          <div className="ev_why_layout">
            <div className="ev_why_left">
              <div>
                <p className="ev_kicker">WHY ELEVEWEB</p>
                <div className="ev_why_title" aria-hidden="true">
                  <span>WHY</span>
                  <span>ELEVEWEB</span>
                  IS DIFFERENT
                </div>
              </div>

              <h2 className="ev_why_sub" id="why-heading">
                <strong>일레브웹</strong>이 신뢰와 전환을 만드는 4가지 기준
              </h2>
            </div>

            <div className="ev_why_right">
              <div className="ev_why_grid">
                {WHY_CARDS.map((card) => (
                  <article key={card.num} className="ev_why_card">
                    <span className="ev_why_num">{card.num}</span>
                    <div>
                      <h3>{card.title}</h3>
                      <p>{card.desc}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
