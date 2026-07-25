import {
  ArrowRight,
  BadgeCheck,
  Check,
  Headphones,
  Instagram,
  Menu,
  Phone,
  Search,
  Send,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tags,
  Truck,
} from "lucide-react";
import { Logo } from "@/components/logo";

const categories = [
  { name: "Автозвук", slug: "car-audio", image: "/images/categories/car-audio.png" },
  { name: "Автосвітло", slug: "car-lighting", image: "/images/categories/car-lighting.png" },
  { name: "Відеореєстратори", slug: "dashcams", image: "/images/categories/dashcams.png" },
  { name: "Камери паркування", slug: "parking-cameras", image: "/images/categories/parking-cameras.png" },
  { name: "Мультимедіа", slug: "multimedia", image: "/images/categories/multimedia.png" },
  { name: "Паркувальні радари", slug: "parking-sensors", image: "/images/categories/parking-sensors.png" },
  { name: "Штатні головні пристрої", slug: "head-units", image: "/images/categories/head-units.png" },
];

const products = [
  { name: "Автомагнітола Pioneer MVH-S120", slug: "pioneer-mvh-s120", price: "3 290 ₴", tag: "Хіт" },
  { name: "LED лампи H7 Ultra Vision", slug: "led-h7-ultra-vision", price: "1 850 ₴", tag: "Новинка" },
  { name: "Відеореєстратор RoadCam Pro", slug: "roadcam-pro", price: "4 490 ₴", tag: "" },
  { name: "Камера заднього виду AHD", slug: "rear-camera-ahd", price: "1 290 ₴", tag: "" },
];

const benefits = [
  { label: "Гарантія", text: "На весь асортимент", icon: ShieldCheck },
  { label: "Відправка по Україні", text: "Швидко та надійно", icon: Truck },
  { label: "Якісний товар", text: "Перевірені бренди", icon: BadgeCheck },
  { label: "Допомога у підборі", text: "Професійна консультація", icon: Headphones },
  { label: "Доступні ціни", text: "Чесна вартість", icon: Tags },
];

function Placeholder({ text }: { text: string }) {
  return (
    <div className="placeholder">
      <Sparkles aria-hidden="true" />
      <span>{text}</span>
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <header className="header">
        <div className="container header__inner">
          <a href="/" className="header__logo"><Logo /></a>
          <nav className="nav" aria-label="Головна навігація">
            <a href="/catalog">Каталог</a>
            <a href="/about">Про нас</a>
            <a href="/contacts">Контакти</a>
          </nav>
          <label className="search">
            <Search aria-hidden="true" />
            <span className="sr-only">Пошук товарів</span>
            <input type="search" name="search" placeholder="Пошук товарів" />
          </label>
          <div className="header__social">
            <a href="https://t.me/snophikj_w" aria-label="Telegram"><Send /></a>
            <a href="https://instagram.com/bogdan_snopok" aria-label="Instagram"><Instagram /></a>
            <a href="tel:+380965821735">+38 096 582 17 35</a>
          </div>
          <button className="icon-button" type="button" aria-label="Кошик"><ShoppingBag /></button>
          <button className="icon-button header__menu" type="button" aria-label="Меню"><Menu /></button>
        </div>
      </header>

      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__content">
            <div className="eyebrow"><i /> Автотовари, яким довіряють</div>
            <h1>Все для<br />вашого <em>авто</em></h1>
            <p>Професійне обладнання та аксесуари, що роблять кожну поїздку комфортнішою, безпечнішою та яскравішою.</p>
            <div className="hero__actions">
              <a className="button button--primary" href="/catalog">Перейти до каталогу <ArrowRight /></a>
              <a className="button button--outline" href="/contacts">Зв&apos;язатися</a>
            </div>
          </div>
          <div className="hero__visual">
            <img src="/images/hv-garage-hero.png" alt="Чорний спортивний автомобіль у преміальному гаражі" />
            <div className="hero__image-overlay" />
          </div>
        </div>
      </section>

      <section id="catalog" className="section">
        <div className="container">
          <div className="section-heading">
            <div><span>Асортимент</span><h2>Категорії товарів</h2></div>
            <small>7 напрямків</small>
          </div>
          <div className="category-grid">
            {categories.map((category, index) => (
              <a
                className={`category-card ${index === 0 || index === 4 ? "category-card--wide" : ""}`}
                key={category.name}
                href={`/catalog/${category.slug}`}
                style={{ backgroundImage: `url("${category.image}")` }}
              >
                <div className="category-card__shade" />
                <span className="category-card__number">{String(index + 1).padStart(2, "0")}</span>
                <div className="category-card__content">
                  <h3>{category.name}</h3>
                  <span className="round-arrow"><ArrowRight /></span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--dark">
        <div className="container">
          <div className="section-heading">
            <div><span>Вибір клієнтів</span><h2>Популярні товари</h2></div>
          </div>
          <div className="product-grid">
            {products.map((product, index) => (
              <article className="product-card" key={product.name}>
                <div className="product-card__image">
                  <Placeholder text={`Товар ${String(index + 1).padStart(2, "0")}`} />
                  {product.tag && <b>{product.tag}</b>}
                </div>
                <div className="product-card__body">
                  <span className="availability"><Check /> В наявності</span>
                  <h3>{product.name}</h3>
                  <div className="product-card__footer">
                    <strong>{product.price}</strong>
                    <a className="button button--small button--outline" href={`/products/${product.slug}`}>Детальніше</a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="container benefits__grid">
          {benefits.map(({ label, text, icon: Icon }) => (
            <div className="benefit" key={label}>
              <span><Icon /></span>
              <div><h3>{label}</h3><p>{text}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="about">
        <div className="container">
          <div className="about__box">
            <div><span className="section-label">Про магазин</span><h2>Ваш надійний партнер у світі авто</h2></div>
            <div>
              <p>HV Garage Shop — магазин автомобільних товарів. У нас можна придбати автозвук, мультимедіа, автосвітло, камери, паркувальні системи та інші аксесуари для автомобіля.</p>
              <ul>
                {["Експертний підбір", "Перевірена якість", "Підтримка клієнтів"].map((item) => <li key={item}><Check />{item}</li>)}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <footer id="contacts" className="footer">
        <div className="container footer__grid">
          <div className="footer__brand"><Logo /><p>Все необхідне для комфорту, безпеки та технологічності вашого автомобіля.</p></div>
          <div><h3>Навігація</h3><nav><a href="/catalog">Каталог</a><a href="/about">Про нас</a><a href="/contacts">Контакти</a></nav></div>
          <div><h3>Контакти</h3><nav>
            <a href="tel:+380965821735"><Phone />+380 96 582 17 35</a>
            <a href="https://t.me/snophikj_w"><Send />@snophikj_w</a>
            <a href="https://instagram.com/bogdan_snopok"><Instagram />@bogdan_snopok</a>
          </nav></div>
        </div>
        <div className="footer__bottom"><div className="container"><span>© 2026 HV Garage Shop</span><span>Автотовари з характером</span></div></div>
      </footer>
    </main>
  );
}
