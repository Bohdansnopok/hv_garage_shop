"use client";
import { FormEvent, useEffect, useState } from "react";
import { ShieldCheck, Trash2, UserPlus, Users } from "lucide-react";
import { api, authHeaders } from "@/lib/api";
import { AdminShell } from "../shell";

type User = { id: number; name: string; email: string; role: "admin" | "customer"; createdAt: string };

export default function AdminSettingsPage() {
  const [users, setUsers] = useState<User[]>([]); const [error, setError] = useState(""); const [message, setMessage] = useState(""); const [busy, setBusy] = useState(false);
  const load = () => api<User[]>("/auth/users", { headers: authHeaders() }).then(setUsers).catch(e => setError(e.message));
  useEffect(() => { load(); }, []);

  async function addAdmin(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(""); setMessage("");
    const form = event.currentTarget; const data = new FormData(form);
    try {
      await api("/auth/admins", { method: "POST", headers: authHeaders(), body: JSON.stringify({ email: data.get("email"), name: data.get("name"), password: data.get("password") }) });
      setMessage("Адміністратора додано"); form.reset(); await load();
    } catch (e) { setError(e instanceof Error ? e.message : "Не вдалося додати адміністратора"); }
    finally { setBusy(false); }
  }

  async function revoke(user: User) {
    if (!confirm(`Забрати права адміністратора у ${user.email}?`)) return;
    setError("");
    try { await api(`/auth/admins/${user.id}`, { method: "DELETE", headers: authHeaders() }); await load(); }
    catch (e) { setError(e instanceof Error ? e.message : "Не вдалося змінити роль"); }
  }

  const admins = users.filter(user => user.role === "admin");
  return <AdminShell title="Адміністратори">
    <div className="admin-page-heading"><div><span>Доступ</span><h1>Адміністратори</h1><p>Керуйте доступом до товарів і статистики магазину.</p></div></div>
    {error && <p className="form-error">{error}</p>}{message && <p className="form-success">{message}</p>}
    <div className="admin-settings-grid">
      <form className="admin-card" onSubmit={addAdmin}><div className="admin-card__heading"><span><UserPlus /></span><div><h2>Призначити за email</h2><p>Якщо користувач вже існує, пароль не потрібен.</p></div></div><div className="admin-fields"><label className="admin-field admin-field--full"><span>Email</span><input name="email" type="email" required placeholder="manager@example.com" /></label><label className="admin-field"><span>Ім’я нового адміна</span><input name="name" placeholder="Менеджер" /></label><label className="admin-field"><span>Пароль нового адміна</span><input name="password" type="password" minLength={8} placeholder="Надійний пароль від 8 символів" /></label></div><button disabled={busy} className="admin-button admin-button--primary"><UserPlus />{busy ? "Додаємо…" : "Додати адміністратора"}</button></form>
      <section className="admin-card"><div className="admin-card__heading"><span><Users /></span><div><h2>Активні адміністратори</h2><p>{admins.length} облікових записів із доступом</p></div></div><div className="admin-user-list">{admins.map(user => <article key={user.id}><span><ShieldCheck /></span><div><strong>{user.name}</strong><small>{user.email}</small></div><button type="button" onClick={() => revoke(user)} aria-label={`Забрати права у ${user.email}`}><Trash2 /></button></article>)}</div></section>
    </div>
  </AdminShell>;
}
