"use client";
import { useEffect, useState } from "react";
import { Edit3, Eye, Plus, Search, Trash2 } from "lucide-react";
import { api, authHeaders, money, Product } from "@/lib/api";
import { AdminShell } from "../shell";

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]); const [q, setQ] = useState(""); const [error, setError] = useState(""); const [busy, setBusy] = useState(false);
  const load = () => api<Product[]>(`/products?q=${encodeURIComponent(q)}`).then(setProducts).catch(e => setError(e.message));
  useEffect(() => { const timer = setTimeout(load, 200); return () => clearTimeout(timer); }, [q]);
  async function remove(product: Product) { if (!confirm(`Видалити «${product.name}»? Цю дію не можна скасувати.`)) return; setBusy(true); setError(""); try { await api(`/products/${product.id}`, { method: "DELETE", headers: authHeaders() }); setProducts(items => items.filter(p => p.id !== product.id)); } catch (e) { setError(e instanceof Error ? e.message : "Не вдалося видалити"); } finally { setBusy(false); } }
  return <AdminShell title="Товари"><div className="admin-page-heading"><div><span>Каталог</span><h1>Товари</h1><p>{products.length} позицій за поточним запитом.</p></div><a className="admin-button admin-button--primary" href="/admin/products/new"><Plus />Додати товар</a></div>{error && <p className="form-error">{error}</p>}<section className="admin-card"><label className="admin-table-search"><Search /><input value={q} onChange={e => setQ(e.target.value)} type="search" placeholder="Пошук за назвою або артикулом" /></label><div className="admin-table"><div className="admin-table__head"><span>Товар</span><span>Ціна</span><span>Статус</span><span>Дії</span></div>{products.map(product => <div className="admin-table__row" key={product.id}><span><img src={product.image} alt="" /><strong>{product.name}<small>{product.sku}</small></strong></span><span>{money(product.price)}</span><span className="availability">{product.status}</span><span><a href={`/products/${product.slug}`} aria-label="Переглянути"><Eye /></a><a href={`/admin/products/${product.id}/edit`} aria-label="Редагувати"><Edit3 /></a><button disabled={busy} onClick={() => remove(product)} type="button" aria-label="Видалити"><Trash2 /></button></span></div>)}</div></section></AdminShell>;
}
