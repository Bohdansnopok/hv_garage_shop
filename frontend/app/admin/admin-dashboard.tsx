"use client";
import { useEffect, useState } from "react";
import { BarChart3, Package, ShoppingBag, TrendingUp } from "lucide-react";
import { api, authHeaders, money, Stats } from "@/lib/api";
import { AdminShell } from "./shell";

export function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null); const [error, setError] = useState("");
  useEffect(() => { api<Stats>("/products/stats", { headers: authHeaders() }).then(setStats).catch(e => setError(e.message)); }, []);
  const cards = [[Package, "Усього товарів", stats?.totalProducts], [ShoppingBag, "Категорій з товарами", stats?.totalCategories], [TrendingUp, "В наявності", stats?.inStock], [BarChart3, "Вартість каталогу", stats ? money(stats.catalogValue) : undefined]] as const;
  return <AdminShell title="Огляд"><div className="admin-dashboard"><div className="admin-page-heading"><div><span>Адмін-панель</span><h1>Огляд магазину</h1><p>Актуальні показники каталогу з бази даних.</p></div></div>{error && <p className="form-error">{error}</p>}<div className="admin-stats">{cards.map(([Icon,label,value]) => <article key={label}><Icon /><div><small>{label}</small><strong>{value ?? "…"}</strong></div></article>)}</div><section className="admin-card"><div className="admin-card__heading"><span>01</span><div><h2>Швидкі дії</h2><p>Керування наповненням магазину</p></div></div><div className="admin-quick-actions"><a href="/admin/products/new">Додати товар</a><a href="/admin/products">Переглянути товари</a><a href="/catalog">Перевірити каталог</a></div></section></div></AdminShell>;
}
