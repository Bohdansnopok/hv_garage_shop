"use client";
import { useEffect, useState } from "react";
import { CheckCircle2, Clock3, XCircle } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/site-shell";
import { useCart } from "@/components/cart";
import { api } from "@/lib/api";

export default function CheckoutSuccess(){const [status,setStatus]=useState("processing");const [number,setNumber]=useState("");const {clear}=useCart();useEffect(()=>{const order=new URLSearchParams(location.search).get("order")||"";setNumber(order);let attempts=0;const check=()=>api<{paymentStatus:string}>(`/orders/status/${encodeURIComponent(order)}`).then(data=>{setStatus(data.paymentStatus);if(data.paymentStatus==="paid"){clear();return}if(++attempts<12)setTimeout(check,2000)}).catch(()=>setStatus("failed"));if(order)check();},[]);const paid=status==="paid";const failed=["failed","expired"].includes(status);return <main><SiteHeader/><section className="section"><div className="container payment-result">{paid?<CheckCircle2/>:failed?<XCircle/>:<Clock3/>}<span>{paid?"Оплату прийнято":failed?"Оплату не завершено":"Перевіряємо оплату"}</span><h1>{paid?"Дякуємо за замовлення!":failed?"Спробуйте оплатити ще раз":"Зачекайте кілька секунд…"}</h1><p>Номер замовлення: <strong>{number}</strong></p>{paid?<a className="button button--primary" href="/catalog">Продовжити покупки</a>:failed?<a className="button button--primary" href="/checkout">Повернутися до оплати</a>:null}</div></section><SiteFooter/></main>}
