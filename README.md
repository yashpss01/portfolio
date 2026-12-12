# Yash Pratap Singh Solanki — Portfolio

Personal engineering portfolio built with Next.js 15 (App Router), TypeScript, Tailwind CSS v4 and Framer Motion.

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Editing content

All copy, projects, experience, skills and contact links live in `src/data/portfolio.ts`.
The Letter of Recommendation is served from `public/documents/verifyshield-lor.pdf`.

## Deploying

Import the repo on Vercel (framework preset: Next.js, no extra settings needed).
Set `NEXT_PUBLIC_SITE_URL` to the production URL (e.g. `https://your-domain.com`) so Open Graph image URLs resolve correctly.
