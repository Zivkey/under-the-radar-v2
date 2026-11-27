# Under the Radar — website

Next.js 16 (App Router) + Tailwind CSS 4.

```bash
pnpm install
pnpm dev      # http://localhost:3000
pnpm build
```

## Where things live

- `src/content/site.ts` — all copy and settings. Entries marked `TODO` are placeholders.
- `src/components/` — page sections (hero, statement, our work, cassettes, footer…).
- `src/app/page.tsx` — main page, `src/app/contact/page.tsx` — contact page with cal.com.
- `src/fonts/` — TeX Gyre Heros (free Helvetica clone, GUST Font License), standing in for Neue Haas Grotesk.
- `public/videos/hero.mp4` — drop the hero video here.

## Settings

Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_CAL_LINK` to show the booking calendar.
