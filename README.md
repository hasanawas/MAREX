# MAREX web shop

Online shop and brand site for **MAREX — Original Maldive Fish** (Mawanella, Sri Lanka).

Built with Next.js 16 (App Router), React 19, TypeScript and Tailwind CSS 4.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
npm run lint
```

## What's in this first version

| Page | Path |
| --- | --- |
| Landing page | `/` |
| Shop (filter whole / chopped) | `/shop` |
| Product page (pack size, quantity, nutrition) | `/shop/[slug]` |
| Cart (saved in the browser) | `/cart` |
| Checkout: order is sent to MAREX on WhatsApp, cash on delivery or bank transfer | `/checkout` |
| Our story, Wholesale enquiry, Contact | `/about`, `/wholesale`, `/contact` |

SEO: page metadata, Open Graph, `sitemap.xml`, `robots.txt` and Product structured data.

## Where to change things

- **Prices, products, pack sizes:** `src/data/products.ts`. Prices are placeholders; set
  `PRICES_ARE_PLACEHOLDERS = false` once real prices are in, to hide the "sample prices" note.
- **Delivery fee / free-delivery threshold:** `src/lib/delivery.ts`.
- **Phone, WhatsApp number, address, Reg No:** `src/lib/site.ts`.
- **Brand colours and fonts:** `src/app/globals.css` (`@theme`) and `src/app/layout.tsx`.
- **Images:** `public/images/`. Product images are currently the pack label artwork; replace with
  real product photos when available.

## Deploying

### GitHub Pages (test hosting)

`.github/workflows/deploy-pages.yml` builds a static copy of the site and publishes it to
`https://<owner>.github.io/<repo>/` on every push to `main`. Pull requests only check that it builds.

One-time setup: in the repo go to **Settings → Pages → Build and deployment → Source** and choose
**GitHub Actions**.

Build the same static site locally:

```bash
GITHUB_PAGES=true NEXT_PUBLIC_BASE_PATH=/MAREX NEXT_PUBLIC_SITE_URL=https://hasanawas.github.io npm run build
# output is in ./out
```

### Other hosts

On Vercel, Netlify or any Node host, run `npm run build` normally and set `NEXT_PUBLIC_SITE_URL`
to the live URL (used in SEO metadata).

## Ideas for later

Online card payments (e.g. PayHere), an admin page for orders and stock, order emails/SMS,
Sinhala and Tamil versions of the site, customer reviews, recipes blog.
