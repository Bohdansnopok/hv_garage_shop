"use client";
import { useEffect, useState } from "react";
import { api, Product } from "@/lib/api";
import { ProductCard } from "./product-card";

export function PopularProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  useEffect(() => { api<Product[]>("/products?status=%D0%92%20%D0%BD%D0%B0%D1%8F%D0%B2%D0%BD%D0%BE%D1%81%D1%82%D1%96&sort=newest").then(items => setProducts(items.slice(0, 4))).catch(() => {}); }, []);
  if (!products.length) return <div className="loading-state">Завантаження актуальних пропозицій…</div>;
  return <div className="product-grid">{products.map(product => <ProductCard key={product.id} product={product} />)}</div>;
}
