# KANTOI! — Catch the lie before it catches you

Fun 1-minute games that teach Malaysian students (and their families) to spot **scams**, **fake news** and **AI mistakes**.
Built for the Putrajaya Idea Festival 2026 — *Edutainment & Innovation*.

Available in **English, Bahasa Melayu and 中文**. Works on phones, tablets and laptops.

## Features

| Feature | What it does | Needs |
|---|---|---|
| **CASE 01 · AI Bohong!** | An over-confident AI tutor solves Maths / Science / Code step by step with one hidden error. Find it. | — |
| **CASE 02 · Scam Hunter** | Real Malaysian scam patterns on a pretend phone. Tap the red flags, then decide. | — |
| **Boss · AI Scammer** | Live chat with a Gemini-powered pretend scammer. Survive 5 minutes without giving in. | Gemini |
| **CASE 03 · Fakta atau Auta?** | True or fake viral posts, with the clues explained. | — |
| **CASE 04 · Semak Dulu** | Paste a suspicious message or upload a screenshot. AI shows risk, red flags and next steps. | Gemini |
| **Today's case** | One quick "scam or not?" question per day (Malaysia time). | — |
| **Kantoi IQ, streak, badges** | Saved in the browser, no account needed. | — |
| **Campus League** | Sign in, pick your university, earn points for your campus every week. Scores are checked on the server. | MongoDB + Google login |
| **Family Shield** | Send a 5-question challenge on WhatsApp. Family plays without an account; you see their results. | MongoDB + Google login |

## Tech stack

Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Framer Motion · Google Gemini API (text + vision) · MongoDB Atlas · Better Auth (Google OAuth) · Zod · Sonner · canvas-confetti · Lucide icons · Vercel

## Run it on your computer

1. Install Node.js 20 or newer.
2. In this folder:
   ```bash
   npm install
   cp .env.example .env.local   # on Windows: copy .env.example .env.local
   ```
3. Fill in `.env.local` (see the comments inside the file).
4. Start:
   ```bash
   npm run dev
   ```
5. Open http://localhost:3000

The three games, Today's case and badges work even before you add any keys.

## Deploy to Vercel

1. Push the project to GitHub (`.env.local` is ignored and will not be uploaded).
2. Import the repo on vercel.com.
3. Add every variable from `.env.example` in **Project → Settings → Environment Variables**.
   Set `BETTER_AUTH_URL` to your Vercel address, e.g. `https://kantoi.vercel.app`.
4. In Google Cloud Console, add this redirect URI to your OAuth client:
   `https://YOUR-APP.vercel.app/api/auth/callback/google`
5. In MongoDB Atlas → Network Access, allow `0.0.0.0/0` so Vercel can connect.

## Folder map

```
src/
├── app/
│   ├── [lang]/              # every page, in /en, /ms or /zh
│   │   ├── page.tsx         # home page
│   │   ├── play/[game]/     # AI Bohong!, Scam Hunter, Fakta atau Auta?
│   │   ├── boss/            # AI scammer chat
│   │   ├── semak/           # Semak Dulu checker
│   │   ├── daily/  league/  family/  progress/  info/[slug]/
│   │   └── layout.tsx       # navbar, footer, fonts
│   └── api/                 # server routes: semak, scammer, progress, league, family, auth
├── components/              # UI pieces (games, navbar, mascot, icons…)
├── data/                    # all game content in 3 languages
├── i18n/                    # language list + interface text
├── lib/                     # auth, MongoDB, Gemini, scoring, progress
└── proxy.ts                 # sends "/" to /en, /ms or /zh
```

## Before you publish

- Change `CONTACT_EMAIL` in `src/data/info.ts`.
- AI answers can be wrong; the app always says so and points people to NSRC 997 and official sources.
