export type Product = {
  id: number; name: string; slug: string; category: string; sku?: string;
  price: number; oldPrice?: number | null; status: string; image: string;
  description: string; specs: Record<string, string>; createdAt: string; updatedAt: string;
};

export type ProductInput = Omit<Product, "id" | "createdAt" | "updatedAt">;
export type Stats = { totalProducts: number; totalCategories: number; inStock: number; averagePrice: number; catalogValue: number };

export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8787/api";
export const money = (value: number | string) => `${new Intl.NumberFormat("uk-UA").format(Number(value))} ₴`;

export async function api<T>(path: string, options: RequestInit = {}): Promise<T> {
  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers: { "Content-Type": "application/json", ...options.headers },
  });
  if (!response.ok) {
    const body = await response.json().catch(() => ({}));
    throw new Error(body.error || `Помилка сервера (${response.status})`);
  }
  if (response.status === 204) return undefined as T;
  const body = await response.json();
  return body.data;
}

export const authHeaders = (): Record<string, string> => {
  const token = typeof window === "undefined" ? "" : localStorage.getItem("hv_admin_token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};
