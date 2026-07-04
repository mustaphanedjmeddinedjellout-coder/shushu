# For My Moon 🌙

A small interactive story — a lonely star searching the night for its moon.
Built to be opened from a QR code hidden inside a gift box, and experienced on a phone.

**Stack:** React · Vite · TailwindCSS · Framer Motion · Lucide React

## The story

1. **Intro** — an almost-black sky. One tiny star.
2. **The journey** — the sky wakes, constellations connect (one of them is a heart), and the moon rises.
3. **The apology** — the star speaks, one sentence at a time.
4. **Tap the moon** — she pulses; one touch and the star crosses the sky to reach her.
5. **The letter** — the moon opens into a glowing page that writes itself.
6. **Forever** — the star settles into orbit around her, the camera pulls back, and one last gift waits below.

## Run it

```bash
npm install
npm run dev      # local preview at http://localhost:5173
npm run build    # production build in dist/
```

Handy while polishing: jump straight into a scene with
`http://localhost:5173/?scene=finale` (also: `journey`, `apology`, `moonTap`, `letter`).

## Put it behind the QR code

1. `npm run build`
2. Deploy the `dist/` folder anywhere static — Netlify Drop (drag-and-drop, no account
   config needed), Vercel, Cloudflare Pages, or GitHub Pages all work.
3. Generate a QR code pointing at the deployed URL and print it small enough
   to hide inside the box.
4. Scan it once yourself, on your actual phone, before wrapping the gift. ✨

## Little details worth knowing

- She's a programmer. Tell her to open the console. (Or don't — she will anyway.)
- View-source has something for her too.
- `prefers-reduced-motion` is respected: the sky calms down and the letter appears instantly.
- Everything animates with transforms and canvas only, so it stays smooth on phones.

Made with React, coffee ☕, late-night debugging, and lots of love.
