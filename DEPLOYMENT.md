# Deployment

## Frontend on Vercel

1. Import the repo into Vercel.
2. Set the root directory to `frontend`.
3. Set `NEXT_PUBLIC_API_URL` to your backend URL if you later switch the storefront to remote API fetches.
4. Deploy with the default Next.js preset.

## Admin on Vercel

1. Create a second Vercel project from the same repo.
2. Set the root directory to `admin`.
3. Protect access with Vercel authentication or your preferred SSO middleware.

## Backend with Docker

```bash
docker build -f backend/Dockerfile -t butterfly-fashion-trading-backend .
docker run --env-file .env -p 4000:4000 butterfly-fashion-trading-backend
```

Deploy that image to AWS ECS, DigitalOcean App Platform, or a small VM.

## PostgreSQL

Provision PostgreSQL on Neon, RDS, Supabase, Railway, or DigitalOcean Managed Databases.

Set:

```bash
DATABASE_URL=postgresql://user:password@host:5432/butterfly_fashion_trading
```

Then run Prisma generate/migrations against `database/prisma/schema.prisma`.
