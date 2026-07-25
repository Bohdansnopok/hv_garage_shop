import { Edit3, Plus, Search, Trash2 } from "lucide-react";
import { products } from "@/data/catalog";
import { AdminShell } from "../shell";

export default function AdminProductsPage() {
  return <AdminShell title="Товари"><div className="admin-page-heading"><div><span>Каталог</span><h1>Товари</h1><p>Перегляд і керування товарами магазину.</p></div><a className="admin-button admin-button--primary" href="/admin/products/new"><Plus />Додати товар</a></div>
    <section className="admin-card"><label className="admin-table-search"><Search /><input type="search" placeholder="Пошук за назвою або артикулом" /></label><div className="admin-table">
      <div className="admin-table__head"><span>Товар</span><span>Ціна</span><span>Статус</span><span>Дії</span></div>
      {products.map(product => <div className="admin-table__row" key={product.slug}><span><img src={product.image} alt="" /><strong>{product.name}</strong></span><span>{product.price}</span><span className="availability">В наявності</span><span><a href={`/products/${product.slug}`} aria-label="Переглянути"><Edit3 /></a><button type="button" aria-label="Видалити"><Trash2 /></button></span></div>)}
    </div></section>
  </AdminShell>;
}
