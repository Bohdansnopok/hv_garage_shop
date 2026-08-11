import test from "node:test";
import assert from "node:assert/strict";
import { validateOrder, validateProduct, productShape } from "../src/worker.js";

test("product validation normalizes prices, SKU and specs", () => {
  const product = validateProduct({
    name: "  LED H7  ", slug: "led-h7", category: "car-lighting",
    sku: "", price: "1250.50", oldPrice: null, status: "В наявності",
    image: "/image.webp", description: "Опис", specs: { Цоколь: "H7" },
  });
  assert.equal(product.name, "LED H7");
  assert.equal(product.sku, null);
  assert.equal(product.price, 1250.5);
});

test("order validation rejects client supplied invalid quantities", () => {
  assert.throws(() => validateOrder({
    customer: { name: "Богдан", phone: "+380501234567", email: "buyer@example.com" },
    shipping: { cityRef: "city", city: "Київ", warehouseRef: "warehouse", warehouse: "№1" },
    items: [{ productId: 1, quantity: 0 }],
  }), /Некоректна кількість/);
});

test("D1 product rows are converted to the frontend contract", () => {
  const product = productShape({ id: 1, name: "A", slug: "a", category: "x", sku: null, price: 100, oldPrice: null, status: "В наявності", image: "/a", description: "A", specs: "{\"Колір\":\"чорний\"}", createdAt: "now", updatedAt: "now" });
  assert.deepEqual(product.specs, { Колір: "чорний" });
  assert.equal(product.price, 100);
});
