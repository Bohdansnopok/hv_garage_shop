import { notFound } from "next/navigation";
import { ArrowRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { categories, getCategory, products } from "@/data/catalog";

export function generateStaticParams() {
  return categories.map(({ slug }) => ({ slug }));
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) notFound();
  const categoryProducts = products.filter((product) => product.category === slug);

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
          <div className="catalog-toolbar"><strong>{categoryProducts.length || 0} товарів</strong><select aria-label="Сортування"><option>За популярністю</option><option>Від дешевих</option><option>Від дорогих</option></select></div>
          {categoryProducts.length ? (
            <div className="product-grid">
              {categoryProducts.map((product) => (
                <article className="product-card" key={product.slug}>
                  <a className="product-card__image" href={`/products/${product.slug}`}><img src={product.image} alt={product.name} /></a>
                  <div className="product-card__body"><span className="availability"><Check />{product.status}</span><h3>{product.name}</h3><div className="product-card__footer"><strong>{product.price}</strong><a className="round-arrow" href={`/products/${product.slug}`}><ArrowRight /></a></div></div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state"><h2>Товари готуються до публікації</h2><p>Залиште заявку — допоможемо підібрати потрібне обладнання.</p><a className="button button--primary" href="/contacts">Зв&apos;язатися</a></div>
          )}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
