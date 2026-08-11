"use client";
import { FormEvent, useEffect, useState } from "react";
import { ImagePlus, Plus, Save, Trash2, UploadCloud } from "lucide-react";
import { API_URL, api, authHeaders, Product } from "@/lib/api";
import { categories } from "@/data/catalog";
import { AdminShell } from "./shell";

type Attribute = { id: number; title: string; value: string };
const empty = { name: "", slug: "", category: "", sku: "", price: "", oldPrice: "", status: "В наявності", image: "", description: "" };

export function AdminProductForm({ productId }: { productId?: number }) {
  const [form, setForm] = useState(empty);
  const [attributes, setAttributes] = useState<Attribute[]>([{ id: 1, title: "Виробник", value: "" }]);
  const [message, setMessage] = useState(""); const [error, setError] = useState("");
  const [saving, setSaving] = useState(false); const [uploading, setUploading] = useState(false);
  const set = (key: keyof typeof empty, value: string) => setForm(current => ({ ...current, [key]: value }));

  useEffect(() => { if (!productId) return; api<Product>(`/products/${productId}`).then(product => {
    setForm({ name: product.name, slug: product.slug, category: product.category, sku: product.sku || "", price: String(product.price), oldPrice: product.oldPrice ? String(product.oldPrice) : "", status: product.status, image: product.image, description: product.description });
    setAttributes(Object.entries(product.specs || {}).map(([title, value], index) => ({ id: index + 1, title, value })));
  }).catch(e => setError(e.message)); }, [productId]);

  const slugify = (value: string) => value.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  async function uploadImage(file?: File) {
    if (!file) return; setError(""); setMessage("");
    if (!file.type.startsWith("image/")) return setError("Оберіть файл зображення");
    if (file.size > 5 * 1024 * 1024) return setError("Зображення має бути не більше 5 МБ");
    setUploading(true);
    try {
      const body = new FormData(); body.append("image", file);
      const response = await fetch(`${API_URL}/uploads/image`, { method: "POST", headers: authHeaders(), body });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || "Не вдалося завантажити зображення");
      set("image", result.data.url); setMessage("Зображення успішно завантажено");
    } catch (e) { setError(e instanceof Error ? e.message : "Помилка завантаження"); }
    finally { setUploading(false); }
  }
  async function submit(e: FormEvent) {
    e.preventDefault(); setSaving(true); setError(""); setMessage("");
    const specs = Object.fromEntries(attributes.filter(a => a.title.trim() && a.value.trim()).map(a => [a.title.trim(), a.value.trim()]));
    try {
      await api(productId ? `/products/${productId}` : "/products", { method: productId ? "PATCH" : "POST", headers: authHeaders(), body: JSON.stringify({ ...form, price: Number(form.price), oldPrice: form.oldPrice ? Number(form.oldPrice) : null, specs }) });
      setMessage(productId ? "Зміни збережено" : "Товар створено");
      if (!productId) setTimeout(() => { window.location.href = "/admin/products"; }, 500);
    } catch (e) { setError(e instanceof Error ? e.message : "Помилка збереження"); }
    finally { setSaving(false); }
  }
  const updateAttribute = (id: number, change: Partial<Attribute>) => setAttributes(items => items.map(item => item.id === id ? { ...item, ...change } : item));

  return <AdminShell title={productId ? "Редагування товару" : "Новий товар"}>
    <form className="admin-form" onSubmit={submit}>
      <div className="admin-form__heading"><div><span>Керування каталогом</span><h1>{productId ? "Редагувати товар" : "Додати новий товар"}</h1><p>Усі зміни одразу потрапляють у каталог.</p></div><div className="admin-form__actions"><a className="admin-button admin-button--ghost" href="/admin/products">Скасувати</a><button disabled={saving || uploading} className="admin-button admin-button--primary"><Save />{saving ? "Збереження…" : "Зберегти"}</button></div></div>
      {error && <p className="form-error">{error}</p>}{message && <p className="form-success">{message}</p>}
      <div className="admin-layout"><div className="admin-layout__main">
        <section className="admin-card"><div className="admin-card__heading"><span>01</span><div><h2>Основна інформація</h2></div></div><div className="admin-fields">
          <label className="admin-field admin-field--full"><span>Назва</span><input required value={form.name} onChange={e => { set("name", e.target.value); if (!productId) set("slug", slugify(e.target.value)); }} /></label>
          <label className="admin-field"><span>Slug (латиницею)</span><input required pattern="[a-z0-9]+(?:-[a-z0-9]+)*" value={form.slug} onChange={e => set("slug", e.target.value)} /></label>
          <label className="admin-field"><span>Артикул</span><input value={form.sku} onChange={e => set("sku", e.target.value)} /></label>
          <label className="admin-field"><span>Категорія</span><select required value={form.category} onChange={e => set("category", e.target.value)}><option value="">Оберіть категорію</option>{categories.map(c => <option value={c.slug} key={c.slug}>{c.name}</option>)}</select></label>
          <label className="admin-field admin-field--full"><span>Опис</span><textarea required rows={6} value={form.description} onChange={e => set("description", e.target.value)} /></label>
        </div></section>
        <section className="admin-card"><div className="admin-card__heading admin-card__heading--action"><div><h2>Характеристики</h2></div><button className="admin-button admin-button--outline" type="button" onClick={() => setAttributes(items => [...items, { id: Date.now(), title: "", value: "" }])}><Plus />Додати поле</button></div><div className="attribute-list">{attributes.map((attribute, index) => <div className="attribute-row" key={attribute.id}><span className="attribute-row__number">{String(index + 1).padStart(2, "0")}</span><label className="admin-field"><span>Назва</span><input value={attribute.title} onChange={e => updateAttribute(attribute.id, { title: e.target.value })} /></label><label className="admin-field"><span>Значення</span><input value={attribute.value} onChange={e => updateAttribute(attribute.id, { value: e.target.value })} /></label><button className="attribute-row__remove" type="button" onClick={() => setAttributes(items => items.filter(item => item.id !== attribute.id))}><Trash2 /></button></div>)}</div></section>
      </div><aside className="admin-layout__side">
        <section className="admin-card"><div className="admin-card__heading"><span>02</span><div><h2>Ціна та статус</h2></div></div><div className="admin-fields"><label className="admin-field"><span>Ціна, ₴</span><input required type="number" min="0" step="0.01" value={form.price} onChange={e => set("price", e.target.value)} /></label><label className="admin-field"><span>Стара ціна</span><input type="number" min="0" step="0.01" value={form.oldPrice} onChange={e => set("oldPrice", e.target.value)} /></label><label className="admin-field admin-field--full"><span>Статус</span><select value={form.status} onChange={e => set("status", e.target.value)}><option>В наявності</option><option>Під замовлення</option><option>Немає в наявності</option></select></label></div></section>
        <section className="admin-card"><div className="admin-card__heading"><span>03</span><div><h2>Зображення</h2><p>JPG, PNG, WEBP або GIF до 5 МБ</p></div></div>
          <label className="image-upload-zone" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); uploadImage(e.dataTransfer.files[0]); }}><input type="file" accept="image/jpeg,image/png,image/webp,image/gif" onChange={e => uploadImage(e.target.files?.[0])} /><span>{uploading ? <UploadCloud /> : <ImagePlus />}</span><strong>{uploading ? "Завантаження…" : "Оберіть або перетягніть фото"}</strong><small>Фото надійно зберігатиметься у Cloudflare R2</small></label>
          {form.image && <div className="admin-upload-preview"><img src={form.image} alt="Попередній перегляд" /><button type="button" onClick={() => set("image", "")}><Trash2 /> Видалити</button></div>}
        </section>
      </aside></div>
    </form>
  </AdminShell>;
}
