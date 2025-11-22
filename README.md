# URL Shortener (Next.js + Tailwind + Prisma)

## Features
- Shorten URLs
- Redirect with click counting
- List links (basic)
- Tailwind CSS UI
- PostgreSQL (Neon) via Prisma

## Quick start (local)
1. Install:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env` and set `DATABASE_URL` (Postgres/Neon).
3. Generate Prisma client and migrate:
   ```bash
   npx prisma generate
   npx prisma migrate dev --name init
   ```
4. Run:
   ```bash
   npm run dev
   ```
5. Open `http://localhost:3000`

## Deploy
- Deploy to Vercel.
- Add environment variables in Vercel: `DATABASE_URL`, `NEXT_PUBLIC_BASE_URL`.
