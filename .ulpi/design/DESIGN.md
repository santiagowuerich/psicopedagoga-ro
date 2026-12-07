---
project: psicopedagoga-ro
register: brand
aesthetic_direction: Apple HIG clarity / calm human
color_strategy: restrained
design_system: bespoke (web, no native components)
design_variance: 4
motion_intensity: 2
visual_density: 3
---

# Rocío García — Design Language (Apple HIG)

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

### Light

| role | hex | use | contrast |
| --- | --- | --- | --- |
| background | `#f5f5f7` | page, section wash | text 16.4:1 |
| surface | `#ffffff` | cards, nav, sheets | - |
| elevated | `#fafafc` | hover, preview stage | - |
| text | `#1d1d1f` | headings, body | 16.4:1 on background |
| muted | `#6e6e73` | secondary copy | 5.3:1 on background |
| subtle | `#86868b` | captions, legal | 3.7:1, only >= 18px or non-essential |
| border | `#d2d2d7` | hairlines, card edges | non-text |
| accent | `#0b6e75` | links, primary CTA, focus | 6.0:1 on white |
| accent-hover | `#095a60` | pressed/hover | 7.2:1 on white |
| on-accent | `#ffffff` | text on accent | 6.0:1 |
| success | `#248a3d` | WhatsApp confirmation | 4.8:1 on white |
| warning | `#b25000` | warnings | 4.9:1 on white |
| danger | `#d70015` | errors | 6.4:1 on white |

### Dark (`prefers-color-scheme: dark`)

| role | hex | use |
| --- | --- | --- |
| background | `#000000` | page |
| surface | `#1c1c1e` | cards, nav |
| elevated | `#2c2c2e` | hover, stage |
| text | `#f5f5f7` | headings, body |
| muted | `#a1a1a6` | secondary |
| subtle | `#8e8e93` | captions |
| border | `#38383a` | hairlines |
| accent | `#64d2ff` | links, primary CTA, focus |
| accent-hover | `#9be3ff` | hover |
| on-accent | `#001a1c` | text on accent |

The PDF preview images are white paper in both appearances. They are content, not UI. WhatsApp green `#25d366` may appear only inside the WhatsApp glyph, never as a UI surface.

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
- Hero: centered copy, then the workbook spread. This is a product page, not a split hero.
- Catalog: 2×2 card grid, 24px gap; cards 24px radius.
- Sections alternate white / `background` to create rhythm, never more than two adjacent same-tone blocks.
- Dark mode uses the same structure, not an inversion of images.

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
