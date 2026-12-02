import { randomInt } from "crypto";
import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * 견적·상담 문의 접수 → 운영자 메일 발송 (Gmail SMTP · 앱 비밀번호)
 *
 * 환경변수
 * - GMAIL_USER           : 발신 Gmail 주소 (필수, 운영 환경)
 * - GMAIL_APP_PASSWORD   : Google 계정 앱 비밀번호 16자리 (필수, 운영 환경)
 * - INQUIRY_TO_EMAIL     : 문의 수신 주소 (선택, 기본값: GMAIL_USER)
 * - NEXT_PUBLIC_SITE_URL : 허용 Origin 도메인 (기본값: https://eleveweb.jk-str.com)
 */

export const runtime = "nodejs";

const MAX_BODY_BYTES = 16 * 1024; // 16KB
const RATE_WINDOW_MS = 10 * 60 * 1000; // 10분
const RATE_MAX_REQUESTS = 5;

const ipHits = new Map<string, number[]>();

interface InquiryPayload {
  name?: string;
  company?: string;
  contact?: string;
  email?: string;
  industry?: string;
  plan?: string;
  referenceUrl?: string;
  message?: string;
  privacyAgreed?: boolean;
  sensitiveAgreed?: boolean;
  /** 허니팟: 사람에게는 보이지 않는 필드. 값이 있으면 봇으로 간주 */
  website?: string;
}

const clip = (v: string | undefined, max: number) => (v ?? "").trim().slice(0, max);

const stripCrlf = (v: string) => v.replace(/[\r\n]+/g, " ").trim();

const escapeHtml = (v: string) =>
  v
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");

function bad(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

function fallback(status: number) {
  return NextResponse.json(
    {
      ok: false,
      fallback: true,
      error:
        "일시적인 오류로 문의가 전송되지 않았습니다. 번거로우시겠지만 카카오톡 또는 이메일로 문의해 주세요.",
    },
    { status }
  );
}

function getClientIp(request: Request): string {
  const xff = request.headers.get("x-forwarded-for");
  if (xff) {
    const first = xff.split(",")[0]?.trim();
    if (first) return first;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function checkRateLimit(ip: string): { allowed: boolean; retryAfterSec: number } {
  const now = Date.now();
  const prev = (ipHits.get(ip) ?? []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (prev.length >= RATE_MAX_REQUESTS) {
    const oldest = prev[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - oldest)) / 1000));
    ipHits.set(ip, prev);
    return { allowed: false, retryAfterSec };
  }
  prev.push(now);
  ipHits.set(ip, prev);
  // 메모리 누수 방지: 맵이 커지면 만료된 키 정리
  if (ipHits.size > 2000) {
    for (const [key, list] of ipHits.entries()) {
      const valid = list.filter((ts) => now - ts < RATE_WINDOW_MS);
      if (valid.length === 0) ipHits.delete(key);
      else ipHits.set(key, valid);
    }
  }
  return { allowed: true, retryAfterSec: 0 };
}

function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get("origin");
  if (!origin) {
    // 브라우저 POST가 아닌 직접 호출(서버 간 호출 등)은 운영 환경에서 차단
    return process.env.NODE_ENV !== "production";
  }
  try {
    const originHost = new URL(origin).host.toLowerCase();
    const requestHost = (request.headers.get("host") || "").toLowerCase();
    if (requestHost && originHost === requestHost) return true;

    const configuredUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://eleveweb.jk-str.com";
    const configuredHost = new URL(configuredUrl).host.toLowerCase();
    if (originHost === configuredHost) return true;

    if (process.env.NODE_ENV !== "production" && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(originHost)) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

export async function POST(request: Request) {
  if (!isAllowedOrigin(request)) {
    return bad("허용되지 않은 요청 출처입니다.", 403);
  }

  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return bad("지원하지 않는 요청 형식입니다.", 415);
  }

  const contentLength = Number(request.headers.get("content-length") || "0");
  if (Number.isFinite(contentLength) && contentLength > MAX_BODY_BYTES) {
    return bad("요청 크기가 허용 한도를 초과했습니다.", 413);
  }

  const clientIp = getClientIp(request);
  const limit = checkRateLimit(clientIp);
  if (!limit.allowed) {
    return NextResponse.json(
      {
        ok: false,
        error: "잠시 후 다시 시도해 주세요. (단시간 내 반복 문의가 제한되었습니다.)",
      },
      {
        status: 429,
        headers: { "Retry-After": String(limit.retryAfterSec) },
      }
    );
  }

  let body: InquiryPayload;
  try {
    const rawText = await request.text();
    if (Buffer.byteLength(rawText, "utf8") > MAX_BODY_BYTES) {
      return bad("요청 크기가 허용 한도를 초과했습니다.", 413);
    }
    body = JSON.parse(rawText) as InquiryPayload;
  } catch {
    return bad("요청 형식이 올바르지 않습니다.");
  }

  // 봇이 채운 허니팟은 성공처럼 응답하고 조용히 버린다
  if (body.website && body.website.trim() !== "") {
    return NextResponse.json({ ok: true, referenceId: "EV-RECEIVED" });
  }

  const name = clip(body.name, 50);
  const company = clip(body.company, 100);
  const contact = clip(body.contact, 30);
  const email = clip(body.email, 120);
  const industry = clip(body.industry, 60);
  const plan = clip(body.plan, 80);
  const referenceUrl = clip(body.referenceUrl, 500);
  const message = clip(body.message, 3000);

  if (name.length < 2) return bad("성함 또는 담당자명을 2자 이상 입력해 주세요.");

  const phoneDigits = contact.replace(/[^0-9]/g, "");
  if (phoneDigits.length < 9 || phoneDigits.length > 12) return bad("연락처 형식을 확인해 주세요.");

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return bad("이메일 주소를 확인해 주세요.");

  if (message.length < 10) return bad("문의 내용을 10자 이상 입력해 주세요.");

  if (!body.privacyAgreed) return bad("필수 개인정보 수집·이용 동의가 필요합니다.");

  const now = new Date();
  const kst = new Date(now.getTime() + 9 * 60 * 60 * 1000);
  const datePart = kst.toISOString().slice(0, 10).replace(/-/g, "");
  const referenceId = `EV-${datePart}-${randomInt(1000, 10000)}`;
  const receivedAt = kst.toISOString().slice(0, 16).replace("T", " ") + " (KST)";

  const rows: [string, string][] = [
    ["접수번호", referenceId],
    ["접수시각", receivedAt],
    ["담당자", name],
    ["병원명 / 기업명", company || "-"],
    ["연락처", contact],
    ["이메일", email || "-"],
    ["업종", industry || "-"],
    ["희망 패키지", plan || "-"],
    ["참고 사이트", referenceUrl || "-"],
    ["민감정보 동의", body.sensitiveAgreed ? "동의" : "미동의"],
  ];

  const safeName = stripCrlf(name);
  const safeIndustry = stripCrlf(industry || "업종 미선택");
  const safePlan = stripCrlf((plan || "패키지 미선택").split(" ")[0] || "패키지 미선택");
  const subject = `[일레브웹 문의] ${safeName} · ${safeIndustry} · ${safePlan}`;

  const html = `<div style="font-family:Pretendard,Apple SD Gothic Neo,Malgun Gothic,sans-serif;max-width:640px;color:#141518">
  <h2 style="margin:0 0 16px;font-size:20px">새 견적·상담 문의가 접수되었습니다</h2>
  <table style="width:100%;border-collapse:collapse;font-size:14px">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><th style="width:130px;padding:10px 12px;background:#F4F6F9;border-bottom:1px solid #E8EEF5;text-align:left;font-weight:600">${escapeHtml(k)}</th><td style="padding:10px 12px;border-bottom:1px solid #E8EEF5">${escapeHtml(v)}</td></tr>`
      )
      .join("")}
  </table>
  <h3 style="margin:24px 0 8px;font-size:15px">문의 내용</h3>
  <div style="white-space:pre-wrap;line-height:1.7;padding:14px 16px;background:#FAFAF8;border:1px solid #E8EEF5;border-radius:8px;font-size:14px">${escapeHtml(message)}</div>
  <p style="margin-top:20px;font-size:12px;color:#6B7280">고객 이메일을 남긴 경우 이 메일에 바로 답장하면 고객에게 전달됩니다. · ELEVEWEB 홈페이지 자동 발송</p>
</div>`;

  const text = `${rows.map(([k, v]) => `${k}: ${v}`).join("\n")}\n\n[문의 내용]\n${message}`;

  const gmailUser = process.env.GMAIL_USER;
  const gmailPass = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");
  if (!gmailUser || !gmailPass) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[ELEVEWEB Inquiry - DEV, mail not sent]", subject, "\n" + text);
      return NextResponse.json({ ok: true, referenceId });
    }
    console.error("[ELEVEWEB Inquiry] GMAIL_USER / GMAIL_APP_PASSWORD not set — inquiry NOT delivered", referenceId);
    return fallback(503);
  }

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailPass },
      connectionTimeout: 10_000,
      greetingTimeout: 10_000,
      socketTimeout: 15_000,
    });
    await transporter.sendMail({
      from: `"ELEVEWEB 홈페이지 문의" <${gmailUser}>`,
      to: process.env.INQUIRY_TO_EMAIL || gmailUser,
      subject,
      html,
      text,
      ...(email ? { replyTo: stripCrlf(email) } : {}),
    });
  } catch (err) {
    const code = (err as { code?: string; responseCode?: number })?.code ?? "";
    const rc = (err as { responseCode?: number })?.responseCode ?? "";
    console.error("[ELEVEWEB Inquiry] Gmail send failed", code, rc, referenceId);
    return fallback(502);
  }

  return NextResponse.json({ ok: true, referenceId });
}
