# Butterfly Fashion Trading

Production-ready wholesale fashion ecommerce monorepo rebranded for Butterfly Fashion Trading and initially modeled on the category-heavy architecture observed on `sanadistributors.com`.

## Apps

- `crawler`: Playwright + Cheerio crawler and extraction pipeline
- `frontend`: Next.js storefront for Butterfly Fashion Trading
- `backend`: Express API and import pipeline
- `admin`: Next.js admin dashboard
- `database`: Prisma PostgreSQL schema

## Commands

```bash
npm install
npm run dev
```

Useful commands:

```bash
npm run crawl
npm run extract
npm run import:products
npm run seed
```

## Notes

- The crawler checks `robots.txt` before downloading images.
- Product/category/page JSON outputs are written under `crawler/output`.
- The default catalog is now seeded with wholesale fashion collections, not general distributor goods.
- If `DATABASE_URL` is unset, the backend falls back to local JSON seed data so the project still boots in development.
