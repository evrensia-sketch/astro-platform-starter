# Deploying to Vercel

## Prerequisites

Install the Vercel CLI (optional, for local testing):
```bash
npm install -g vercel
```

---

## Option 1 — Deploy via Vercel Dashboard (recommended)

1. Push your project to GitHub / GitLab / Bitbucket.
2. Go to [vercel.com/new](https://vercel.com/new) → **Import Git Repository**.
3. Select this repository. Vercel auto-detects Next.js.
4. Confirm settings (auto-filled from `vercel.json`):
   - **Framework Preset:** Next.js
   - **Build Command:** `npm run build`
   - **Output Directory:** `.next`
5. Click **Deploy**.

---

## Option 2 — Deploy via Vercel CLI

```bash
# Login
vercel login

# Deploy a preview
vercel

# Deploy to production
vercel --prod
```

---

## Environment Variables

Set these in **Vercel Dashboard → Project → Settings → Environment Variables**:

| Key | Description | Environment |
|-----|-------------|-------------|
| `NEXT_PUBLIC_*` | Any public env vars your app needs | All |

You can also use a `.env.local` file locally (never commit it).

---

## Config File Location

The main config is at the project root: [`../../vercel.json`](../../vercel.json)

```json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next"
}
```

---

## Notes

- Vercel is built by the Next.js team — zero-config support for Next.js 14 App Router.
- Image Optimization works out of the box with the remote patterns in `next.config.ts`.
- Edge and Serverless functions are supported natively via the App Router.
- Preview deployments are created automatically on every pull request.
