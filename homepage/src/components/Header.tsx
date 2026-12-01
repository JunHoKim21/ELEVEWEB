"use client";

import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, HEADER_NAV } from "@/data/siteContent";

interface HeaderProps {
  headerTheme: "light" | "dark";
}

export default function Header({ headerTheme }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    if (mobileOpen) {
      html.classList.add("ev_scroll_lock");
      body.classList.add("ev_scroll_lock");
    } else {
      html.classList.remove("ev_scroll_lock");
      body.classList.remove("ev_scroll_lock");
    }
    return () => {
      html.classList.remove("ev_scroll_lock");
      body.classList.remove("ev_scroll_lock");
    };
  }, [mobileOpen]);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 767) setMobileOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  const isDarkHeader = headerTheme === "dark";
  const logoSrc = isDarkHeader
    ? "/brand/eleveweb-logo-light.svg"
    : "/brand/eleveweb-logo-dark.svg";

  return (
    <>
      <header
        className={`ev_header ${isDarkHeader ? "bg_black" : "bg_white"}`}
      >
        <div className="ev_header_bar">
          <a
            href="#ev-hero"
            className="ev_logo"
            aria-label="일레브웹(ELEVEWEB) 홈으로 이동"
            onClick={() => setMobileOpen(false)}
          >
            <img src={logoSrc} alt="ELEVEWEB" height={22} />
          </a>

          <nav aria-label="주 메뉴" className="ev_nav">
            {HEADER_NAV.map((item) => (
              <a key={item.label} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <div className="ev_header_actions">
            <a href="#contact-section" className="ev_header_cta">
              견적 문의하기
            </a>
          </div>

          <button
            type="button"
            className="ev_mobile_btn"
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "메뉴 닫기" : "메뉴 열기"}
            onClick={() => setMobileOpen((prev) => !prev)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </header>

      <div
        className={`ev_mobile_drawer${mobileOpen ? " open" : ""}`}
        aria-hidden={!mobileOpen}
      >
        <div className="ev_mobile_links">
          {HEADER_NAV.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => setMobileOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </div>
        <div className="ev_mobile_ctas">
          <a
            href="#contact-section"
            className="ev_btn_primary"
            onClick={() => setMobileOpen(false)}
          >
            견적 문의하기
          </a>
          <a
            href={COMPANY_INFO.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ev_btn_ghost"
            onClick={() => setMobileOpen(false)}
          >
            카카오톡 1:1 상담
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </>
  );
}
