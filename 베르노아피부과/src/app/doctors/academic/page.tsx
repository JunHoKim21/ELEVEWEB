import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { buildMetadata } from "@/lib/seo";
import { getVernoaPage } from "@/lib/vernoaPages";

export function generateMetadata(): Metadata {
  return buildMetadata("doctors/academic", getVernoaPage("doctors/academic")?.title);
}

export default function DoctorsAcademicPage() {
  const page = getVernoaPage("doctors/academic");
  if (!page) notFound();
  return (
    <>
      <JsonLd routeKey="doctors/academic" />
      <VernoaPageRenderer page={page} />
    </>
  );
}
