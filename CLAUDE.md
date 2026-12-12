# SSZ Shop (sszshop.com): project brief for Claude Code

Read this whole file before doing anything. It is the source of truth for this project.
If something here conflicts with a request in chat, ask the owner which one wins.

## 1. Who you are working with

- The owner is a beginner developer in Dhaka, Bangladesh. Explain what you are doing in
  plain, simple English. Before running a command that installs, deletes or pushes
  anything, say in one line what it does.
- The business imports trending products from China in small batches (50–100 pieces each)
  and sells them across Bangladesh. Catalog is mixed: gadgets, kitchen, baby, grooming,
  perfume, household, plus wholesale/bulk deals.
- Prices are in Bangladeshi taka, written `৳1,499` (Indian digit grouping: `toLocaleString('en-IN')`).
- Everything must run on free plans until traffic grows. Do not add any paid service
  without asking.

## 2. Current phase: frontend only

Build a complete, beautiful, working frontend with sample data. No real backend yet.
- Cart works in the browser (localStorage). Checkout is the full form and flow, but the
  final "Place order" step shows a success screen and logs the order; it does not save it
  anywhere yet. Mark that clearly in code with `// TODO(backend):`.
- Later phases (do not build now unless asked): Supabase database + admin, real orders,
  Cloudflare Turnstile on checkout, online payment (SSLCommerz / bKash).

## 3. Tech stack (use these; ask before adding anything else heavy)

- **Astro** (latest stable), TypeScript strict mode. Static output for this phase.
- **React** only for interactive islands (cart drawer, filters, theme switch, search,
  checkout form). Keep everything else as plain Astro components, zero JS.
- **Tailwind CSS v4** with design tokens as CSS variables (see section 5). No UI kit.
- **GSAP** (free, including ScrollTrigger, SplitText, Flip) for animation.
- **Lenis** for smooth scrolling.
- **Astro View Transitions** (`<ClientRouter />`) for page-to-page transitions.
- Images through `astro:assets` (AVIF/WebP, responsive `srcset`, explicit width/height).
- **Sentry** (`@sentry/astro`) for frontend error tracking (section 9).
- Package manager: npm. Node.js LTS.
- Hosting: **Cloudflare** (Workers static assets or Pages), auto-deployed from GitHub.

## 4. Content (reference: htbazar.com, used for structure ONLY)

htbazar.com is NOT the owner's store. Use it only as a reference for which categories and
types of products to show. Never copy its product photos, brand story, customer reviews,
logos, statistics or wording. Write all copy fresh.

Navigation categories:
- Trending
- Gadgets & Electronics
- Kitchen
- Baby & Kids
- Grooming (trimmers, shavers, hair clippers)
- Perfume
- Wholesale (bulk deals for resellers)
- Flash Sale (time-limited offers, with a live countdown)

Sample data lives in ONE file, `src/data/products.ts`, clearly marked as sample data so the
owner can replace it. About 30 products across the categories, each with: id, slug, name,
category, price, compareAtPrice, stock, batchSize, rating, short description, bullet
features, and an image path. Product types to include (write your own names): power bank,
WiFi mini camera, auto-tracking phone tripod, Bluetooth speaker phone stand, 4G pocket
hotspot, vegetable chopper, electric coffee grinder, multi-function electric cooking pot,
spice box set, knife sharpener, noodle bowl set, baby bottle warmer, kids' art set, LED
writing board, hair clipper, beard trimmer, scalp applicator comb, perfume gift sets,
leather long wallet, mini stepper, smart air-freshener dispenser.

Product images: we have no real photos yet. Use tasteful placeholders that are clearly
temporary (a consistent tinted tile with a simple line illustration or the product name),
all in one style. Never use stock photos of real branded products. Never hotlink images
from other websites.

Store information placeholders (owner fills in later): `[PHONE]`, `[WHATSAPP]`, `[EMAIL]`,
`[ADDRESS]`, `[FACEBOOK]`. Delivery: cash on delivery everywhere; delivery charge
placeholders `[INSIDE_DHAKA_FEE]` and `[OUTSIDE_DHAKA_FEE]`; keep these in `src/config/store.ts`.

## 5. Design direction: this must not look like a template

Brand: **SSZ Shop**. The logo is not decided yet: build a text wordmark component
`src/components/brand/Logo.astro` that every page uses, so the real logo can be swapped in
one place later. Also generate a simple placeholder favicon.

Concept: **"The open box."** Every order is a parcel. The homepage tells that story as you
scroll: a closed SSZ parcel turns in 3D, the lid opens, products rise out of it and settle
into the category grid. That one scroll story is the signature moment. Keep everything
around it calm, fast and disciplined.

