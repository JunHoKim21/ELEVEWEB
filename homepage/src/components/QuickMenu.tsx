"use client";

import { useState } from "react";
import {
  ArrowUp,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  MessageCircle,
  Send,
} from "lucide-react";
import { COMPANY_INFO } from "@/data/siteContent";

export default function QuickMenu() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <aside
      aria-label="빠른 메뉴"
      className={`ev_quick${mobileOpen ? " open" : ""}`}
    >
      <ul className="ev_quick_list">
        <li>
          <a
            href="#package-section"
            className="ev_quick_link"
            onClick={() => setMobileOpen(false)}
          >
            <Layers size={18} />
            <span>패키지 단가</span>
          </a>
        </li>
        <li>
          <a
            href="#process-section"
            className="ev_quick_link"
            onClick={() => setMobileOpen(false)}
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
            onClick={() => setMobileOpen(false)}
          >
            <MessageCircle size={18} />
            <span>카톡 상담</span>
          </a>
        </li>
        <li>
          <a
            href="#contact-section"
            className="ev_quick_link"
            onClick={() => setMobileOpen(false)}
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

      <button
        type="button"
        className="ev_quick_toggle"
        aria-label={mobileOpen ? "빠른 메뉴 닫기" : "빠른 메뉴 열기"}
        onClick={() => setMobileOpen((prev) => !prev)}
      >
        {mobileOpen ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
      </button>
    </aside>
  );
}
