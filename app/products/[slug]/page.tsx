import { notFound } from "next/navigation";
import { Check, ChevronRight, Phone, ShieldCheck, Truck } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { getCategory, getProduct, products } from "@/data/catalog";

export function generateStaticParams() {
  return products.map(({ slug }) => ({ slug }));
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();
  const category = getCategory(product.category);

  return (
    <main>
      <SiteHeader />
      <section className="product-page section">
        <div className="container">
          <div className="breadcrumbs"><a href="/">Головна</a><ChevronRight /><a href="/catalog">Каталог</a><ChevronRight /><a href={`/catalog/${product.category}`}>{category?.name}</a></div>
          <div className="product-detail">
            <div className="product-detail__gallery"><img src={product.image} alt={product.name} /></div>
            <div className="product-detail__info">
              <span className="availability"><Check />{product.status}</span>
              <h1>{product.name}</h1>
              <p>{product.description}</p>
              <div className="product-detail__price"><strong>{product.price}</strong>{product.oldPrice && <del>{product.oldPrice}</del>}</div>
              <a className="button button--primary" href="/contacts"><Phone />Замовити консультацію</a>
              <div className="product-detail__benefits"><span><ShieldCheck />Гарантія</span><span><Truck />Доставка по Україні</span></div>
            </div>
          </div>
          <div className="product-tabs">
            <section><h2>Опис</h2><p>{product.description}</p></section>
            <section><h2>Характеристики</h2><dl>{Object.entries(product.specs).map(([title, value]) => <div key={title}><dt>{title}</dt><dd>{value}</dd></div>)}</dl></section>
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
