# HV Garage API

## Setup

```bash
cp .env.example .env
npm install
npm run db:migrate
npm run db:seed
npm run dev
```

The API runs on `http://localhost:4000` by default.
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before seeding to create or update the
administrator account.

## Endpoints

- `GET /health`
- `GET /api/products`
- `GET /api/products/:id`
- `GET /api/products/slug/:slug`
- `GET /api/products/stats` — admin only
- `POST /api/products` — admin only
- `PATCH /api/products/:id` — admin only
- `DELETE /api/products/:id` — admin only
- `POST /api/auth/register`
- `POST /api/auth/login`
- `GET /api/auth/me` — authenticated user

Protected routes require the token returned by register or login:

```text
Authorization: Bearer YOUR_TOKEN
```

Prices are sent as numbers, for example `3290` or `3290.50`. Product
specifications are sent as an object:

```json
{
  "name": "LED лампи H7 Ultra Vision",
  "slug": "led-h7-ultra-vision",
  "category": "car-lighting",
  "sku": "HV-00001",
  "price": 1850,
  "status": "В наявності",
  "image": "/images/categories/car-lighting.png",
  "description": "Опис товару",
  "specs": {
    "Цоколь": "H7",
    "Потужність": "65 Вт"
  }
}
```

The product list supports `q`, `category`, `status`, `minPrice`, `maxPrice`
and `sort` (`newest`, `price_asc`, `price_desc`, `name`) query parameters.
