import { BadgeCheck, Headphones, ShieldCheck } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";

export const metadata = { title: "Про нас — HV Garage Shop" };

export default function AboutPage() {
  return <main><SiteHeader />
    <section className="page-hero"><div className="container"><span>Про магазин</span><h1>Технології для вашого авто</h1><p>Допомагаємо знаходити рішення, які справді роблять щоденні поїздки кращими.</p></div></section>
    <section className="content-page section"><div className="container content-page__grid"><div><span className="section-label">HV Garage Shop</span><h2>Ваш надійний партнер у світі авто</h2></div><div><p>Ми спеціалізуємося на автомобільній електроніці, мультимедіа, світлі, звуці та системах безпечного паркування. Ретельно формуємо асортимент і допомагаємо підібрати обладнання під конкретне авто та потреби водія.</p><p>Наш пріоритет — зрозуміла консультація, перевірена якість і чесна ціна без зайвих складнощів.</p></div></div></section>
    <section className="section section--dark"><div className="container about-values"><article><ShieldCheck /><h3>Гарантія</h3><p>Відповідаємо за якість запропонованих товарів.</p></article><article><BadgeCheck /><h3>Перевірений вибір</h3><p>Працюємо з надійними рішеннями для різних авто.</p></article><article><Headphones /><h3>Підтримка</h3><p>Допомагаємо до та після придбання обладнання.</p></article></div></section>
    <SiteFooter /></main>;
}
