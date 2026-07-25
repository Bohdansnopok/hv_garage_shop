import { Edit3, Plus } from "lucide-react";
import { categories } from "@/data/catalog";
import { AdminShell } from "../shell";

export default function AdminCategoriesPage() {
  return <AdminShell title="Категорії"><div className="admin-page-heading"><div><span>Структура каталогу</span><h1>Категорії</h1><p>Основні напрямки товарів магазину.</p></div><button className="admin-button admin-button--primary"><Plus />Додати категорію</button></div>
    <div className="admin-category-grid">{categories.map(category => <article className="admin-category-item" key={category.slug}><img src={category.image} alt="" /><div><h2>{category.name}</h2><p>{category.description}</p></div><button aria-label="Редагувати"><Edit3 /></button></article>)}</div>
  </AdminShell>;
}
