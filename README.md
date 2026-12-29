# JAERIM Conference 2027 — A call to build for eternity

The new public site for JAERIM (재림성회), built for the **2027 conference (October 8–11, 2027)**.
It migrates every evergreen asset and both languages of copy from the previous
`jaerim2026.base44.app` site, redesigns them around the 2027 theme, and keeps all 2026
venue/schedule/pricing material clearly labelled inside a **2026 Archive** panel.

- Live: see the Vercel deployment for this repository
- Stack: Next.js 15 (App Router) · TypeScript · Tailwind CSS · Framer Motion
- One page, EN / 한국어 toggle, no backend (contact builds a `mailto:`).

## Run it

```bash
npm install
npm run dev          # http://localhost:3000
npm run build && npm start
```

Deploy with Vercel (Git integration or `vercel --prod`). No environment variables are required.

## Where things live

| Path | What it holds |
| --- | --- |
| `lib/content.ts` | All UI copy in English and Korean (hero, story chapters, section text, labels). |
| `lib/data.ts` | Migrated content: 2026 speakers, committee, translators, 2012–2026 archive photos, 20 press links, 2026 schedule, FAQ, 2026 pricing, bank details. |
| `lib/leadership.ts` | **2027 leadership roster — fill this in.** Empty rows render “To be announced”. Also holds the seven 2027 leadership portraits (`leadershipPortraits2027`), shown as a row under the roster until roles are confirmed. |
| `lib/site-config.ts` | Conference start timestamp (countdown) and the 2027 registration URL slot. |
| `public/images/` | Optimised photos: `hero-2027.jpg`, `jaerim-2027-poster.jpg`, `jaerim-logo.png`, `speakers/`, `committee/`, `translators/`, `archive/<year>/`. |
| `public/assets/2016-jaerim-programme.pdf` | The 2016 conference programme, self-hosted. |
| `components/` | Sections: hero, story (word-fill intro → pendulum stage → four chapters), discipleship, leadership, archive, press, support, social, contact, the 2026 archive drawer, nav, lightbox. |

## Dropping in 2027 content

1. **Leadership & Board** — open `lib/leadership.ts` and add `name`, `affiliation`, `photo`
   to each role. A row with a name shows “Confirmed”; an empty row shows “To be announced”.
   Committee photos go in `public/images/committee/`. The seven 2027 leadership portraits
   Daniel Zita sent on 2026-12-29 already render in their own row from
   `leadershipPortraits2027`; when a role is confirmed, move its photo into that role's row.
2. **Venue** — `t.hero.venue`, `t.contact.placeCardValue` and the JSON-LD `location` in
   `app/layout.tsx` are the three places the venue appears (all currently “To be announced”).
   When the venue is fixed, also add the address to the JSON-LD.
3. **Registration** — `lib/site-config.ts` has a `registrationUrl` slot. When registration
   opens, set it and point the hero / nav CTAs at it instead of `#contact`. Until then the
   CTAs invite people to write to the office.
4. **Schedule** — the 2027 timetable does not exist yet, so the site does not show one.
   When it is ready, add a `schedule2027` array to `lib/data.ts` and a section modelled on the
   2026 schedule inside `components/archive-2026.tsx`.
5. **Countdown** — `conference.startsAt` in `lib/site-config.ts` (currently
   `2027-10-08T00:00:00+09:00`).

## 2026 material (kept apart on purpose)

Anything specific to the 2026 conference is reachable only from the **2026 Archive**:
theme “Anchor in Time”, Nov 6–8 2026, Sahmyook University, the 2026 timetable, dining and
lodging, speakers, committee, translators, 2026 pricing (50,000 / 55,000 / 60,000 KRW + 50,000
training add-on, marked closed), the FAQ and the 2026 conference film
(`youtube.com/watch?v=d93nzLd1SPM`). Archive photos for 2012–2019 + 2026 live in
`lib/data.ts → archiveYears` and open in a lightbox with keyboard arrows.

## Assets

All images are self-hosted (nothing loads from `base44.com` or `supabase.co` at runtime).
The 2027 hero illustration and the cleaned 2027 poster crop were produced for this build; the
poster was cropped from the Conference President’s WhatsApp screenshot and the mouse cursor was
retouched out.

## Custom domain (jaerim.org)

Live since December 2026: `jaerim.org` 308-redirects to `https://www.jaerim.org`, which is the
canonical origin. Everything absolute — canonical tags, `og:url`, `og:image`, the Event JSON-LD,
`robots.txt` and `sitemap.xml` — is built from `siteUrl` in `lib/seo.ts`, whose default is
`https://www.jaerim.org`. A production deploy never advertises its own `*.vercel.app` host;
only preview deployments use theirs, so a shared preview link previews its own files.

Set `NEXT_PUBLIC_SITE_URL` only to override the origin (for example a staging domain). If the
canonical host ever changes, change the default in `lib/seo.ts` — nothing else hard-codes it.

SEO surface: `app/robots.ts` allows all crawlers (Google and Naver's Yeti) everywhere but
`/api/`, and `app/sitemap.ts` lists every public route from `indexableRoutes`. Add a new page to
`indexableRoutes` when it ships, or it stays out of the sitemap.
