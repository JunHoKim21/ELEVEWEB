import { Suspense } from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import VernoaReservationShell from "@/components/VernoaReservationShell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("consultation");

export default function ConsultationPage() {
  return (
    <>
      <JsonLd routeKey="consultation" />
      <h1 className="vn-sr-only">1:1 비공개 피부 상담 | 베르노아 피부과의원</h1>
      <Suspense fallback={null}>
        <VernoaReservationShell mode="consultation" />
      </Suspense>
    </>
  );
}
