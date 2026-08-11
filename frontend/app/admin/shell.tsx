import { ClipboardList, LayoutDashboard, Package, Settings, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/logo";
import { AdminAuth } from "@/components/admin-auth";

export function AdminShell({ children, title }: { children: React.ReactNode; title: string }) {
  return <AdminAuth><main className="admin">
    <aside className="admin-sidebar">
      <a className="admin-sidebar__logo" href="/"><Logo /></a>
      <nav className="admin-nav">
        <a href="/admin"><LayoutDashboard />Огляд</a>
        <a href="/admin/products"><Package />Товари</a>
        <a href="/admin/orders"><ClipboardList />Замовлення</a>
        <a href="/admin/categories"><ShoppingBag />Категорії</a>
        <a href="/admin/settings"><Settings />Адміністратори</a>
      </nav>
    </aside>
    <section className="admin-content">
      <header className="admin-topbar"><div><a href="/">HV Garage Shop</a><span>/</span><strong>{title}</strong></div><div className="admin-topbar__user"><span>AD</span><div><strong>Адміністратор</strong></div></div></header>
      <div className="admin-static-content">{children}</div>
    </section>
  </main></AdminAuth>;
}
