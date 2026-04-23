# Deploy

Static SPA. Vite builds to `dist/`. Any static host works; Vercel is the default path.

## Vercel (recommended)

### One-shot CLI
```bash
cd fintra-pitch
npx vercel          # first run links the project + creates a preview URL
npx vercel --prod   # promotes the build to production
```

### Dashboard (auto-deploy on push)
1. https://vercel.com/new
2. Import `dhruv12310/fintra-pitch`
3. Framework preset: **Vite** (auto-detected)
4. Build command: `npm run build` (default)
5. Output directory: `dist` (default)
6. No env vars required
7. Deploy

Every push to `main` ships to production; every other branch gets a preview URL.

## Local

```bash
npm install
npm run dev      # http://localhost:5180
npm run build    # outputs to dist/
npm run preview  # serves dist/ locally
```

## Configuration

`vercel.json` handles:
- `Cache-Control: immutable` for `/assets/*` (hashed filenames)
- `Cache-Control: no-cache` for `index.html`
- Basic security headers

No SPA rewrite rule needed — the app uses hash routing (`/#5` for slide 5), so every URL resolves to `index.html` at the server level and the client handles the rest.

## Social preview

`index.html` references `/og.png` for Open Graph / Twitter card unfurls. Drop a 1200×630 PNG at `public/og.png` before shipping, or the preview falls back to a text card.

## Keyboard

- `←` `→` / `space` — navigate
- `1`–`9` — jump to slide
- `Home` / `End` — first / last
- `M` — mute / unmute UI sounds
