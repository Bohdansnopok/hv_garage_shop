import { notFound } from "next/navigation";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { categories, getCategory } from "@/data/catalog";
import { CatalogClient } from "../catalog-client";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();

  return (
    <main>
      <SiteHeader />
      <section className="category-hero">
        <img src={category.image} alt="" />
        <div className="category-hero__shade" />
        <div className="container"><a href="/catalog">Каталог</a><h1>{category.name}</h1><p>{category.description}</p></div>
      </section>
      <section className="section">
        <div className="container">
          <CatalogClient initialCategory={slug} />
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
