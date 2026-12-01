"use client";

import { useEffect, useRef } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, HERO_CONTENT } from "@/data/siteContent";

interface HeroSectionProps {
  heroSettled: boolean;
  fadeProgress: number;
}

export default function HeroSection({
  heroSettled,
  fadeProgress,
}: HeroSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia("(min-width: 768px)").matches) {
      video.src = HERO_CONTENT.videoMp4;
      video.load();
      video.play().catch(() => {});
    }
  }, []);

  const contentOpacity = Math.max(0.15, Math.min(1, 1 - fadeProgress * 0.85));
  const coverOpacity = Math.max(0, Math.min(0.85, fadeProgress * 0.85));

  return (
    <section
      aria-labelledby="hero-heading"
      className={`ev_hero${heroSettled ? " is-settled" : ""}`}
      data-ev-theme="dark"
      id="ev-hero"
    >
      <div className="ev_hero_frame">
        <video
          ref={videoRef}
          className="ev_hero_video"
          loop
          muted
          playsInline
          poster={HERO_CONTENT.poster}
          preload="none"
        />
        <div className="ev_hero_scrim" aria-hidden="true" />

        <div className="ev_hero_content" style={{ opacity: contentOpacity }}>
          <h1 className="ev_sr_only" id="hero-heading">
            {HERO_CONTENT.srTitle}
          </h1>
          <p className="ev_hero_eyebrow">
            {HERO_CONTENT.eyebrowBefore}
            <strong>{HERO_CONTENT.eyebrowStrong}</strong>
            {HERO_CONTENT.eyebrowAfter}
          </p>
          <div className="ev_hero_display" aria-hidden="true">
            {HERO_CONTENT.displayLine1}
            <br />
            {HERO_CONTENT.displayLine2}
          </div>

          <div className="ev_hero_bottom">
            <h2 className="ev_hero_sub">{HERO_CONTENT.subtitle}</h2>
            <div className="ev_hero_ctas">
              <a href="#contact-section" className="ev_btn_primary">
                프로젝트 문의하기
                <ArrowRight size={17} />
              </a>
              <a
                href={COMPANY_INFO.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ev_btn_ghost"
              >
                카카오톡 1:1 상담
                <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
        </div>

        <div
          aria-hidden="true"
          className="ev_hero_cover"
          style={{ opacity: coverOpacity }}
        />
      </div>
    </section>
  );
}
