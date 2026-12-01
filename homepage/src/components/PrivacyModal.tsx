"use client";

import { X } from "lucide-react";
import { COMPANY_INFO } from "@/data/siteContent";

interface PrivacyModalProps {
  open: boolean;
  onClose: () => void;
}

export default function PrivacyModal({ open, onClose }: PrivacyModalProps) {
  return (
    <div
      className={`ev_modal${open ? " active" : ""}`}
      id="ev-privacy-dialog"
      role="dialog"
      aria-modal="true"
      aria-labelledby="privacy-heading"
      aria-hidden={!open}
    >
      <div className="ev_modal_dim" onClick={onClose} />
      <div className="ev_modal_box">
        <div className="ev_modal_head">
          <h2 id="privacy-heading">개인정보처리방침</h2>
          <button
            className="ev_modal_close"
            type="button"
            aria-label="닫기"
            onClick={onClose}
          >
            <X size={18} />
          </button>
        </div>

        <div className="ev_modal_body">
          <p>
            {COMPANY_INFO.brandKo}({COMPANY_INFO.brandEn}, 이하 &quot;스튜디오&quot;)는
            개인정보보호법 제30조에 따라 정보주체의 개인정보를 보호하고 원활한
            비대면 프로젝트 상담을 위해 아래와 같이 개인정보처리방침을
            수립·공개합니다.
          </p>

          <div>
            <h3>제1조 (개인정보의 처리 목적)</h3>
            <p>
              웹사이트 제작 견적 산출, 프로젝트 상담 회신, 계약 및 전자세금계산서
              발행, 하자보수 및 유지보수 이행을 위해서만 개인정보를 처리합니다.
            </p>
          </div>

          <div>
            <h3>제2조 (일반 개인정보 및 민감정보 분리 수집)</h3>
            <p>
              • 필수(일반 개인정보): 담당자 성함, 연락처, 문의 내용
              <br />• 선택(일반 개인정보): 병원명/기업명, 이메일, 업종, 희망 패키지,
              참고 사이트 URL
              <br />• 선택(민감정보 분리 동의): 병·의원 진료 내용, 의료광고 검토
              사항, 내부 기밀 등 민감정보가 상담 내용에 포함된 경우 별도 체크
              동의를 받아 처리합니다.
            </p>
          </div>

          <div>
            <h3>제3조 (보유 및 이용 기간)</h3>
            <p>
              상담 접수 및 계약 관련 기록은 문의 처리 완료 후 3년간 보관하며,
              정보주체의 삭제 요청 시 지체 없이 파기합니다.
            </p>
          </div>

          <div>
            <h3>제4조 (개인정보 처리 위탁 및 국외 이전)</h3>
            <p>
              문의 접수 내용을 담당자 메일함으로 전달 · 보관하기 위해 아래와 같이
              처리를 위탁합니다.
              <br />
              수탁자: Google LLC (Gmail) · 이전 국가: 미국 · 이전 항목: 문의 폼에
              입력하신 정보 · 이전 시기: 문의 접수 시 네트워크를 통해 전송 · 보유
              기간: 제3조와 동일
            </p>
          </div>

          <div>
            <h3>제5조 (개인정보 보호책임자)</h3>
            <p>
              책임자: {COMPANY_INFO.ceo} ({COMPANY_INFO.brandKo} 대표)
              <br />
              사업자등록번호: {COMPANY_INFO.bizNo}
              <br />
              이메일: {COMPANY_INFO.email}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
