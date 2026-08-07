import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { ProductClient } from "./product-client";

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <main><SiteHeader /><section className="product-page section"><ProductClient slug={slug} /></section><SiteFooter /></main>;
}
