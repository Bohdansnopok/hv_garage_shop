import { Save } from "lucide-react";
import { AdminShell } from "../shell";

export default function AdminSettingsPage() {
  return <AdminShell title="Налаштування"><div className="admin-page-heading"><div><span>Магазин</span><h1>Налаштування</h1><p>Основні контактні дані та інформація магазину.</p></div></div>
    <form className="admin-card admin-settings"><div className="admin-fields"><label className="admin-field admin-field--full"><span>Назва магазину</span><input defaultValue="HV Garage Shop" /></label><label className="admin-field"><span>Телефон</span><input defaultValue="+380965821735" /></label><label className="admin-field"><span>Telegram</span><input defaultValue="@snophikj_w" /></label><label className="admin-field"><span>Instagram</span><input defaultValue="@bogdan_snopok" /></label><label className="admin-field"><span>Email</span><input type="email" placeholder="shop@example.com" /></label></div><button className="admin-button admin-button--primary" type="button"><Save />Зберегти</button></form>
  </AdminShell>;
}
