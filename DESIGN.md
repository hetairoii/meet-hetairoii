# Design System: Matias Silveira (`hetairoii`) — Editorial Minimalist Portfolio

## 1. Visual Theme & Atmosphere
An editorial, art-gallery airy portfolio (`Density: 3.5/10`, `Variance: 7/10`, `Motion: 6/10`) built on Swiss typographic discipline, generous negative space, and clean spatial separation. The atmosphere is calm, architectural, and trustworthy — combining warm-neutral light surfaces with a singular terracotta accent and a grounded charcoal ink closing section. Content flows naturally without keynote slide-locking or hidden hover-only actions.

## 2. Colors (Palette & Roles)
- **Canvas Alabaster** (`#F9FAFB`) — Primary page background surface across all light sections.
- **Pure Surface** (`#FFFFFF`) — Elevated project carousel cards, technical drawer surface, and framed media containers.
- **Subtle Mist** (`#F4F4F5`) — Secondary surface for technical stack pills, image letterbox frames, and subtle dividers.
- **Charcoal Ink** (`#18181B`) — Primary display and body ink, high-contrast pills, and the grounded closing Contact/Footer canvas. Never use `#000000`.
- **Muted Steel** (`#71717A`) — Secondary copy, role dates, category labels, and supporting metadata.
- **Whisper Border** (`#E4E4E7`) — Crisp `1px` structural dividers, card outlines, and `2x2` capability grid rules.
- **Signal Terracotta** (`#C84B28`) — Single brand accent (67% saturation). Used strictly for the availability dot, section index markers, primary CTA fill/hover, active filter indicator, and keyboard focus rings.

## 3. Typography Rules
- **Display / Headlines:** `Cabinet Grotesk` — Tight tracking (`-0.03em`), controlled `clamp()` scale, hierarchy driven by weight (`700`/`500`) and Charcoal Ink contrast rather than oversized text.
- **Body:** `Geist` — Relaxed line-height (`1.6`), minimum `16px` (`1rem`), constrained to `65ch` max line length for comfortable reading.
- **Monospace / Metadata:** `Geist Mono` — Section indices (`01`–`05`), date ranges (`Jul 2025 – Sep 2026`), project counter (`01 / 07`), and technical metrics (`86 tests`, `185+ commits`).
- **Banned Fonts:** `Inter`, generic system defaults for display, generic serifs (`Times New Roman`, `Georgia`, `Garamond`), and gradient text fills.

## 4. Components (Stylings & Rules)
- **Buttons:** Flat architectural pills (`rounded-full`) or crisp `1px` bordered controls. Tactile `-1px` vertical translate on active press. No neon or outer glow shadows. Minimum `44px` tap target. Hero has **strictly 1 primary CTA** (`Iniciar conversación`) to eliminate choice overload.
- **Project Carousel Cards:** `Pure Surface` (`#FFFFFF`), `1.25rem` (`20px`) radius, `1px` `Whisper Border` (`#E4E4E7`), flat elevation (no heavy drop shadows). **No nested pill boxes inside cards:** render stack tags as clean `Geist Mono` inline text separated by `·` or subtle hairline dividers. Always show visible action links (`Ver en vivo`, `Repositorio`) and a `Detalles técnicos` trigger — never hide links inside hover-only overlays.
- **Technical Detail Drawer:** Slide-over panel on `Pure Surface` (`#FFFFFF`) with `1px` left border, full architecture breakdown, challenges solved, and `Esc` / close button support.
- **Inputs & Interactive Controls:** Category filter tabs with clean underline state in `Charcoal Ink` / `Signal Terracotta`; ES/EN language toggle in `Geist Mono`.
- **Architectural Stack Table:** Structured `1px`-bordered horizontal rows (`Frontend`, `Backend`, `Móvil & IA`, `Infraestructura`) instead of generic 4-column sitemap lists.
- **Loaders & Empty States:** Skeletal shimmer blocks matching card aspect ratios when needed; no generic circular spinners.

## 5. Layout Principles
- **Asymmetric Split Hero (`min-h-[100dvh]`):** Left column (60%) holds availability indicator, display headline with *Inline Image Typography* (a small rounded contextual visual embedded inline at type-height between words, collapsing cleanly below the headline on `< 768px`), concise value proposition, and 1 primary CTA. Right column (40%) holds a clean, uncropped portrait with zero overlapping text and a `Geist Mono` metadata bar underneath.
- **Horizontal Carousel for Projects (`01`):** All 7 projects sit inside a smooth horizontal `scroll-snap-x` carousel with explicit `←` / `→` buttons, `01 / 07` counter, and category filters — preventing vertical page bloat.
- **Sticky Editorial Experience (`02`):** Left sticky column for section summary + downloadable/printable CV action; right column for chronological experience (*YourService VA*, *Sí Digital*), UCAB education, and 8 certifications separated by `1px` dividers.
- **2x2 Capabilities Grid (`03`):** 4-quadrant grid with `1px` structural borders inspired by Swiss agency layouts, paired with an honest, categorized tech stack matrix.
- **Human Gallery (`04`):** Asymmetric 3-row editorial showcase for MUN, UCAB Activism, and Coding Competitions using real photography without overlapping badges.
- **Responsive Collapse:** Max container width `1400px` centered. Strict single-column collapse below `768px`, zero horizontal page overflow, minimum `44px` touch targets.

## 6. Motion & Interaction
- **Spring Physics:** `stiffness: 100, damping: 20` for all interactive transitions, drawer slides, and carousel snaps.
- **Perpetual Micro-Interactions:** Subtle pulse on the availability indicator dot in `Signal Terracotta`.
- **Performance:** Animate exclusively via `transform` and `opacity`; respect `prefers-reduced-motion`.

## 7. Anti-Patterns (Banned)
- No emojis anywhere in UI, headings, or badges.
- No `Inter` font.
- No pure black (`#000000`).
- No neon, purple, or glowing shadows.
- No hover-only hidden project links.
- No overlapping text on portrait or project images.
- No 3-column equal generic feature cards.
- No filler scroll prompts ("Scroll to explore", bouncing mouse/arrows).
- No truncated descriptions ending in `...` without full detail access.
- No AI copywriting clichés ("Elevate", "Seamless", "Unleash", "Next-Gen").
