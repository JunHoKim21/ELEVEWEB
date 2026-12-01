import { NextResponse } from "next/server";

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
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    const name = body.name?.trim() ?? "";
    const contact = body.contact?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (name.length < 2) {
      return NextResponse.json(
        { ok: false, error: "성함 또는 담당자명을 2자 이상 입력해 주세요." },
        { status: 400 }
      );
    }

    const phoneDigits = contact.replace(/[^0-9]/g, "");
    if (phoneDigits.length < 9 || phoneDigits.length > 12) {
      return NextResponse.json(
        { ok: false, error: "연락처 형식을 확인해 주세요." },
        { status: 400 }
      );
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "이메일 주소를 확인해 주세요." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { ok: false, error: "문의 내용을 10자 이상 입력해 주세요." },
        { status: 400 }
      );
    }

    if (!body.privacyAgreed) {
      return NextResponse.json(
        { ok: false, error: "필수 개인정보 수집·이용 동의가 필요합니다." },
        { status: 400 }
      );
    }

    const now = new Date();
    const datePart = now.toISOString().slice(0, 10).replace(/-/g, "");
    const randomPart = Math.floor(1000 + Math.random() * 9000);
    const referenceId = `EV-${datePart}-${randomPart}`;

    const inquiryRecord = {
      referenceId,
      receivedAt: now.toISOString(),
      name,
      company: body.company?.trim() || "-",
      contact,
      email: email || "-",
      industry: body.industry?.trim() || "-",
      plan: body.plan?.trim() || "-",
      referenceUrl: body.referenceUrl?.trim() || "-",
      sensitiveAgreed: Boolean(body.sensitiveAgreed),
      message,
    };

    const webhookUrl = process.env.INQUIRY_WEBHOOK_URL;
    if (webhookUrl) {
      await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(inquiryRecord),
      }).catch((webhookErr: unknown) => {
        console.error("[ELEVEWEB Inquiry Webhook Error]", webhookErr);
      });
    }

    console.info("[ELEVEWEB Inquiry Received]", JSON.stringify(inquiryRecord));

    return NextResponse.json({
      ok: true,
      referenceId,
    });
  } catch (error) {
    console.error("[ELEVEWEB Inquiry API Error]", error);
    return NextResponse.json(
      { ok: false, error: "요청 처리 중 오류가 발생했습니다." },
      { status: 500 }
    );
  }
}
