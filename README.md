# HV Garage Shop

Production-oriented online store prepared for Cloudflare's free tier.

## Live deployment

- Store: https://hv-garage-shop.hv-garage-snopok.workers.dev
- API health: https://hv-garage-api.hv-garage-snopok.workers.dev/health

## Architecture

- `frontend/`: Next.js 16 deployed to Cloudflare Workers with OpenNext.
- `backend/`: serverless API deployed to Cloudflare Workers.
- Cloudflare D1: catalog, administrators, customers and orders.
- Cloudflare Workers KV: uploaded product images.
- Monobank Acquiring: card payments and signed payment webhooks.
- Nova Poshta API: city and warehouse search.

## Local launch

Terminal 1:

```bash
cd backend
cp .dev.vars.example .dev.vars
npm install
npm run db:migrate:local
npm run dev
```

Terminal 2:

```bash
cd frontend
cp .env.example .env.local
npm install
npm run dev
```

Open `http://localhost:3000`. API health check: `http://localhost:8787/health`.

## Free Cloudflare deployment

Follow [backend/README.md](backend/README.md) first. When the API URL is known, build and deploy the frontend:

```bash
cd frontend
NEXT_PUBLIC_API_URL=https://hv-garage-api.hv-garage-snopok.workers.dev/api npm run deploy
```

Then update the backend `FRONTEND_URL` and redeploy the API. A custom domain is optional; both Workers receive free `workers.dev` addresses.

## Required production secrets

- `JWT_SECRET`: a long random value, for example `openssl rand -base64 48`.
- `ADMIN_EMAIL` and `ADMIN_PASSWORD`: initial administrator credentials.
- `MONO_TOKEN`: Monobank merchant acquiring token.
- `NOVA_POSHTA_API_KEY`: Nova Poshta business API key.

Never commit these values. The repository ignores `.dev.vars` and environment files.

## Verification commands

```bash
cd backend && npm run db:migrate:local && node --check src/worker.js
cd frontend && npm run build
cd frontend && npx opennextjs-cloudflare build
```
