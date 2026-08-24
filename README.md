# Boon Vibes — Website

Premium single-page site for Boon Vibes (beauty & wellness salon), built with
Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lucide icons.

## Setup

This folder is a complete, self-contained Next.js project — package.json,
tsconfig.json, Tailwind/PostCSS config, ESLint config, and .gitignore are
all included. From inside this folder:

```bash
npm install
npm run dev
```

Then open http://localhost:3000. That's it — no extra `create-next-app`
step needed, this folder already has everything: `app/`, `components/`,
`lib/`, `public/`, `tailwind.config.ts`, `next.config.js`, `tsconfig.json`,
`package.json`.

If you unzip this and end up with a nested `boon-vibes/boon-vibes/` path,
`cd` into the inner folder (the one containing `package.json`) before
running the commands above.

The logo you uploaded is saved at `public/boon-vibes-logo.jpg` and is
already wired into the Navbar, Footer, and browser favicon
(`app/icon.jpg`).

## What to edit before launch

Everything editable lives in **`lib/data.ts`**:
- `contactInfo` — address, phone, email, hours (currently bracketed placeholders)
- `socialLinks` — Instagram / Facebook / TikTok URLs
- `testimonials` — client name + review placeholders
- `galleryImages` — swap the Unsplash URLs for real salon photography
  (keep the `size: "tall" | "normal"` field to preserve the masonry layout)
- `services` — copy only; icons are mapped separately in `ServiceCard.tsx`
  if you ever add/remove a service

Hero and About section images are Unsplash placeholders set directly in
`Hero.tsx` / `About.tsx` — swap those `src` values for real photos too.

`next.config.js` already allow-lists `images.unsplash.com` for `next/image`;
once you're using your own photos, either host them in `public/` (then
just use a root-relative `src`) or add your image host's domain there.

## Design notes

- Palette and type system are documented as comments at the top of
  `SprigDivider.tsx` and in the component code — cream/espresso/copper,
  Cormorant Garamond (display) + Jost (body).
- The recurring ring-and-sprig SVG divider (`SprigDivider.tsx`) is drawn
  from the logo's own ring/leaf motif — reuse it anywhere you add a new
  section break.
- Social icons for Instagram/Facebook/TikTok are small inline SVGs in
  `components/SocialIcons.tsx` — lucide-react dropped brand icons in v1.0
  and never shipped a TikTok mark, so these avoid a second icon package.
- Reduced-motion is respected globally via `globals.css`.
