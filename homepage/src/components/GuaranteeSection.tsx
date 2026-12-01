"use client";

import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, GUARANTEE_CONTENT } from "@/data/siteContent";

export default function GuaranteeSection() {
  return (
    <section
      aria-labelledby="guarantee-heading"
      className="ev_guarantee"
      data-ev-theme="dark"
      id="guarantee-section"
    >
      <img
        src={GUARANTEE_CONTENT.backdrop}
        alt=""
        aria-hidden="true"
        className="ev_guarantee_bg"
        loading="eager"
        decoding="async"
      />
      <div className="ev_guarantee_inner">
        <p className="ev_kicker" style={{ color: "#9bb4d8" }}>
          {GUARANTEE_CONTENT.eyebrow}
        </p>
        <h2 id="guarantee-heading">{GUARANTEE_CONTENT.title}</h2>
        <p>{GUARANTEE_CONTENT.subtitle}</p>
        <div className="ev_guarantee_actions">
          <a href="#contact-section" className="ev_btn_primary">
            견적·일정 문의하기
            <ArrowRight size={17} />
          </a>
          <a
            href={COMPANY_INFO.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ev_btn_ghost"
          >
            카카오톡 1:1 채팅 상담
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </section>
  );
}
