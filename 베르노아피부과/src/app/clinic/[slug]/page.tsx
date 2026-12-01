import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { buildMetadata } from "@/lib/seo";
import { getVernoaPage } from "@/lib/vernoaPages";

const SLUGS = ["lifting", "pigment", "booster", "acne-scar"];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = `clinic/${slug}`;
  return buildMetadata(key, getVernoaPage(key)?.title);
}

export default async function ClinicSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const key = `clinic/${slug}`;
  const page = getVernoaPage(key);
  if (!page) notFound();
  return (
    <>
      <JsonLd routeKey={key} />
      <VernoaPageRenderer page={page} />
    </>
  );
}
