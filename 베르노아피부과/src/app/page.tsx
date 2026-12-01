import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { buildMetadata } from "@/lib/seo";
import { getVernoaPage } from "@/lib/vernoaPages";

export function generateMetadata(): Metadata {
  return buildMetadata("index", getVernoaPage("index")?.title);
}

export default function HomePage() {
  const page = getVernoaPage("index");
  if (!page) notFound();
  return (
    <>
      <JsonLd routeKey="index" />
      <VernoaPageRenderer page={page} />
    </>
  );
}
