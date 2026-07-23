# Tech Context

## Framework & Runtime
- **Next.js**: 16.2.11 (App Router, Turbopack dev server)
- **React**: 19.2.4
- **TypeScript**: ^5
- **Node**: v24.11.1

## Styling
- **Tailwind CSS**: v4 — uses `@import "tailwindcss"` (NOT `@tailwind base/components/utilities`)
- **PostCSS**: `@tailwindcss/postcss` plugin
- **No `tailwind.config.js`** — Tailwind v4 auto-detects content
- **Custom CSS**: Pure CSS in globals.css (no @apply — not supported well in v4)
- **Gradient text**: Use `WebkitBackgroundClip: "text"` in inline styles

## Animation
- **Framer Motion**: v12.42.2
- **Variants type issue**: Do NOT use shared `Variants` objects — use inline `whileInView`/`initial`/`animate` props
- **Hydration-safe**: Random particles moved to `useEffect` + `useState`

## Icons
- **Lucide React**: v1.26.0
- **Missing in v1.26**: `Linkedin` → use `ExternalLink`, `Twitter` → use `Share2`

## Images
- **Source**: Unsplash (https://images.unsplash.com)
- **Config**: `next.config.ts` has `remotePatterns` for images.unsplash.com
- Use `<img>` tags (not Next.js `<Image>`) for Unsplash URLs

## Fonts
- **Loaded**: Via Google Fonts `@import` at top of globals.css (MUST be before `@import "tailwindcss"`)
- **Playfair Display**: Headings/serif
- **DM Sans**: Body text

## Development
- **Dev server**: `npm run dev` (runs on port 3000)
- **Build**: `npm run build`
- **Working directory**: `c:/Users/XY-HYD-05/Downloads/Dental-Clinic`
