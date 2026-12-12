# SSZ Shop (sszshop.com)

Storefront for SSZ Shop: trending products imported from China in small batches and delivered
across Bangladesh, cash on delivery. This is the **frontend phase**: the site uses sample data
and no real backend yet. See `CLAUDE.md` for the full project brief.

## Run it on your computer

```powershell
npm install
npm run dev
```

Then open http://localhost:4321.

## Checks

| Command            | What it does                                          |
| ------------------ | ----------------------------------------------------- |
| `npm run check`    | Type checks (`astro check`)                           |
| `npm run lint`     | ESLint and Prettier formatting check                  |
| `npm run format`   | Fix formatting automatically                          |
| `npm run test`     | Unit tests (Vitest)                                   |
| `npm run build`    | Production build into `dist/`                         |
| `npm run test:e2e` | Browser tests (Playwright) against the built site     |
| `npm run verify`   | All of the above, in order. Runs before every `push`. |

## Things the owner replaces later

- Logo: `src/components/brand/Logo.astro` and `public/favicon.svg`
  (then run `node scripts/make-icons.mjs` to rebuild the PNG icons)
- Store details and delivery fees: `src/config/store.ts`
- Sample products: `src/data/products.ts`
- Policy page text: `src/pages/*-policy.astro`, `terms.astro`, `privacy.astro`

## Deploy

Every push to `main` is built and deployed by Cloudflare (Workers static assets, configured in
`wrangler.jsonc`). Never push secrets: only `PUBLIC_` variables may be used in browser code.
