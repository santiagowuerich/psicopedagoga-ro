---
project: psicopedagoga-ro
register: brand
aesthetic_direction: Apple HIG clarity / warm human
color_strategy: full-palette
design_system: bespoke (web, no native components)
design_variance: 4
motion_intensity: 2
visual_density: 3
---

# Rocío García — Design Language (Apple HIG)

## Revision 2026-12-07

**Fourth direction (current): herbarium / botanical.** The poster pass was rejected. The current site uses Prata + Source Sans 3 + Caveat, cream/deep green/sage/blush/gold, arches, specimen cards and botanical line art. The CSS is authoritative.

**Third direction (rejected): worktable poster.** The editorial serif pass was rejected. The current site uses Bricolage Grotesque + DM Sans + Space Mono, a cobalt/coral/butter/mint palette, poster cards with tape and hard shadows, a full-bleed cobalt hero and a coral contact band. The CSS is authoritative; the detailed layout below describes the earlier HIG pass.

The first HIG pass read as too sober and too black. This revision keeps the HIG clarity but moves to a warm, light-only palette: ivory base, pastel section tints, product-colored cards and a deep teal footer. Dark mode is deferred. All layout and type rules below still apply.

## Design Read
La calma y la claridad de una página de producto de Apple aplicadas a un servicio humano: mucho aire, un solo acento, páginas reales de los cuadernillos como única imagen y cero decoración que no explique algo. La apuesta: la claridad también es una forma de cuidado.

## HIG basis

- `design-principles.md › Purpose / Simplicity / Craft`: every element earns its place; the page exists to help someone choose a workbook and write to Rocío.
- `design-principles.md › Delight`: one human moment (the open workbook spread), not decoration everywhere.
- `accessibility.md`: 44pt controls, contrast, keyboard, reduced motion, no color-only meaning.
- `layout.md › Visual hierarchy`: align, group, use progressive disclosure; the most important content near the top.
- `typography.md`: minimize typefaces; system/rounded SF-like faces; default body >= 17px on mobile; no light weights.
- `color.md`: one color means one thing; a single teal accent; product tints live only inside the PDF preview images.
- `writing.md`: action labels, sentence case, plain language, consistent verbs.
- `cross-platform.md`: this is a web adaptation. Apple's principles and foundations apply; iOS tab bars, menu bar and native controls do not.

## Signature
**“Mirá adentro”.** A real two-page workbook spread sits under the hero and opens slightly on hover. The same real page previews appear in the catalog. It is the one bold move; everything around it is quiet, white and precise.

## Color (locked)

### Light (current)

| role | hex | use |
| --- | --- | --- |
| background | `#fbf7f1` | page, warm ivory |
| surface | `#ffffff` | cards, sheets |
| elevated | `#f6f1e9` | hover, quiet fields |
| text | `#2a2521` | body |
| heading | `#123b3a` | h1, h2, h3 |
| muted | `#6a625b` | secondary copy |
| subtle | `#8c837b` | captions |
| border | `#e7ded3` | hairlines, card edges |
| accent | `#0b6e75` | actions, links, focus |
| accent-hover | `#095a60` | hover |
| on-accent | `#ffffff` | text on accent |
| highlight | `#f6d58a` | mark behind one hero word |
| stage | `#f3e7da` | hero spread stage |
| catalog | `#edf5ef` | pale sage section |
| steps | `#fff4dc` | pale butter section |
| about | `#f2ecfa` | pale lilac section |
| footer | `#123b3a` | deep teal footer |

Product tints (cards and preview stages only): Rutinas `#e2f2ee`, Memoria `#ece7ff`, Límites `#ffe7da`, Aula `#e3f0df`. Product accent colors: `#0b6e75`, `#4f46e5`, `#c2410c`, `#2f7d5c`.

Dark appearance is deferred. The page is light-only until a dark palette is designed and approved.

## Type (locked)

| role | family | use |
| --- | --- | --- |
| display | `ui-rounded, "SF Pro Rounded", "SFNSRounded", "Arial Rounded MT Bold", "Segoe UI", sans-serif` | hero, section titles, numbers |
| body | `-apple-system, BlinkMacSystemFont, "SF Pro Text", "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` | body, nav, buttons |

- Two families maximum. No third face. `font-variant-numeric: tabular-nums` for prices and counts.
- Scale: 12, 14, 16, 17, 20, 24, 32, 40, 52, 68, 82px. Body 17px mobile / 17px desktop; line-height 1.5. Display line-height 1.05, tracking -0.02em.
- No weights below 400. Labels are 13px/600 in sentence case, not uppercase eyebrows.
- Display text uses `text-wrap: balance`; body uses `text-wrap: pretty`.

## Layout

- Container 1120px; page gutters 24px mobile, 48px desktop.
- Section padding 96px mobile, 128px desktop. Hero top padding 120px desktop, 88px mobile.
- Radius scale: `8px` small, `18px` preview stage, `24px` cards, `32px` feature stage/contact, `999px` pills/chips.
- Elevation: `0 1px 2px rgba(0,0,0,.04)`, `0 12px 32px -20px rgba(0,0,0,.18)`. No heavy shadows.
- Nav: sticky, 52px, `rgba(255,255,255,.72)` + `backdrop-filter: saturate(180%) blur(20px)`, 1px bottom border. Dark: `rgba(0,0,0,.72)`. Blur only on this functional layer.
- Hero: asymmetric split, copy left and workbook spread right; stacks on tablet/mobile. The spread is the visual anchor, not a centered product page.
- Catalog: numbered editorial list, four rows with page previews, not a card grid.
- Steps: three serif-numbered columns with colored top rules.
- About: open two-column spread with a vertical rule and a monogram tile; no card.
- FAQ: two columns, ruled Q&A; no card.
- Contact: full-bleed teal band; no rounded card.
- Sections alternate ivory, sage, butter and lilac; the footer is deep teal. Light only.

## Signature details

- Workbook spread: two 4:5 page images side by side on a `#ececee` (dark: `#2c2c2e`) stage, 28px radius, 30px padding. Pages 8px radius, 1px border, shadow. Left page `rotate(-1.4deg)`, right `rotate(1.4deg)`; hover opens to ±2.2deg and lifts 4px. One entrance animation only.
- Buttons: pill (999px), 44px min-height, 15px/600. Primary accent with white text; secondary transparent with `text` and a 1px border; text link accent. No gradients, no glass, no shadow on buttons.
- Chips: 999px, 1px border, 13px muted; static, not fake filters.
- FAQ: grouped white list, 24px radius, rows separated by 1px `border`, chevron rotates 180° on open. Native `<details>`.
- Monogram tile: 200px square, accent background, white rounded “R”, 28px radius, small “RG” caption. It is the photo placeholder; a real portrait can replace it later.

## Motion

- One orchestrated hero entrance: spread fades/translates/scales in (700ms, 120ms delay). No scroll reveals. Card hover 200ms; menu sheet 300ms.
- Easing `cubic-bezier(.25,.1,.25,1)`. No bounce. `prefers-reduced-motion: reduce` removes all transforms/animations and smooth scroll.
- No autoplay media; this is a static storefront.

## Voice

- Spanish Rioplatense, warm and plain. Sentence case. Action verbs stay consistent: “Ver los cuadernillos”, “Pedir por WhatsApp”, “Escribime”.
- No em-dashes, no buzzwords, no fake numbers, no invented testimonials. “Valor a consultar” until real prices exist.
- Every link says where it goes; external links open a new tab and say so in the accessible name.

## Identity lock

Every screen must read as the same product if placed side by side.
