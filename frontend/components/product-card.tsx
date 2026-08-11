"use client";
import { ArrowUpRight, Check, Clock3, ShoppingCart, X } from "lucide-react";
import { money, Product } from "@/lib/api";
import { getCategory } from "@/data/catalog";
import { useCart } from "@/components/cart";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();
  const category = getCategory(product.category);
  const available = product.status === "В наявності";
  const discount = product.oldPrice && Number(product.oldPrice) > Number(product.price)
    ? Math.round((1 - Number(product.price) / Number(product.oldPrice)) * 100)
    : 0;
  return <article className="product-card">
    <a className="product-card__image" href={`/products/${product.slug}`}>
      <span className="product-card__category">{category?.name || product.category}</span>
      {discount > 0 && <b className="product-card__discount">−{discount}%</b>}
      <img src={product.image} alt={product.name} loading="lazy" />
      <span className="product-card__image-action">Переглянути <ArrowUpRight /></span>
    </a>
    <div className="product-card__body">
      <span className={`availability ${available ? "is-available" : "is-order"}`}>
        {available ? <Check /> : product.status === "Під замовлення" ? <Clock3 /> : <X />}{product.status}
      </span>
      <h3><a href={`/products/${product.slug}`}>{product.name}</a></h3>
      {product.sku && <small className="product-card__sku">Артикул: {product.sku}</small>}
      <div className="product-card__footer"><div className="product-card__price"><strong>{money(product.price)}</strong>{product.oldPrice && <del>{money(product.oldPrice)}</del>}</div><button className="product-card__button" onClick={()=>add(product)} disabled={!available} aria-label={`Додати ${product.name} у кошик`}><ShoppingCart /></button></div>
    </div>
  </article>;
}
