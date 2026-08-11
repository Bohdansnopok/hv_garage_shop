"use client";
import { createContext, useContext, useEffect, useMemo, useState } from "react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { money, Product } from "@/lib/api";

export type CartItem = Pick<Product,"id"|"name"|"slug"|"price"|"image"|"status"> & { quantity:number };
type CartContextValue = { items:CartItem[]; count:number; total:number; open:boolean; setOpen:(value:boolean)=>void; add:(product:Product)=>void; change:(id:number,quantity:number)=>void; remove:(id:number)=>void; clear:()=>void };
const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children:React.ReactNode }) {
  const [items,setItems] = useState<CartItem[]>([]); const [open,setOpen] = useState(false); const [ready,setReady] = useState(false);
  useEffect(() => { try { setItems(JSON.parse(localStorage.getItem("hv_cart") || "[]")); } catch {} setReady(true); }, []);
  useEffect(() => { if (ready) localStorage.setItem("hv_cart",JSON.stringify(items)); }, [items,ready]);
  const value = useMemo<CartContextValue>(() => ({ items,count:items.reduce((s,i)=>s+i.quantity,0),total:items.reduce((s,i)=>s+Number(i.price)*i.quantity,0),open,setOpen,add:product=>{ setItems(current => { const found=current.find(i=>i.id===product.id); return found ? current.map(i=>i.id===product.id?{...i,quantity:Math.min(20,i.quantity+1)}:i) : [...current,{id:product.id,name:product.name,slug:product.slug,price:product.price,image:product.image,status:product.status,quantity:1}]; }); setOpen(true); },change:(id,quantity)=>setItems(current=>current.map(i=>i.id===id?{...i,quantity:Math.max(1,Math.min(20,quantity))}:i)),remove:id=>setItems(current=>current.filter(i=>i.id!==id)),clear:()=>setItems([]) }),[items,open]);
  return <CartContext.Provider value={value}>{children}<CartDrawer /></CartContext.Provider>;
}
export function useCart() { const value=useContext(CartContext); if(!value) throw new Error("CartProvider missing"); return value; }
export function CartButton() { const {count,setOpen}=useCart(); return <button className="icon-button cart-trigger" type="button" onClick={()=>setOpen(true)} aria-label={`Кошик, товарів: ${count}`}><ShoppingBag />{count>0&&<b>{count}</b>}</button>; }
function CartDrawer() { const {items,total,open,setOpen,change,remove}=useCart(); return <><button className={`cart-backdrop ${open?"is-open":""}`} onClick={()=>setOpen(false)} aria-label="Закрити кошик" /><aside className={`cart-drawer ${open?"is-open":""}`} aria-hidden={!open}><header><div><small>Ваше замовлення</small><h2>Кошик</h2></div><button onClick={()=>setOpen(false)}><X /></button></header><div className="cart-drawer__items">{items.length?items.map(item=><article key={item.id}><img src={item.image} alt=""/><div><a href={`/products/${item.slug}`}>{item.name}</a><strong>{money(item.price)}</strong><span><button onClick={()=>change(item.id,item.quantity-1)}><Minus /></button><b>{item.quantity}</b><button onClick={()=>change(item.id,item.quantity+1)}><Plus /></button></span></div><button onClick={()=>remove(item.id)} aria-label="Видалити"><Trash2 /></button></article>):<div className="cart-empty"><ShoppingBag/><h3>Кошик порожній</h3><p>Додайте товари з каталогу.</p><a href="/catalog">Перейти до каталогу</a></div>}</div>{items.length>0&&<footer><div><span>Разом</span><strong>{money(total)}</strong></div><a className="button button--primary" href="/checkout" onClick={()=>setOpen(false)}>Оформити замовлення</a></footer>}</aside></>; }
