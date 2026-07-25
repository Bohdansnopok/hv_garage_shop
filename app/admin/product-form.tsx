"use client";

import { useState } from "react";
import {
  ArrowLeft,
  ChevronDown,
  ImagePlus,
  LayoutDashboard,
  Package,
  Plus,
  Save,
  Settings,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Logo } from "@/components/logo";

type Attribute = {
  id: number;
  title: string;
  value: string;
};

const initialAttributes: Attribute[] = [
  { id: 1, title: "Виробник", value: "" },
  { id: 2, title: "Гарантія", value: "" },
];

export function AdminProductForm() {
  const [attributes, setAttributes] = useState(initialAttributes);
  const [nextId, setNextId] = useState(3);

  const addAttribute = () => {
    setAttributes((current) => [
      ...current,
      { id: nextId, title: "", value: "" },
    ]);
    setNextId((current) => current + 1);
  };

  const updateAttribute = (
    id: number,
    field: "title" | "value",
    value: string,
  ) => {
    setAttributes((current) =>
      current.map((attribute) =>
        attribute.id === id ? { ...attribute, [field]: value } : attribute,
      ),
    );
  };

  const removeAttribute = (id: number) => {
    setAttributes((current) =>
      current.filter((attribute) => attribute.id !== id),
    );
  };

  return (
    <main className="admin">
      <aside className="admin-sidebar">
        <a className="admin-sidebar__logo" href="/">
          <Logo />
        </a>

        <nav className="admin-nav" aria-label="Навігація адмін-панелі">
          <a href="#">
            <LayoutDashboard /> Огляд
          </a>
          <a className="is-active" href="#">
            <Package /> Товари
          </a>
          <a href="#">
            <ShoppingBag /> Категорії
          </a>
          <a href="#">
            <Settings /> Налаштування
          </a>
        </nav>

        <div className="admin-sidebar__footer">
          <span>HV Garage Shop</span>
          <small>Frontend preview</small>
        </div>
      </aside>

      <section className="admin-content">
        <header className="admin-topbar">
          <div>
            <a href="/">
              <ArrowLeft /> Повернутися до магазину
            </a>
            <span>/</span>
            <strong>Новий товар</strong>
          </div>
          <div className="admin-topbar__user">
            <span>AD</span>
            <div>
              <strong>Адміністратор</strong>
              <small>Локальний режим</small>
            </div>
          </div>
        </header>

        <form className="admin-form" onSubmit={(event) => event.preventDefault()}>
          <div className="admin-form__heading">
            <div>
              <span>Керування каталогом</span>
              <h1>Додати новий товар</h1>
              <p>
                Заповніть основну інформацію та створіть потрібні
                характеристики.
              </p>
            </div>
            <div className="admin-form__actions">
              <button className="admin-button admin-button--ghost" type="button">
                Скасувати
              </button>
              <button className="admin-button admin-button--primary" type="submit">
                <Save /> Зберегти товар
              </button>
            </div>
          </div>

          <div className="admin-layout">
            <div className="admin-layout__main">
              <section className="admin-card">
                <div className="admin-card__heading">
                  <span>01</span>
                  <div>
                    <h2>Основна інформація</h2>
                    <p>Назва, опис і категорія товару</p>
                  </div>
                </div>

                <div className="admin-fields">
                  <label className="admin-field admin-field--full">
                    <span>Назва товару</span>
                    <input
                      type="text"
                      placeholder="Наприклад, LED лампи H7 Ultra Vision"
                    />
                  </label>

                  <label className="admin-field">
                    <span>Категорія</span>
                    <div className="admin-select">
                      <select defaultValue="">
                        <option value="" disabled>
                          Оберіть категорію
                        </option>
                        <option>Автозвук</option>
                        <option>Автосвітло</option>
                        <option>Відеореєстратори</option>
                        <option>Камери паркування</option>
                        <option>Мультимедіа</option>
                        <option>Паркувальні радари</option>
                        <option>Штатні головні пристрої</option>
                      </select>
                      <ChevronDown />
                    </div>
                  </label>

                  <label className="admin-field">
                    <span>Артикул</span>
                    <input type="text" placeholder="HV-00001" />
                  </label>

                  <label className="admin-field admin-field--full">
                    <span>Опис товару</span>
                    <textarea
                      rows={7}
                      placeholder="Додайте короткий опис товару..."
                    />
                    <small>Рекомендовано до 1000 символів</small>
                  </label>
                </div>
              </section>

              <section className="admin-card">
                <div className="admin-card__heading admin-card__heading--action">
                  <div className="admin-card__title">
                    <span>02</span>
                    <div>
                      <h2>Характеристики</h2>
                      <p>Довільні заголовки та значення</p>
                    </div>
                  </div>
                  <button
                    className="admin-button admin-button--outline"
                    type="button"
                    onClick={addAttribute}
                  >
                    <Plus /> Додати поле
                  </button>
                </div>

                <div className="attribute-list">
                  {attributes.map((attribute, index) => (
                    <div className="attribute-row" key={attribute.id}>
                      <span className="attribute-row__number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <label className="admin-field">
                        <span>Заголовок</span>
                        <input
                          type="text"
                          value={attribute.title}
                          placeholder="Наприклад, Потужність"
                          onChange={(event) =>
                            updateAttribute(
                              attribute.id,
                              "title",
                              event.target.value,
                            )
                          }
                        />
                      </label>
                      <label className="admin-field">
                        <span>Значення</span>
                        <input
                          type="text"
                          value={attribute.value}
                          placeholder="Наприклад, 65 Вт"
                          onChange={(event) =>
                            updateAttribute(
                              attribute.id,
                              "value",
                              event.target.value,
                            )
                          }
                        />
                      </label>
                      <button
                        className="attribute-row__remove"
                        type="button"
                        aria-label="Видалити характеристику"
                        onClick={() => removeAttribute(attribute.id)}
                      >
                        <Trash2 />
                      </button>
                    </div>
                  ))}

                  {attributes.length === 0 && (
                    <div className="attribute-empty">
                      <p>Характеристик ще немає</p>
                      <button type="button" onClick={addAttribute}>
                        <Plus /> Додати перше поле
                      </button>
                    </div>
                  )}
                </div>
              </section>
            </div>

            <aside className="admin-layout__side">
              <section className="admin-card">
                <div className="admin-card__heading">
                  <span>03</span>
                  <div>
                    <h2>Ціна та статус</h2>
                    <p>Вартість і доступність</p>
                  </div>
                </div>
                <div className="admin-fields">
                  <label className="admin-field">
                    <span>Ціна, ₴</span>
                    <input type="number" min="0" placeholder="0" />
                  </label>
                  <label className="admin-field">
                    <span>Стара ціна, ₴</span>
                    <input type="number" min="0" placeholder="0" />
                  </label>
                  <label className="admin-field admin-field--full">
                    <span>Статус</span>
                    <div className="admin-select">
                      <select defaultValue="available">
                        <option value="available">В наявності</option>
                        <option value="order">Під замовлення</option>
                        <option value="unavailable">Немає в наявності</option>
                      </select>
                      <ChevronDown />
                    </div>
                  </label>
                </div>
              </section>

              <section className="admin-card">
                <div className="admin-card__heading">
                  <span>04</span>
                  <div>
                    <h2>Зображення</h2>
                    <p>Фото товару</p>
                  </div>
                </div>
                <label className="image-dropzone">
                  <input type="file" accept="image/png,image/jpeg,image/webp" />
                  <span><ImagePlus /></span>
                  <strong>Завантажити фото</strong>
                  <small>PNG, JPG або WEBP до 10 МБ</small>
                </label>
              </section>

              <div className="admin-notice">
                <strong>Тільки frontend</strong>
                <p>
                  Дані не надсилаються на сервер і скинуться після
                  перезавантаження сторінки.
                </p>
              </div>
            </aside>
          </div>
        </form>
      </section>
    </main>
  );
}
