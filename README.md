# Maanya Pandey — Personal Website

Premium personal site. Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion.

## Run locally

Requires [Node.js 18+](https://nodejs.org).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy (GitHub → Vercel)

1. Create a new GitHub repo and push this folder:
   ```bash
   git init
   git add .
   git commit -m "Initial site"
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```
2. Go to [vercel.com](https://vercel.com) → Add New Project → import the repo.
3. Vercel auto-detects Next.js — click Deploy. Done.
4. To use a custom domain: Vercel → Project → Settings → Domains.

## Content workflow

All facts live in `src/content/` — never hard-coded in components:

- `profile.ts` — name, bio, links, interests
- `projects.ts` — AIvance, TherpAI, Booke case-study content

Anything marked `[TODO]` or `[PLACEHOLDER]` is awaiting real source material
(resume, project files, portrait, writing). Nothing is invented.

## Structure

- `src/app/` — routes (Home, About, Projects + 3 case studies, Engineering, Leadership, Insights, Resume, Contact)
- `src/components/` — layout, motion primitives, UI, case-study blocks
- `src/lib/motion.ts` — centralized animation variants
- Theme: midnight (default) + light, toggle in the navbar
