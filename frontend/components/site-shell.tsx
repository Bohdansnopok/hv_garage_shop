import { Instagram, Menu, Phone, Search, Send, ShoppingBag } from "lucide-react";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a href="/" className="header__logo"><Logo /></a>
        <nav className="nav" aria-label="Головна навігація">
          <a href="/catalog">Каталог</a>
          <a href="/about">Про нас</a>
          <a href="/contacts">Контакти</a>
        </nav>
        <form className="search" action="/catalog">
          <Search aria-hidden="true" />
          <span className="sr-only">Пошук товарів</span>
          <input type="search" name="search" placeholder="Пошук товарів" />
        </form>
        <div className="header__social">
          <a href="https://t.me/snophikj_w" aria-label="Telegram"><Send /></a>
          <a href="https://instagram.com/bogdan_snopok" aria-label="Instagram"><Instagram /></a>
          <a href="tel:+380965821735">+38 096 582 17 35</a>
        </div>
        <button className="icon-button" type="button" aria-label="Кошик"><ShoppingBag /></button>
        <button className="icon-button header__menu" type="button" aria-label="Меню"><Menu /></button>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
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
  );
}
