# HV Garage Cloudflare API

The API runs on Cloudflare Workers and uses:

- D1 for products, users, orders and request throttling;
- R2 for persistent product images;
- Web Crypto for PBKDF2 password hashing, JWT signing and Monobank webhook verification.

## Local development

```bash
cp .dev.vars.example .dev.vars
npm install
npm run db:migrate:local
npm run dev
```

The local API is available at `http://localhost:8787`. The first successful login with `ADMIN_EMAIL` and `ADMIN_PASSWORD` creates the initial administrator automatically.

## Cloudflare deployment

Authenticate once:

```bash
npx wrangler login
```

Create the free resources:

```bash
npx wrangler d1 create hv-garage-db --location eeur
npx wrangler r2 bucket create hv-garage-images --location eeur
```

Copy the D1 `database_id` into `wrangler.jsonc`, then apply migrations:

```bash
npm run db:migrate:remote
```

Add secrets without committing their values:

```bash
npx wrangler secret put JWT_SECRET
npx wrangler secret put ADMIN_EMAIL
npx wrangler secret put ADMIN_PASSWORD
npx wrangler secret put MONO_TOKEN
npx wrangler secret put NOVA_POSHTA_API_KEY
```

Deploy the API:

```bash
npm run deploy
```

After the frontend deployment, put its public URL into `FRONTEND_URL` in `wrangler.jsonc`, then deploy the API once more. The exact value is required for CORS and the Monobank payment redirect; the webhook URL is derived automatically from the API request host.

The contact form remains intentionally disabled.
