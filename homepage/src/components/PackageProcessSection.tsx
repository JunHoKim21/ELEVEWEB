"use client";

import { Check } from "lucide-react";
import {
  CLIENT_PREP_ITEMS,
  PACKAGE_PLANS,
  PROCESS_STEPS,
} from "@/data/siteContent";

interface PackageProcessSectionProps {
  onSelectPlan: (planLabel: string) => void;
}

export default function PackageProcessSection({
  onSelectPlan,
}: PackageProcessSectionProps) {
  const handleChoose = (tier: string, subtitle: string, launchPrice: string) => {
    const label =
      tier === "DELUXE"
        ? `${tier} — ${subtitle} ★추천 (${launchPrice.replace(",000원", "만원")})`
        : `${tier} — ${subtitle} (${launchPrice.replace(",000원", "만원")})`;
    onSelectPlan(label);
    const contactEl = document.getElementById("contact-section");
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <section
        aria-labelledby="package-heading"
        className="ev_package"
        data-ev-theme="light"
        id="package-section"
      >
        <div className="ev_container">
          <div className="ev_split_head">
            <div>
              <p className="ev_kicker" style={{ color: "var(--ev-navy)" }}>
                STUDIO PACKAGE
              </p>
              <h2 id="package-heading">공식 런칭 패키지 안내</h2>
            </div>
            <p>
              부가가치세(VAT) 포함 · 초기 5건 포트폴리오 공개 동의 한정 런칭
              특가 기준입니다. 일반과세자 전자세금계산서 100% 발행 및 정부
              바우처 증빙을 지원합니다.
            </p>
          </div>

          <div className="ev_package_grid">
            {PACKAGE_PLANS.map((plan) => (
              <article
                key={plan.id}
                className={`ev_plan_card${plan.recommended ? " recommended" : ""}`}
              >
                {plan.recommended && (
                  <span className="ev_plan_rec_badge">★ 추천 주력</span>
                )}

                <div>
                  <span className="ev_plan_tier">{plan.tier}</span>
                  <h3 className="ev_plan_sub">{plan.subtitle}</h3>

                  <div className="ev_plan_price_box">
                    <div className="ev_plan_regular">정상가 {plan.regularPrice}</div>
                    <div className="ev_plan_launch">{plan.launchPrice}</div>
                    <div className="ev_plan_meta">
                      <span>{plan.duration}</span>
                      <span>{plan.pages}</span>
                      <span>{plan.revisions}</span>
                    </div>
                  </div>

                  <ul className="ev_plan_list">
                    {plan.highlights.map((h) => (
                      <li key={h}>
                        <Check size={16} />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="ev_plan_btn"
                  onClick={() =>
                    handleChoose(plan.tier, plan.subtitle, plan.launchPrice)
                  }
                >
                  {plan.tier} 패키지 상담 신청
                </button>
              </article>
            ))}
          </div>

          <div className="ev_cost_notice" role="note" aria-label="별도 실비 항목 투명 고지">
            <div>
              <strong>도메인 · 서버 호스팅 실비 (고객사 직접 결제)</strong>
              숨겨진 월 관리비 없이 고객사 명의로 직접 결제하여 100% 소유권을
              유지합니다.
            </div>
            <div>
              <strong>유료 에셋 실비 (고객사 요청 시)</strong>
              유료 폰트 라이선스, 유료 스톡 이미지, 별도 현장 사진·영상 촬영
              등은 사전 협의 후 실비로 진행합니다.
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="process-heading"
        className="ev_process"
        data-ev-theme="light"
        id="process-section"
      >
        <div className="ev_container">
          <div className="ev_split_head">
            <div>
              <p className="ev_kicker" style={{ color: "var(--ev-navy)" }}>
                WORKFLOW
              </p>
              <h2 id="process-heading">5단계 투명 제작 프로세스</h2>
            </div>
            <p>
              100% 비대면 온라인 스튜디오로 전국 어디서나 동일한 품질로
              진행되며, 영업일 기준 24시간 내 실무자가 직접 회신합니다.
            </p>
          </div>

          <div className="ev_process_grid">
            <ol className="ev_step_list">
              {PROCESS_STEPS.map((st) => (
                <li key={st.step} className="ev_step_item">
                  <span className="ev_step_num">{st.step}</span>
                  <div>
                    <h3>{st.title}</h3>
                    <p>{st.desc}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="ev_process_visuals">
              <div className="ev_process_img_box">
                <img
                  src="/media/process-workflow.png"
                  alt="일레브웹 실무 워크플로우"
                  loading="eager"
                  decoding="async"
                />
              </div>
              <div className="ev_process_img_box">
                <img
                  src="/media/process-qa.png"
                  alt="PC 및 모바일 반응형 QA 검수"
                  loading="eager"
                  decoding="async"
                />
              </div>

              <div className="ev_prep_box">
                <h4>고객사 사전 준비 자료</h4>
                <ul>
                  {CLIENT_PREP_ITEMS.map((item) => (
                    <li key={item}>
                      <Check size={15} />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
