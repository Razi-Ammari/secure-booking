# Secure Booking

A small full-stack booking app: visitors book a 30-minute session, the booking is validated on the server and stored in Postgres, and an admin page (protected by a secret key) lists all bookings.

**Stack:** Next.js (App Router, Server Actions) · Neon serverless Postgres · Vercel

## Features
- Booking form with server-side validation and a spam honeypot
- Postgres storage (table created automatically on first use)
- `/admin` page protected by an `ADMIN_KEY` secret (signed, httpOnly, secure cookie)
- `/api/health` endpoint that reports the live version, commit and database status
- Security headers (HSTS, X-Frame-Options, nosniff, Referrer-Policy, Permissions-Policy)

## Environment variables
| Name | Purpose | Where it is set |
|---|---|---|
| `DATABASE_URL` | Postgres connection string | Added automatically by Vercel when the Neon database is connected |
| `ADMIN_KEY` | Secret to open `/admin` | Vercel → Project → Settings → Environment Variables |
| `NEXT_PUBLIC_APP_VERSION` | Optional version label shown in the footer and `/api/health` | Vercel environment variables |

Secrets are never committed: `.env*` files are ignored, and `.env.example` only shows the expected names.

## Run locally
```bash
npm install
cp .env.example .env.local   # then fill in real values
npm run dev
```

## Deploy
Import the repository in Vercel, add `ADMIN_KEY`, create a Neon Postgres database from the Vercel Storage tab and connect it to the project, then redeploy. Every push to `main` deploys automatically.

## Roll back a bad update
Vercel keeps every deployment. In the project's **Deployments** tab, open the last good deployment and choose **Instant Rollback** (or "Promote to Production"). Check `/api/health` to confirm the previous commit is live, then fix the bug and push again.