Colour tokens (define in `src/styles/tokens.css`, use only through variables):
- Light ("daylight"): paper `#F5F6FA`, surface `#FFFFFF`, ink `#141833`,
  muted text `#535878`, line `#E1E4F0`.
- Dark ("night bazaar"): background deep navy `#0D1230` (not near-black), surface `#161C42`,
  ink `#EEF0FF`, muted text `#A9AEDA`, line `#262E5C`.
- Brand: cobalt `#2340F5` (primary actions), marigold `#FFB800` (stock, deals, countdown;
  always with dark text on it).
- Each category has its own tint (soft background + strong ink) in both themes, used for
  its tiles and badges. Check every text/background pair meets WCAG AA (4.5:1) in BOTH themes.

Typography:
- Display: **Bricolage Grotesque** (700–800, tight letter-spacing on big headlines).
- Body and UI: **Hind Siliguri** (supports Bangla for a future Bangla version).
- Self-host fonts (`@fontsource` packages), `font-display: swap`, preload the display weight.
- Sentence case everywhere. No all-caps labels, no tracked-out eyebrow text above headings,
  no emoji as icons. Icons: one consistent stroke icon set (e.g. Lucide), inline SVG.

Layout rules:
- Mobile first. Most customers shop on mid-range Android phones on mobile data.
- Product cards are not identical SaaS cards: tinted image area by category, a stock bar
  ("23 of 80 left in this batch"), marigold badge when 15 or fewer are left.
- Vary section rhythm: full-bleed dark band for Flash Sale, horizontal scroll rail for
  Trending, editorial two-column block for Wholesale.

## 6. Theme: light, dark and system (required)

- Three options: **Light**, **Dark**, **System**. Default is System.
- The switch is an accessible 3-option radio group (keyboard + screen reader friendly),
  in the header on desktop and in the menu on mobile.
- Save the choice in `localStorage` (key `ssz-theme`). Apply it with a tiny inline script in
  `<head>` BEFORE first paint so there is never a flash of the wrong theme.
- In System mode, react live when the phone/PC switches between light and dark
  (`matchMedia('(prefers-color-scheme: dark)')` change listener).
- Set `color-scheme` on `<html>` and `<meta name="theme-color">` for both themes.
- Must keep working across Astro View Transitions (re-apply on `astro:after-swap`).

## 7. 3D hero and scroll animation

Hero ("open box" story), performance-safe approach:
- The 3D look comes from a **pre-rendered image sequence or short video** generated with
  the Higgsfield MCP (or provided by the owner), NOT a heavy real-time 3D scene.
- Scroll-scrub it with GSAP ScrollTrigger: the section pins, and scroll progress drives the
  frame (canvas drawing an image sequence, ~60–90 WebP frames, or video `currentTime`).
- Load a static poster image first (this is the LCP image). Load frames progressively after
  the page is interactive. On slow connections (`navigator.connection.saveData` or
  effectiveType 2g/3g) and with reduced motion, show the poster plus a simple fade.
- Optional extra: a lightweight Three.js / React Three Fiber scene, desktop only, lazy-loaded
  behind a feature flag. Never block the first paint on it.

Higgsfield asset brief (ask the owner before generating anything, credits cost money):
- A matte cobalt shipping parcel with a small "SSZ" mark, studio lighting, soft shadow,
  slowly rotating, then the lid opening and 5–6 product silhouettes (power bank, trimmer,
  perfume bottle, baby bottle, chopper, speaker) floating up out of it.
- Two variants that match the two themes: light background `#F5F6FA` and navy `#0D1230`.
- 16:9 for desktop and 9:16 for mobile. Save final assets in `public/hero/` with the
  generation prompt recorded in `public/hero/README.md`.
- Until assets exist, build the hero with a placeholder sequence (CSS/SVG parcel) so the
  scroll logic is ready.

Other motion (use sparingly, all transform/opacity only, 60fps on a mid-range Android):
- Headline reveal once on page load (SplitText).
- Fly-to-cart: product image flies to the cart icon with GSAP Flip; the cart count bumps.
- Cart drawer slides in; quantity changes animate.
- Flash Sale countdown ticks; stock bars fill when they first enter the screen.
- Page transitions with View Transitions.
- `prefers-reduced-motion: reduce` turns off scrubbing, smooth scroll and decorative motion.

## 8. Pages for this phase

