import { ArrowRight, Check } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { categories, products } from "@/data/catalog";

export const metadata = { title: "Каталог — HV Garage Shop" };

export default function CatalogPage() {
  return (
    <main>
      <SiteHeader />
      <section className="page-hero">
        <div className="container">
          <span>HV Garage Shop</span>
          <h1>Каталог товарів</h1>
          <p>Обладнання та аксесуари для комфорту, безпеки й технологічності вашого автомобіля.</p>
        </div>
      </section>
      <section className="section">
        <div className="container">
          <div className="section-heading"><div><span>Напрямки</span><h2>Категорії</h2></div></div>
          <div className="catalog-category-grid">
            {categories.map((category) => (
              <a className="catalog-category" href={`/catalog/${category.slug}`} key={category.slug}>
                <img src={category.image} alt="" />
                <div className="catalog-category__shade" />
                <div><h2>{category.name}</h2><p>{category.description}</p></div>
                <span><ArrowRight /></span>
              </a>
            ))}
          </div>
        </div>
      </section>
      <section className="section section--dark">
        <div className="container">
          <div className="section-heading"><div><span>Рекомендуємо</span><h2>Популярні товари</h2></div></div>
          <div className="product-grid">
            {products.map((product) => (
              <article className="product-card" key={product.slug}>
                <a className="product-card__image" href={`/products/${product.slug}`}><img src={product.image} alt={product.name} /></a>
                <div className="product-card__body">
                  <span className="availability"><Check />{product.status}</span>
                  <h3>{product.name}</h3>
                  <div className="product-card__footer"><strong>{product.price}</strong><a className="button button--small button--outline" href={`/products/${product.slug}`}>Детальніше</a></div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
