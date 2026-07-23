# System Patterns

## Architecture
- **Single-page app** with smooth scroll navigation
- All sections on one page (`/`), identified by `id` attributes
- Server Components for layout/page, Client Components for all interactive sections

## Component Structure
```
src/
  app/
    layout.tsx     # Root layout with metadata, fonts, JSON-LD
    page.tsx       # Assembles all section components
    globals.css    # Tailwind import + custom CSS
  components/
    Navbar.tsx     # Fixed nav, scroll-aware, mobile drawer
    Hero.tsx       # Full-screen hero with particles
    Services.tsx   # 6-card grid
    WhyUs.tsx      # Dark section, animated counters
    About.tsx      # Image + content + timeline
    Team.tsx       # 4 doctor cards with photos
    Testimonials.tsx # Carousel with stats
    Appointment.tsx  # 3-step booking form
    Contact.tsx    # Form + map
    Footer.tsx     # Links, newsletter, social
    FloatingCTA.tsx  # Fixed floating action button
```

## Design Patterns
- **Dark sections**: Hero, WhyUs, Testimonials (dark navy gradient)
- **Light sections**: Services, About, Team, Appointment, Contact (white/slate-50)
- **Wave dividers**: SVG paths transition between dark/light sections
- **Gradient text**: `WebkitBackgroundClip: "text"` + `WebkitTextFillColor: "transparent"`
- **Floating cards**: `motion.animate({ y: [0, -8, 0] })` with `repeat: Infinity`
- **Scroll animations**: `whileInView` with `viewport={{ once: true, margin: "-40px" }}`

## Color System
- **Primary**: `#0ea5e9` (sky-500)
- **Primary Dark**: `#0284c7` (sky-600)
- **Accent**: `#06b6d4` (cyan-500)
- **Dark BG**: `#0f172a` (slate-900)
- **Success**: `#10b981` (emerald-500)
- **Warning/Gold**: `#f59e0b` (amber-500)

## Animation Patterns
- **Entry**: `initial={{ opacity: 0, y: 20/40 }}` → `whileInView={{ opacity: 1, y: 0 }}`
- **Stagger**: `delay: i * 0.08` on mapped items
- **Hover lift**: `whileHover={{ y: -8 }}`
- **Hover scale**: `whileHover={{ scale: 1.04 }}`
- **Continuous float**: `animate={{ y: [0, -12, 0] }}` with `repeat: Infinity`
- **Counter**: `useEffect` + `setInterval` triggered by `useInView`

## SEO
- `metadata` export in layout.tsx (title, description, OG, Twitter)
- `viewport` export (separate from metadata per Next.js 16 API)
- JSON-LD schema (`@type: "Dentist"`) in `<head>`
- Semantic HTML: `<section>`, `<nav>`, `<main>`, `<footer>`
- `id` attributes on all sections for anchor linking
