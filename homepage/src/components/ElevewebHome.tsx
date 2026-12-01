"use client";

import { useEffect, useState } from "react";
import Header from "./Header";
import HeroSection from "./HeroSection";
import QuickMenu from "./QuickMenu";
import StandardsSection from "./StandardsSection";
import WhySection from "./WhySection";
import PortfolioSection from "./PortfolioSection";
import PackageProcessSection from "./PackageProcessSection";
import GuaranteeSection from "./GuaranteeSection";
import ContactFaqSection from "./ContactFaqSection";
import Footer from "./Footer";
import PrivacyModal from "./PrivacyModal";

type Theme = "light" | "dark";

interface RevealFrame {
  scale: number;
  radiusPx: number;
  pinned: boolean;
}

const SETTLED_FRAME: RevealFrame = { scale: 1, radiusPx: 0, pinned: false };

/** How much smaller the card is when it first enters (0.08 → 92% size). */
const CARD_SHRINK = 0.12;
/** Corner radius (px) of the card when it first enters. */
const CARD_RADIUS_PX = 40;
/** Viewport share over which the hero dims once the next layer arrives. */
const HERO_DIM_SPAN = 0.55;

const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
const smoothstep = (t: number) => t * t * (3 - 2 * t);

/** Theme of the section currently sitting under the floating header. */
function readThemeUnderHeader(): Theme {
  const header = document.querySelector<HTMLElement>(".ev_header");
  const probeY = header ? header.offsetHeight / 2 : 50;
  const hits = Array.from(
    document.querySelectorAll<HTMLElement>("section[data-ev-theme]")
  ).filter((el) => {
    const { top, bottom } = el.getBoundingClientRect();
    return top <= probeY && bottom >= probeY;
  });
  // In the layered stack the later section paints on top, so it wins.
  const topmost = hits[hits.length - 1];
  return topmost?.dataset.evTheme === "light" ? "light" : "dark";
}

/**
 * Card layer expansion, driven by where its top edge sits in the viewport:
 * a smaller rounded card near the bottom, opening to full-bleed square
 * corners by the time the edge reaches the top 10% of the screen.
 */
function readRevealFrame(
  el: HTMLElement | null,
  viewportH: number,
  allowMotion: boolean
): RevealFrame {
  if (!el) return SETTLED_FRAME;
  const edge = el.getBoundingClientRect().top;
  const pinned = edge <= 1;
  if (!allowMotion) return { ...SETTLED_FRAME, pinned };

  const remaining = smoothstep(
    clamp01((edge - viewportH * 0.1) / (viewportH * 0.9))
  );
  return {
    scale: 1 - CARD_SHRINK * remaining,
    radiusPx: CARD_RADIUS_PX * remaining,
    pinned,
  };
}

export default function ElevewebHome() {
  const [headerTheme, setHeaderTheme] = useState<Theme>("dark");
  const [heroSettled, setHeroSettled] = useState(false);
  const [heroDim, setHeroDim] = useState(0);
  const [whyReveal, setWhyReveal] = useState<RevealFrame>(SETTLED_FRAME);
  const [portfolioReveal, setPortfolioReveal] = useState<RevealFrame>(SETTLED_FRAME);
  const [selectedPlan, setSelectedPlan] = useState("");
  const [privacyOpen, setPrivacyOpen] = useState(false);

  useEffect(() => {
    const reduceMotionQuery = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let frame = 0;

    const sync = () => {
      const viewportH = window.innerHeight;
      const allowMotion =
        window.innerWidth >= 768 && !reduceMotionQuery.matches;

      setHeaderTheme(readThemeUnderHeader());

      const hero = document.getElementById("ev-hero");
      if (hero) {
        setHeroSettled(hero.getBoundingClientRect().bottom <= viewportH);
      }

      const standards = document.getElementById("standards-section");
      if (standards) {
        const overlap = viewportH - standards.getBoundingClientRect().top;
        setHeroDim(clamp01(overlap / (viewportH * HERO_DIM_SPAN)));
      }

      setWhyReveal(
        readRevealFrame(document.getElementById("why-section"), viewportH, allowMotion)
      );
      setPortfolioReveal(
        readRevealFrame(
          document.getElementById("portfolio-section"),
          viewportH,
          allowMotion
        )
      );
    };

    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(sync);
    };

    sync();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <>
      <div className="ev_skip_link">
        <a href="#ev-main">본문 바로가기</a>
      </div>

      <Header headerTheme={headerTheme} />

      <div id="ev-main">
        <main>
          <PrivacyModal
            open={privacyOpen}
            onClose={() => setPrivacyOpen(false)}
          />

          <HeroSection heroSettled={heroSettled} fadeProgress={heroDim} />

          <QuickMenu />

          <div className="ev_stack">
            <StandardsSection />
            <WhySection
              scale={whyReveal.scale}
              radiusPx={whyReveal.radiusPx}
              pinned={whyReveal.pinned}
            />
            <PortfolioSection
              scale={portfolioReveal.scale}
              radiusPx={portfolioReveal.radiusPx}
              pinned={portfolioReveal.pinned}
            />
          </div>

          <PackageProcessSection onSelectPlan={setSelectedPlan} />
          <GuaranteeSection />
          <ContactFaqSection
            selectedPlan={selectedPlan}
            onOpenPrivacy={() => setPrivacyOpen(true)}
          />
        </main>
      </div>

      <Footer onOpenPrivacy={() => setPrivacyOpen(true)} />
    </>
  );
}
