# Portfolio Website

A minimal, editorial portfolio built with **Next.js (App Router)** and **Tailwind CSS**, ready to deploy on **Vercel**. Light + dark mode included.

## Pages

- **About** (`/`) — home + bio
- **Projects** (`/projects`) — coding projects
- **Research** (`/research`) — research projects + working papers (in preparation)
- **Writing** (`/writing`) — essays & articles
- **Contact** (`/contact`)

## Editing your content

**Everything you'll want to change lives in one file: [`lib/content.js`](./lib/content.js).**
Update the values there (look for `TODO` markers) and every page updates automatically —
you don't need to touch the page components.

- Add your portrait: drop an image in `public/` (e.g. `public/portrait.jpg`) and set
  `site.portrait = "/portrait.jpg"` in `lib/content.js`.
- Project / research images: put them in `public/projects/…` and reference them the same way.

## Running locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## Deploying to Vercel

1. Push this repo to GitHub.
2. Go to [vercel.com/new](https://vercel.com/new), import the repo.
3. Vercel auto-detects Next.js — just click **Deploy**. No configuration needed.

To add a custom domain later: Vercel project → Settings → Domains.
