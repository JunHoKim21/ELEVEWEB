"use client";

import { FormEvent, useEffect, useState } from "react";
import { ArrowUpRight, ChevronDown } from "lucide-react";
import {
  COMPANY_INFO,
  FAQ_ITEMS,
  INDUSTRY_OPTIONS,
  PLAN_OPTIONS,
} from "@/data/siteContent";

interface ContactFaqSectionProps {
  selectedPlan: string;
  onOpenPrivacy: () => void;
}

export default function ContactFaqSection({
  selectedPlan,
  onOpenPrivacy,
}: ContactFaqSectionProps) {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [contact, setContact] = useState("");
  const [email, setEmail] = useState("");
  const [industry, setIndustry] = useState(INDUSTRY_OPTIONS[0]);
  const [plan, setPlan] = useState(PLAN_OPTIONS[1]);
  const [referenceUrl, setReferenceUrl] = useState("");
  const [message, setMessage] = useState("");
  const [privacyAgreed, setPrivacyAgreed] = useState(false);
  const [sensitiveAgreed, setSensitiveAgreed] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");
  const [showFallback, setShowFallback] = useState(false);
  const [website, setWebsite] = useState(""); // 허니팟(봇 차단용, 화면에 보이지 않음)
  const [referenceId, setReferenceId] = useState("");

  useEffect(() => {
    if (selectedPlan) {
      const matched = PLAN_OPTIONS.find((opt) =>
        opt.startsWith(selectedPlan.split(" ")[0])
      );
      if (matched) setPlan(matched);
    }
  }, [selectedPlan]);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg("");
    setShowFallback(false);
    setSubmitting(true);

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          company,
          contact,
          email,
          industry,
          plan,
          referenceUrl,
          message,
          privacyAgreed,
          sensitiveAgreed,
          website,
        }),
      });
      const data = (await res.json()) as {
        ok: boolean;
        referenceId?: string;
        error?: string;
        fallback?: boolean;
      };

      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || "문의 접수 중 오류가 발생했습니다.");
        setShowFallback(Boolean(data.fallback) || res.status >= 500);
      } else {
        setReferenceId(data.referenceId || "접수 완료");
        setName("");
        setCompany("");
        setContact("");
        setEmail("");
        setReferenceUrl("");
        setMessage("");
        setPrivacyAgreed(false);
        setSensitiveAgreed(false);
      }
    } catch {
      setErrorMsg("네트워크 오류로 문의가 전송되지 않았습니다. 잠시 후 다시 시도하시거나 카카오톡 또는 이메일로 문의해 주세요.");
      setShowFallback(true);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      aria-labelledby="contact-heading"
      className="ev_contact"
      data-ev-theme="dark"
      id="contact-section"
    >
      <div className="ev_container">
        <div className="ev_contact_grid">
          <div>
            <div className="ev_faq_panel">
              <div className="ev_faq_head">
                <h2 id="contact-heading">FAQ</h2>
                <p>자주 묻는 질문</p>
              </div>

              <ul className="ev_faq_list">
                {FAQ_ITEMS.map((item, idx) => {
                  const isOpen = openIdx === idx;
                  const isBeforeOpen = openIdx !== null && openIdx === idx + 1;
                  const liClass = [
                    isOpen ? "on" : "",
                    isBeforeOpen ? "on_before" : "",
                  ]
                    .filter(Boolean)
                    .join(" ");

                  return (
                    <li key={item.id} className={liClass}>
                      <h3>
                        <button
                          type="button"
                          className="ev_faq_btn"
                          aria-controls={item.id}
                          aria-expanded={isOpen}
                          onClick={() => setOpenIdx(isOpen ? null : idx)}
                        >
                          <span className="ev_faq_q">
                            <span className="ev_faq_q_mark">Q</span>
                            <span>{item.question}</span>
                          </span>
                          <ChevronDown size={20} className="ev_faq_chevron" />
                        </button>
                      </h3>
                      <div className="ev_faq_answer" id={item.id}>
                        {item.answers.map((line, i) => (
                          <p key={i}>{line}</p>
                        ))}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            <div className="ev_kakao_card">
              <div>
                <h3>카카오톡 1:1 빠른 상담</h3>
                <p>
                  {COMPANY_INFO.operationMode} · {COMPANY_INFO.responseSla}
                </p>
              </div>
              <a
                href={COMPANY_INFO.kakaoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="ev_kakao_btn"
              >
                카카오톡 채팅 열기
                <ArrowUpRight size={16} />
              </a>
            </div>
          </div>

          <div className="ev_form_panel" id="inquiry-form">
            <h3>프로젝트 견적·상담 문의</h3>
            <p className="ev_form_sub">
              직통 전화 대신 정확한 기록과 견적 안내를 위해 비대면 폼·카카오톡으로
              상담하며, 영업일 기준 24시간 내 제작 책임자가 직접 회신합니다.
            </p>

            {referenceId ? (
              <div className="ev_form_success" role="status">
                <h4>문의가 정상 접수되었습니다.</h4>
                <p>
                  접수번호: <strong>{referenceId}</strong>
                  <br />
                  남겨주신 내용을 제작 책임자가 직접 확인한 뒤 영업일 기준 24시간 내
                  연락드리겠습니다.
                </p>
                <button
                  type="button"
                  className="ev_submit_btn"
                  onClick={() => setReferenceId("")}
                >
                  추가 문의 작성하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="ev_form_grid">
                  <div className="ev_field">
                    <label htmlFor="inq-name">
                      담당자 성함 <span>*</span>
                    </label>
                    <input
                      id="inq-name"
                      type="text"
                      className="ev_input"
                      placeholder="홍길동"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ev_field">
                    <label htmlFor="inq-company">병원명 / 기업명</label>
                    <input
                      id="inq-company"
                      type="text"
                      className="ev_input"
                      placeholder="예: 하늘바른 내과"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>

                  <div className="ev_field">
                    <label htmlFor="inq-contact">
                      연락처 <span>*</span>
                    </label>
                    <input
                      id="inq-contact"
                      type="tel"
                      className="ev_input"
                      placeholder="010-0000-0000"
                      value={contact}
                      onChange={(e) => setContact(e.target.value)}
                      required
                    />
                  </div>

                  <div className="ev_field">
                    <label htmlFor="inq-email">이메일</label>
                    <input
                      id="inq-email"
                      type="email"
                      className="ev_input"
                      placeholder="example@domain.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                  </div>

                  <div className="ev_field">
                    <label htmlFor="inq-industry">업종</label>
                    <select
                      id="inq-industry"
                      className="ev_select"
                      value={industry}
                      onChange={(e) => setIndustry(e.target.value)}
                    >
                      {INDUSTRY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ev_field">
                    <label htmlFor="inq-plan">희망 패키지</label>
                    <select
                      id="inq-plan"
                      className="ev_select"
                      value={plan}
                      onChange={(e) => setPlan(e.target.value)}
                    >
                      {PLAN_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="ev_field full">
                    <label htmlFor="inq-ref">참고 사이트 URL (선택)</label>
                    <input
                      id="inq-ref"
                      type="url"
                      className="ev_input"
                      placeholder="https:// (원하시는 분위기의 레퍼런스 1~3개)"
                      value={referenceUrl}
                      onChange={(e) => setReferenceUrl(e.target.value)}
                    />
                  </div>

                  <div className="ev_field full">
                    <label htmlFor="inq-msg">
                      문의 내용 <span>*</span>
                    </label>
                    <textarea
                      id="inq-msg"
                      className="ev_textarea"
                      placeholder="희망 오픈 일정, 필요 기능(경량 관리자, 예약, 다국어 등), 현재 사이트 주소 등을 10자 이상 남겨주세요."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="ev_consent_box">
                  <div className="ev_check_row">
                    <label className="ev_check_label">
                      <input
                        type="checkbox"
                        checked={privacyAgreed}
                        onChange={(e) => setPrivacyAgreed(e.target.checked)}
                      />
                      <span>
                        <strong>[필수]</strong> 일반 개인정보(성함·연락처·이메일)
                        수집 및 상담 이용에 동의합니다.
                      </span>
                    </label>
                    <button
                      type="button"
                      className="ev_policy_trigger"
                      onClick={onOpenPrivacy}
                    >
                      전문 보기
                    </button>
                  </div>

                  <div className="ev_check_row">
                    <label className="ev_check_label">
                      <input
                        type="checkbox"
                        checked={sensitiveAgreed}
                        onChange={(e) => setSensitiveAgreed(e.target.checked)}
                      />
                      <span>
                        <strong>[선택]</strong> 진료 과목·의료광고·내부 기밀 등
                        민감정보가 문의 내용에 포함된 경우 별도 수집·이용에
                        동의합니다.
                      </span>
                    </label>
                  </div>
                </div>

                {/* 허니팟: 사람에게는 보이지 않고 봇만 채우는 필드 */}
                <div className="ev_hp" aria-hidden="true">
                  <label htmlFor="inq-website">Website</label>
                  <input
                    id="inq-website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                {errorMsg && (
                  <div className="ev_form_error" role="alert">
                    {errorMsg}
                    {showFallback && (
                      <div className="ev_form_fallback">
                        <a href={COMPANY_INFO.kakaoUrl} target="_blank" rel="noopener noreferrer">
                          카카오톡으로 문의
                          <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                        <a href={`mailto:${COMPANY_INFO.email}?subject=${encodeURIComponent("[홈페이지 견적 문의]")}`}>
                          이메일로 문의 ({COMPANY_INFO.email})
                        </a>
                      </div>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  className="ev_submit_btn"
                  disabled={submitting}
                >
                  {submitting ? "접수 중..." : "무료 견적·상담 접수하기"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
