"use client";
import { useEffect, useState } from "react";
import { Check, ChevronRight, Phone, ShieldCheck, Truck } from "lucide-react";
import { api, money, Product } from "@/lib/api";
import { getCategory } from "@/data/catalog";

export function ProductClient({ slug }: { slug: string }) {
  const [product, setProduct] = useState<Product | null>(null); const [error, setError] = useState("");
  useEffect(() => { api<Product>(`/products/slug/${encodeURIComponent(slug)}`).then(setProduct).catch(e => setError(e.message)); }, [slug]);
  if (error) return <div className="container empty-state"><h1>Товар не знайдено</h1><p>{error}</p><a className="button button--primary" href="/catalog">До каталогу</a></div>;
  if (!product) return <div className="container loading-state">Завантаження товару…</div>;
  const category = getCategory(product.category);
  return <div className="container">
    <div className="breadcrumbs"><a href="/">Головна</a><ChevronRight /><a href="/catalog">Каталог</a><ChevronRight /><a href={`/catalog/${product.category}`}>{category?.name || product.category}</a></div>
    <div className="product-detail"><div className="product-detail__gallery"><img src={product.image} alt={product.name} /></div><div className="product-detail__info"><span className="availability"><Check />{product.status}</span><h1>{product.name}</h1>{product.sku && <small>Артикул: {product.sku}</small>}<p>{product.description}</p><div className="product-detail__price"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><a className="button button--primary" href="/contacts"><Phone />Замовити консультацію</a><div className="product-detail__benefits"><span><ShieldCheck />Гарантія</span><span><Truck />Доставка по Україні</span></div></div></div>
    <div className="product-tabs"><section><h2>Опис</h2><p>{product.description}</p></section><section><h2>Характеристики</h2><dl>{Object.entries(product.specs || {}).map(([title,value]) => <div key={title}><dt>{title}</dt><dd>{value}</dd></div>)}</dl></section></div>
  </div>;
}
