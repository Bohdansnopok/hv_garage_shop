"use client";
import { FormEvent, useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { api } from "@/lib/api";

export function ContactForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success">("idle");
  const [error, setError] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(""); setStatus("sending");
    const form = event.currentTarget; const data = new FormData(form);
    try {
      await api("/contact", { method: "POST", body: JSON.stringify({ name: data.get("name"), phone: data.get("phone"), message: data.get("message"), website: data.get("website") }) });
      form.reset(); setStatus("success");
    } catch (e) { setError(e instanceof Error ? e.message : "Не вдалося надіслати заявку"); setStatus("idle"); }
  }
  return <form className="contact-form" onSubmit={submit}>
    <div className="contact-form__heading"><span><Send /></span><div><h2>Залишити заявку</h2><p>Ми отримаємо її на пошту й зв’яжемося з вами.</p></div></div>
    <label><span>Ваше ім&apos;я</span><input name="name" type="text" minLength={2} maxLength={80} autoComplete="name" placeholder="Ім’я" required /></label>
    <label><span>Телефон</span><input name="phone" type="tel" pattern="[+0-9 ()-]{9,20}" autoComplete="tel" placeholder="+380" required /></label>
    <label><span>Повідомлення</span><textarea name="message" rows={5} maxLength={1500} placeholder="Що вас цікавить?" /></label>
    <label className="contact-form__trap" aria-hidden="true"><span>Website</span><input name="website" tabIndex={-1} autoComplete="off" /></label>
    {error && <p className="form-error" role="alert">{error}</p>}
    {status === "success" && <p className="form-success" role="status"><CheckCircle2 /> Дякуємо! Заявку надіслано. Скоро ми вам зателефонуємо.</p>}
    <button className="button button--primary" disabled={status === "sending"} type="submit"><Send />{status === "sending" ? "Надсилаємо…" : "Надіслати заявку"}</button>
  </form>;
}
