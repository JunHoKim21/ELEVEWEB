import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import VernoaPageRenderer from "@/components/VernoaPageRenderer";
import { buildMetadata } from "@/lib/seo";
import { getVernoaPage } from "@/lib/vernoaPages";

const SLUGS = ["philosophy", "space", "devices"];

export function generateStaticParams() {
  return SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const key = `brand/${slug}`;
  return buildMetadata(key, getVernoaPage(key)?.title);
}

export default async function BrandSubPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const key = `brand/${slug}`;
  const page = getVernoaPage(key);
  if (!page) notFound();
  return (
    <>
      <JsonLd routeKey={key} />
      <VernoaPageRenderer page={page} />
    </>
  );
}