Home, category listing (filters: price range, in stock, sort), product detail (gallery,
features, stock bar, quantity, add to cart, buy now, related products), search results,
cart drawer, checkout (name, phone with Bangladesh validation `01XXXXXXXXX`, district,
area, address, note, cash on delivery, order summary, success screen), flash sale,
wholesale, track order (UI only), about, FAQ, contact, shipping policy, return & refund
policy, terms, privacy (placeholder text the owner will replace), and a designed 404.

Also: SEO basics (titles, meta descriptions, Open Graph image, sitemap, robots.txt,
Product structured data JSON-LD on product pages), and a web app manifest.

## 9. Security rules (frontend phase)

- Nothing secret ever goes in frontend code or in Git. Only variables prefixed `PUBLIC_`
  may be used in the browser. Keep a committed `.env.example`; `.env` is in `.gitignore`.
  Before every commit, check that no `.env`, key, token or password is staged.
- Production build: minified, no public source maps (Sentry gets them privately, see below),
  no `console.log` left in shipped code.
- Security headers via Cloudflare `public/_headers`: Content-Security-Policy (only the
  sources we actually use), Strict-Transport-Security, X-Content-Type-Options, Referrer-Policy,
  Permissions-Policy, frame-ancestors 'none'.
- Do NOT add right-click blockers, DevTools blockers or code "obfuscation" tricks. They
  don't stop attackers and they hurt real customers. Real protection comes from keeping
  secrets and business logic on the server (next phase) and from Cloudflare (WAF, Bot Fight
  Mode, rate limiting, Turnstile), which the owner will turn on in the dashboard.
- Sentry: `PUBLIC_SENTRY_DSN` in env. Generate source maps only in CI, upload them to Sentry
  with `SENTRY_AUTH_TOKEN` (a GitHub Actions secret, never in code), then delete the `.map`
  files from `dist/` before deploy.
- Run `npm audit` and fix high/critical issues before each push.

## 10. Testing: nothing gets pushed unless all checks pass

Set up these scripts in `package.json` and make them pass:
- `npm run check`: `astro check` (types).
- `npm run lint`: ESLint + Prettier check.
- `npm run test`: Vitest unit tests (cart maths, price formatting, theme storage, phone validation).
- `npm run test:e2e`: Playwright on Chromium and a mobile viewport (Pixel 7): home loads with
  no console errors; theme switch works and persists after reload, including System mode;
  add to cart, change quantity, remove; checkout validation; mobile menu; 404 page;
  reduced-motion mode still shows all content.
- `npm run build`: production build succeeds.
- `npm run verify`: runs all of the above in order.

Enforce it two ways:
1. A git pre-push hook (`simple-git-hooks` or `husky`) that runs `npm run verify` and blocks
   the push if anything fails.
2. A GitHub Actions workflow (`.github/workflows/ci.yml`) running the same on every push and
   pull request.

Also run Lighthouse (mobile) on the home and a product page before calling a phase done.
Targets: Performance 90+, Accessibility 95+, Best Practices 95+, SEO 95+. Report the scores.

## 11. Git workflow

- Repository: https://github.com/sharifulhaque007/sszshop.com (currently empty or README only).
- Small commits with clear messages. Work on a feature branch, run `npm run verify`, then merge
  to `main`. Pushing to `main` deploys the live site, so `main` must always build.
- Never force-push to `main`. Never commit `node_modules`, `dist`, `.env` or large raw video
  files (keep hero media under ~5 MB total for mobile; put larger originals outside the repo).

## 12. Deploy and the live URL

- Connect the GitHub repo to Cloudflare once (Workers & Pages, "Import a repository"), build
  command `npm run build`, output folder `dist`. Every push to `main` then deploys and gives
  a free shareable URL on `*.pages.dev` or `*.workers.dev`.
- If the Cloudflare MCP is connected, you may help set this up; otherwise give the owner
  click-by-click steps.
- Later: connect the custom domain `sszshop.com` in Cloudflare.

## 13. MCP tools the owner has

Higgsfield (image/video/3D generation), Sentry, Cloudflare, Supabase, and an Oracle Cloud
account. Before using any MCP tool that spends credits, creates resources or changes
settings, explain what it will do and ask for a yes. Oracle is NOT used in this phase.

## 14. Definition of done for the frontend phase

- All pages in section 8 built, responsive from 360px to 1440px+.
- Light / Dark / System themes all correct on every page, no flash on load.
- Hero scroll story working (with placeholder or Higgsfield assets), reduced-motion fallback.
- `npm run verify` passes locally and in GitHub Actions; Lighthouse targets met.
- Deployed; give the owner the live URL and a short list of what to replace
  (logo, photos, placeholders in `src/config/store.ts`, sample products).
