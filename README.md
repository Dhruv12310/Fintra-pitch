# Fintra · Pitch

Interactive pitch deck for Fintra, an AI-native general ledger for the missing middle between QuickBooks and NetSuite.

Built as a single-page React + Vite app with Framer Motion animations, a canvas-based GL schematic, an interactive AI agent, a live close race, and confetti. 21 slides, cinematic timing, sound design, cursor-aware effects.

## Run

```bash
npm install
npm run dev       # http://localhost:5180
```

## Build

```bash
npm run build     # outputs to dist/
npm run preview
```

## Deploy

See [DEPLOY.md](./DEPLOY.md). TL;DR:

```bash
npx vercel --prod
```

## Keyboard

`←` `→` navigate · `1`–`9` jump · `M` mute · `Home` / `End` first / last

## Stack

Vite 5 · React 18 · TypeScript · TailwindCSS 3 · Framer Motion · Lucide · Web Audio API · HTMLCanvas
