import { BarChart3, Package, ShoppingBag, TrendingUp } from "lucide-react";
import { AdminShell } from "./shell";

export const metadata = { title: "Адмін-панель — HV Garage Shop" };

export default function AdminPage() {
  return (
    <AdminShell title="Огляд">
      <div className="admin-dashboard">
        <div className="admin-page-heading"><div><span>Адмін-панель</span><h1>Огляд магазину</h1><p>Коротка інформація про каталог і товари.</p></div></div>
        <div className="admin-stats">
          <article><Package /><div><small>Усього товарів</small><strong>4</strong></div></article>
          <article><ShoppingBag /><div><small>Категорій</small><strong>7</strong></div></article>
          <article><TrendingUp /><div><small>В наявності</small><strong>4</strong></div></article>
          <article><BarChart3 /><div><small>Переглядів</small><strong>1 248</strong></div></article>
        </div>
        <section className="admin-card"><div className="admin-card__heading"><span>01</span><div><h2>Швидкі дії</h2><p>Керування наповненням магазину</p></div></div><div className="admin-quick-actions"><a href="/admin/products/new">Додати товар</a><a href="/admin/products">Переглянути товари</a><a href="/admin/categories">Керувати категоріями</a></div></section>
      </div>
    </AdminShell>
  );
}
