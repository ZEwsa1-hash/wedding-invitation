# Wedding Invitation — CLAUDE.md

## Project

Personal wedding invitation website for **Andrey & Katya**.
Date: 26 January 2027. Venue: Minsk, ul. Yakuba Kolasa 7.

**Not a commercial project.** Mobile-only (390px). Single page, scroll-based.

## Stack

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS v4
- Framer Motion (scroll animations, rotating text)

## Design

| Token | Value |
|-------|-------|
| Background | `#EEEDE8` |
| Dark / text / buttons | `#2E1700` |
| Pink border (RSVP btn) | `#E5B3B6` |
| Burgundy (dress code) | `#7B1C1C` |
| Cream (dress code) | `#F5F0E8` |

Font: **Santa Catarina** — self-hosted via `next/font/local`, file at `public/fonts/SantaCatarina.woff2`.

## Sections (top → bottom)

1. **Hero** — СВАДЬБА, oval frame, cherub, rotating text, floral decor, date
2. **Venue** — АНДРЕЙ & КАТЯ, date/time/address, "Открыть карту" button
3. **Program** — ПРОГРАММА, timeline 15:00–22:00
4. **Dress Code** — ДРЕСС-КОД, cherub, color swatches, floral decor
5. **RSVP** — АНКЕТА ГОСТЯ, name input, radio buttons, submit button

## Rules

- **Mobile-only**: fixed width 390px, no breakpoints
- **RSVP**: client-side only — no backend, no email sending. Show success state on submit.
- **Map**: free only — use direct OpenStreetMap link or Yandex Maps deeplink (no API key)
- **Git**: all commits from Lin (kolerot51@gmail.com) only, never add AI/Claude attribution
- **Images**: all assets in `public/images/` — cherub, floral PNG decorations
- **Font**: Santa Catarina via `next/font/local`
- **Animations**: Framer Motion `whileInView` for section entrances, CSS `@keyframes rotate` for spinning text

## Folder structure

```
src/
├── app/
│   ├── layout.tsx      # font, metadata, global styles
│   └── page.tsx        # all sections composed here
├── components/
│   ├── HeroSection.tsx
│   ├── VenueSection.tsx
│   ├── ProgramSection.tsx
│   ├── DressCodeSection.tsx
│   └── RsvpSection.tsx
└── lib/
    └── constants.ts    # colors, program items, etc.
public/
├── fonts/
│   └── SantaCatarina.woff2
└── images/
    ├── cherub.png
    ├── floral-top.png
    └── floral-bottom.png
```
