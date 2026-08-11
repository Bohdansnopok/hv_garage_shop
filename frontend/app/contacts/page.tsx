import { Instagram, MapPin, Phone, Send } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
// Contact form is temporarily disabled. Keep the component for easy restoration.
// import { ContactForm } from "./contact-form";

export const metadata = { title: "Контакти — HV Garage Shop" };

export default function ContactsPage() {
  return <main><SiteHeader />
    <section className="page-hero"><div className="container"><span>Контакти</span><h1>Завжди на зв&apos;язку</h1><p>Напишіть або зателефонуйте — допоможемо підібрати потрібне обладнання.</p></div></section>
    <section className="contact-page section"><div className="container contact-page__grid contact-page__grid--form-disabled">
      <div className="contact-cards"><a href="tel:+380965821735"><Phone /><span><small>Телефон</small><strong>+380 96 582 17 35</strong></span></a><a href="https://t.me/snophikj_w"><Send /><span><small>Telegram</small><strong>@snophikj_w</strong></span></a><a href="https://instagram.com/bogdan_snopok"><Instagram /><span><small>Instagram</small><strong>@bogdan_snopok</strong></span></a><div><MapPin /><span><small>Працюємо</small><strong>По всій Україні</strong></span></div></div>
      {/* <ContactForm /> */}
    </div></section>
    <SiteFooter /></main>;
}
