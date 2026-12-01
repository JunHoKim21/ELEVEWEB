import { Suspense } from "react";
import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import VernoaReservationShell from "@/components/VernoaReservationShell";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata("reservation");

export default function ReservationPage() {
  return (
    <>
      <JsonLd routeKey="reservation" />
      <h1 className="vn-sr-only">온라인 진료 예약 | 베르노아 피부과의원</h1>
      <Suspense fallback={null}>
        <VernoaReservationShell mode="reservation" />
      </Suspense>
    </>
  );
}
