import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { buildMetadata } from "@/lib/seo";
import { getVernoaPage } from "@/lib/vernoaPages";

export function generateMetadata(): Metadata {
  return buildMetadata("doctors", getVernoaPage("doctors")?.title);
}

export default function DoctorsPage() {
  const page = getVernoaPage("doctors");
  if (!page) notFound();
  return (
    <>
      <JsonLd routeKey="doctors" />
      <VernoaPageRenderer page={page} />
    </>
  );
}
