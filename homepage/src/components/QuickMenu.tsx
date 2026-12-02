"use client";

import { useEffect, useState } from "react";
import {
  ArrowUp,
  FileText,
  Layers,
  MessageCircle,
  Send,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/siteContent";

export default function QuickMenu() {
  const [hideBar, setHideBar] = useState(false);

  // 견적 문의 폼이 화면에 보이면 하단 고정 바를 숨겨 입력을 가리지 않는다
  useEffect(() => {
    const target = document.getElementById("contact-section");
    if (!target) return;
    const io = new IntersectionObserver(
      ([entry]) => setHideBar(entry.isIntersecting),
      { threshold: 0.05 }
    );
    io.observe(target);
    return () => io.disconnect();
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
    <aside aria-label="빠른 메뉴" className="ev_quick">
      <ul className="ev_quick_list">
        <li>
          <a
            href="#package-section"
            className="ev_quick_link"
          >
            <Layers size={18} />
            <span>패키지 단가</span>
          </a>
        </li>
        <li>
          <a
            href="#process-section"
            className="ev_quick_link"
          >
            <FileText size={18} />
            <span>제작 절차</span>
          </a>
        </li>
        <li>
          <a
            href={COMPANY_INFO.kakaoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ev_quick_link"
          >
            <MessageCircle size={18} />
            <span>카톡 상담</span>
          </a>
        </li>
        <li>
          <a
            href="#contact-section"
            className="ev_quick_link"
          >
            <Send size={18} />
            <span>견적 문의</span>
          </a>
        </li>
        <li>
          <button
            type="button"
            className="ev_quick_top"
            aria-label="페이지 맨 위로 이동"
            onClick={scrollToTop}
          >
            <ArrowUp size={14} />
            <span>TOP</span>
          </button>
        </li>
      </ul>
    </aside>

    <nav
      aria-label="빠른 상담"
      className={`ev_mobile_cta${hideBar ? " is-hidden" : ""}`}
    >
      <a
        href={COMPANY_INFO.kakaoUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="ev_mobile_cta_kakao"
      >
        <MessageCircle size={18} />
        <span>카톡 상담</span>
      </a>
      <a href="#contact-section" className="ev_mobile_cta_form">
        <Send size={18} />
        <span>견적 문의</span>
      </a>
    </nav>
    </>
  );
}
