# DESIGN.md - Paroki Santo Andreas Rasul Margo Agung

## Design Read
Reading this as: Catholic parish community & liturgical portal for parishioners and visitors in Lampung Selatan, in a warm editorial sanctuary style, dial `ENERGY 2 / RHYTHM 3 / MOTION 2`.

## Three Dials
- **ENERGY 2 (Balanced):** Warm architectural dignity suitable for a parish church without loud marketing tricks or sterile boilerplate.
- **RHYTHM 3 (Varied):** Distinct section compositions across every band (split editorial hero with photography, asymmetric bulletin + sanctuary devotion card, structured liturgical timetable, curated gallery strip, and tiered stasi directory).
- **MOTION 2 (Purposeful):** Calm scroll-reveal transitions (`translateY(16px)`), crisp interactive state transitions, and zero infinite pulses or blocking splash overlays.

## Core Palette (WCAG AA Verified)
- **Core 1 - Warm Parchment Stone:** `--bg: #F6F3EC`, `--bg-alt: #ECE7DC`, `--surface: #FFFFFF`, `--surface-alt: #FAF8F4` (evokes sunlit limestone and liturgical missal paper).
- **Core 2 - Warm Obsidian Ink:** `--ink: #181614`, `--ink-soft: #4A453E` (8.5:1 on `#F6F3EC`), `--ink-muted: #665F56` (5.6:1 on `#F6F3EC`) (warm charcoal ink that avoids cold digital `#000000`).
- **Accent - Liturgical Aged Brass:** `--gold: #855E08` on light surfaces (5.83:1 on `#FFFFFF`, 5.26:1 on `#F6F3EC`, 4.86:1 on `#ECE7DC`), `--gold-bright: #E5C158` on dark sanctuary surfaces (`#181614`, 10.12:1). Used sparingly at focal moments: active markers, liturgical borders, and primary sacred cross emblems.

## Purpose-Gate Decisions (R-01 to R-31)
- **Typography (R-06):** `Playfair Display` for liturgical headings and scripture quotes paired with `Plus Jakarta Sans` for crisp Indonesian body legibility and table scanning.
- **Background & Hero (R-01, R-07):** Solid warm obsidian hero backdrop with a real framed architectural photograph of Gereja Paroki Margo Agung (`fetchpriority="high"`), zero blurred glowing orbs and zero graph-paper grids.
- **Icons (R-04):** Minimal custom SVG icons for navigation/controls and the Saint Andrew cross motif (`✝`) strictly where liturgical identity belongs; zero decorative emojis in error/empty states.
- **Button Arrows (R-08):** Omitted on internal CTA buttons; reserved strictly for external map links (`↗`) and quiet inline text links (`Lihat semua`) where directional navigation clarifies destination.
- **Badges (R-09):** No pill eyebrow above H1; liturgical season and mass categories use flat rectangular/soft-radius tags only where categorizing real data.
- **Glassmorphism (R-10):** Dose-capped to the floating navigation bar and active modal backdrop; all content cards stay solid parchment/white for clear foreground hierarchy.
- **Border Radius (R-11):** Varied deliberately (`10px` inputs/controls, `16px` editorial cards, `20px` featured sanctuary frames, `9999px` reserved for floating navigation pills and filter chips).
- **Shadow (R-12):** Flat hairlines at rest for reading blocks; subtle elevation shadow reserved for floating navigation, modals, and hovered interactive cards.
- **Card Variation (R-14):** Home schedule uses an asymmetric editorial intro + structured liturgical timetable rows instead of three identical centered icon cards; Warta & Renungan pair a hairline bulletin list with a dark sanctuary scripture card.
- **Animations (R-19):** Unified `cubic-bezier(0.22, 1, 0.36, 1)` vertical reveal and smooth CSS grid accordion expansion, honoring `prefers-reduced-motion: reduce` with zero infinite pulses.
