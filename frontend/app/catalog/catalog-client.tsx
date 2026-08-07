"use client";
import { useEffect, useMemo, useState } from "react";
import { Search, SlidersHorizontal } from "lucide-react";
import { api, Product } from "@/lib/api";
import { ProductCard } from "@/components/product-card";
import { categories } from "@/data/catalog";

export function CatalogClient({ initialCategory = "", initialSearch = "" }: { initialCategory?: string; initialSearch?: string }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [q, setQ] = useState(initialSearch); const [category, setCategory] = useState(initialCategory);
  const [status, setStatus] = useState(""); const [sort, setSort] = useState("newest");
  const [loading, setLoading] = useState(true); const [error, setError] = useState("");
  const query = useMemo(() => new URLSearchParams(Object.entries({ q, category, status, sort }).filter(([,v]) => v)).toString(), [q, category, status, sort]);
  useEffect(() => { const timer = setTimeout(() => { setLoading(true); api<Product[]>(`/products?${query}`).then(setProducts).catch(e => setError(e.message)).finally(() => setLoading(false)); }, 250); return () => clearTimeout(timer); }, [query]);
  return <>
    <div className="catalog-filters">
      <label className="catalog-search"><Search /><input value={q} onChange={e => setQ(e.target.value)} type="search" placeholder="Назва або артикул..." /></label>
      {!initialCategory && <select value={category} onChange={e => setCategory(e.target.value)} aria-label="Категорія"><option value="">Усі категорії</option>{categories.map(c => <option value={c.slug} key={c.slug}>{c.name}</option>)}</select>}
      <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Наявність"><option value="">Будь-яка наявність</option><option>В наявності</option><option>Під замовлення</option><option>Немає в наявності</option></select>
      <select value={sort} onChange={e => setSort(e.target.value)} aria-label="Сортування"><option value="newest">Спочатку нові</option><option value="price_asc">Від дешевих</option><option value="price_desc">Від дорогих</option><option value="name">За назвою</option></select>
      <span><SlidersHorizontal /> Знайдено: {products.length}</span>
    </div>
    {error ? <div className="empty-state"><h2>Не вдалося завантажити каталог</h2><p>{error}. Перевірте, що backend запущений.</p></div> : loading ? <div className="loading-state">Завантаження товарів…</div> : products.length ? <div className="product-grid">{products.map(p => <ProductCard product={p} key={p.id} />)}</div> : <div className="empty-state"><h2>Нічого не знайдено</h2><p>Змініть пошуковий запит або фільтри.</p><button className="button button--outline" onClick={() => { setQ(""); setStatus(""); if (!initialCategory) setCategory(""); }}>Скинути фільтри</button></div>}
  </>;
}
