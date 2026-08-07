"use client";
import { FormEvent, useEffect, useState } from "react";
import { api } from "@/lib/api";

export function AdminAuth({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false); const [email, setEmail] = useState(""); const [password, setPassword] = useState(""); const [error, setError] = useState("");
  useEffect(() => { const token = localStorage.getItem("hv_admin_token"); if (!token) return; api("/auth/me", { headers: { Authorization: `Bearer ${token}` } }).then(() => setReady(true)).catch(() => localStorage.removeItem("hv_admin_token")); }, []);
  async function login(e: FormEvent) { e.preventDefault(); setError(""); try { const result = await api<{ token: string; user: { role: string } }>("/auth/login", { method: "POST", body: JSON.stringify({ email, password }) }); if (result.user.role !== "admin") throw new Error("Цей обліковий запис не має прав адміністратора"); localStorage.setItem("hv_admin_token", result.token); setReady(true); } catch (e) { setError(e instanceof Error ? e.message : "Помилка входу"); } }
  if (ready) return children;
  return <main className="admin-login"><form className="admin-card" onSubmit={login}><span>HV Garage Shop</span><h1>Вхід в адмін-панель</h1><p>Використайте адміністративний обліковий запис із backend.</p><label className="admin-field"><span>Email</span><input type="email" required value={email} onChange={e => setEmail(e.target.value)} /></label><label className="admin-field"><span>Пароль</span><input type="password" required value={password} onChange={e => setPassword(e.target.value)} /></label>{error && <p className="form-error">{error}</p>}<button className="admin-button admin-button--primary">Увійти</button></form></main>;
}
