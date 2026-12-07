# Feature: psicopedagoga-ro landing (Apple HIG, warm revision)

> Revision 2026-12-07: light-only warm palette, pastel section tints and product-colored cards. Second revision: editorial type (Newsreader + Manrope + IBM Plex Mono), asymmetric split hero, numbered catalog list, open about, two-column FAQ and full-bleed contact. The current CSS is authoritative where this spec still describes the first HIG layout.

Bind: `.ulpi/design/DESIGN.md`. The design is a **web adaptation of Apple's principles and foundations**, not a copy of iOS/macOS controls. Replace the incumbent cream/serif/terracotta world completely.

## Review of the incumbent (why replace it)

- **High, craft:** `apple-design-skill/SKILL.md › Lens 3` names the exact template the live page uses: warm cream, high-contrast serif, terracotta accent. A palette and type pairing that arrive with no reason rooted in the product are a default, not a choice.
- **High, point of view:** the page has no product artifact. The CSS book covers are decoration; the visitor cannot see what a workbook actually looks like.
- **Medium, hierarchy:** numbered eyebrow labels (“02 — Los materiales”) decorate sections that are not a sequence (`SKILL.md › Lens 3`: structure must encode information).
- **Medium, accessibility:** the mobile menu has no focus trap and two controls named “Cerrar menú”; the terracotta small text is borderline at 4.5:1.
- **Medium, conventions:** no dark appearance, no product imagery, no clear system of surfaces. The page is competent but generic.
- **What works:** the copy is warm and concrete; the WhatsApp path is direct; the four product descriptions are useful; the FAQ is native and scannable. Keep those.

## Target and job

Familias, docentes, profesionales y adultos mayores de Argentina que llegan desde Instagram o WhatsApp. The single job: understand what the four PDF workbooks are, see a real page, and start a WhatsApp conversation with Rocío. Mobile-first.

## Primary journey

1. Hero: read the promise, see the open workbook spread, understand the four audiences.
2. Catalog: open each card, see a real page, read what it includes, choose “Pedir”.
3. How it works: understand the one-to-one purchase.
4. About / FAQ: resolve trust and format questions.
5. Contact: WhatsApp, Instagram or phone.

## States

- **Static page.** No loading, empty or error content states. External links open a new tab.
- **FAQ:** native `<details>`; chevron rotates 180°; answer is visible when open.
- **Mobile menu:** closed = off-canvas, `aria-hidden="true"`, body scroll free; open = full-screen sheet, `aria-expanded="true"`, body locked, Escape closes, focus moves to the close button and returns to the menu button. Trap focus inside while open.
- **Dark appearance:** follows `prefers-color-scheme`; no manual switch. The page images stay white paper.
- **Reduced motion:** no spread entrance, no hover transforms, no smooth scroll; all content visible.
- **WhatsApp fallback:** the phone `tel:+5493624124022` and Instagram are visible in the contact card and footer.
- **No JS:** React SPA; static title/description/OG remain. Do not hide content behind opacity by default; the hero entrance is progressive enhancement.

## Layout and sections

### 1. Nav (52px, sticky)

- Container 1120; brand left: 32px accent rounded square with white “R” in display 600, plus “Rocío García” 17px/600. No subtitle; keep it clean.
- Center/right links: “Cuadernillos”, “Cómo funciona”, “Sobre mí”, “Preguntas” (14px, muted, hover text).
- Right CTA: “Escribime” in a 36px accent pill (13px/600, 999px). On screens < 900, show brand + “Menú” button (44px) only.
- Background `rgba(255,255,255,.72)` + blur/saturate 180%; 1px bottom border. Dark equivalent. This is the only blurred layer.
- No active scroll-spy; the page is short. Do not add a fake progress bar.

### 2. Hero (centered, product-led)

- Top padding 120/88; centered container max 900.
- Eyebrow 14px muted: “Psicopedagogía · Gerontología · Resistencia, Chaco”. Sentence case, not uppercase.
- H1 display 600, clamp(44px, 6.2vw, 76px), line-height 1.04, tracking -0.025em, max 18ch: “Herramientas para acompañar el aprendizaje, la crianza y la memoria.”
- Subcopy 17px/1.6 muted, max 58ch: “Soy Rocío García, psicopedagoga y gerontóloga. Cuadernillos PDF para familias, docentes y profesionales.”
- Actions: primary pill “Ver los cuadernillos” (accent) + text link “Escribime por WhatsApp” with a 16px arrow. Center. 44px min height, 12px gap.
- Chips row: “Familias”, “Docentes”, “Adultos mayores”, “Profesionales” (static, 999px, 1px border, 13px muted). 8px gap; wrap.
- **Workbook spread** below: a stage max 760, `#ececee` (dark `#2c2c2e`), 28px radius, 30px padding, shadow. Two page images `/previews/rutinas.png` and `/previews/memoria.png` at 50% width, 8px gap, 8px radius, 1px border, `object-fit: cover`. Left rotate(-1.4deg), right rotate(1.4deg); hover ±2.2deg and translateY(-4px). A small “PDF · 4 cuadernillos” pill at the bottom center of the stage? Optional; keep a 12px caption below the stage instead: “Vista previa de dos cuadernillos. PDF para imprimir.”
- Entrance: stage opacity 0 → 1, translateY 16 → 0, scale .98 → 1, 700ms, 120ms delay. No other hero animation.

### 3. Catalog (light gray section)

- Header left: label 13px/600 accent “Los cuadernillos”; H2 600 clamp(36px, 4.5vw, 52px) “Cuatro materiales para empezar.”; sub 17px muted max 60ch.
- Grid 2×2, gap 24; cards `surface`, 24px radius, 1px border, padding 24, shadow `sm`, hover translateY(-3px) + stronger shadow 200ms.
- Card anatomy:
  - Preview stage: `elevated` (dark `#2c2c2e`), 18px radius, padding 18, aspect 4/5; `<img>` `/previews/{id}.png`, 6px radius, 1px border, shadow. Alt: “Vista previa del cuadernillo {title}”.
  - `13px/600 accent` audience line: “Para familias”, “Para adultos mayores”, “Para docentes”.
  - Title display 24px/600, subtitle 15px muted.
  - Description 15px/1.55 muted, max 2–3 lines.
  - Footer: price 13px muted “Valor a consultar” + “Pedir” accent text link with arrow, 44px min height. Divider above.
  - The card is an `<article>`; the CTA is a link. Do not make the whole card a link (the preview is not a destination).
- Product data/order from `src/content.ts`: rutinas, memoria, limites, aula. Keep copy and bullets; show bullets only if the card has room? Use 2 bullets max in a compact 14px list, or omit bullets and use the description. Apple cards are concise: use description only, no bullet list. The full bullets remain in the data for future detail pages; do not add a detail page now.
- Mobile: 1 column; preview stage padding 16; title 24.

### 4. How it works (white section)

- Header left: label “Cómo funciona”; H2 “De la duda al PDF, sin vueltas.”; sub 17px muted.
- 3-column sequence, no cards: each column has a 36px accent number (display 600, 20px) in a 44px circle? Use a 40px rounded square `accent` with white number, 12px radius. Title display 20px; body 15px muted. 1px top border above each column; 32px gap. On mobile, stack with 1px dividers between rows.
- Step copy: choose the workbook, write on WhatsApp, coordinate payment and receive the PDF.
- Closing text link: “¿No sabés cuál elegir? Escribime y te oriento.” accent.

### 5. About (light gray section)

- One white card, 28px radius, padding 40/48, grid 4/8 (mobile stack).
- Left: the **monogram tile** 200×200, accent, 28px radius, white “R” display 96px, small “RG” 12px white/80 at the bottom. It is a photo placeholder; do not show a fake portrait.
- Right: label “Sobre mí”; H2 display 36–44px “Acompañar es mirar a cada persona, no a la etiqueta.”; two short paragraphs from the incumbent (keep facts); a row of four chips: “Psicopedagoga”, “Gerontóloga”, “Resistencia, Chaco”, “Talleres para familias y escuelas”; an Instagram text link “Ver mi trabajo en Instagram” with arrow.
- No dark/colored block; the contact card is the only colored moment.

### 6. FAQ (white section)

- Header left: label “Preguntas”; H2 “Antes de escribir.”; sub “Si tu duda no está acá, mandame un mensaje.”
- Grouped list card: white, 24px radius, 1px border, overflow hidden. Each row 1px bottom border. Summary 17px/600, 20px padding; 44px min height; chevron 16px muted at right; open chevron rotates 180°. Answer 15px muted, padding 0 20px 20px 20px, max 65ch. Six questions from `content.ts`. Native details; no accordion JS.

### 7. Contact (accent card)

- Inside the container, a 32px radius accent card, padding 64/40, centered. White H2 display clamp(32px, 4vw, 48px): “Empecemos por una conversación.” Sub 17px white/80 max 50ch: “Contame qué necesitás y te oriento con el material que mejor se adapte a tu familia, tu aula o tu consultorio.”
- Actions: white pill “Escribime por WhatsApp” with the WhatsApp glyph in accent (not green) + text link “@psicopedagoga.ro” in white/80. Phone `+54 9 362 412-4022` in 13px white/70.
- Dark mode: keep the accent teal card; white text; the button remains white with accent text.

### 8. Footer

- `background` with 1px top border; 48px padding; brand left, links center, contact/legal right. 13px muted. A small “PDF / 2026” caption. No dark footer block.
- Legal: “© 2026 Rocío García. Materiales para uso personal y profesional. No se permite su reventa.”

### 9. Mobile menu and bottom CTA

- Top bar 52px; “Menú” 44px text button (13px/600 accent) or a three-line icon; use a simple text button, Apple-like.
- Full-screen sheet: `surface`, top bar with brand + “Cerrar”, links 32px display 600, 64px rows, 1px dividers, a 44px accent pill “Escribime” at the bottom. Blur not needed. Body locked; Escape; focus trap.
- Fixed bottom bar on mobile: `rgba(255,255,255,.82)` + blur, 1px top border, safe-area padding; a 44px accent pill “Escribime” full width within 16px. Body padding-bottom 80px. On desktop, no fixed bar.
- The bottom bar and the menu CTA both use the general WhatsApp message.

## Component contracts

- **Primary button:** 999px; 44px min-height; 15px/600; accent/white; padding 12px 22px; hover accent-hover + translateY(-1px) (disabled under reduced motion); focus ring 2px accent offset 2.
- **Secondary:** text link 15px/600 accent with a 16px arrow; 44px min-height; underline on hover; no box.
- **Card:** 24px radius; 1px border; surface; shadow sm; padding 24; no nested cards. The preview stage inside is a surface, not a card; it has no border/shadow of its own beyond the page image.
- **Chip:** 999px; 1px border; 13px muted; 8px 12px; static.
- **Preview image:** 4:5; 6px radius; 1px border; `loading="lazy"` except the hero spread (`loading="eager"`); explicit width/height to avoid layout shift.
- **Icons:** inline SVG, 1.6px stroke, 16/18px; WhatsApp glyph is the only brand glyph; no filled UI icons.
- **Dark tokens:** apply via `prefers-color-scheme`; page images remain white. Do not invert images.
- **Focus:** 2px accent outline, 2px offset, never removed. Skip link to `#contenido`.
- **Motion:** only the hero spread entrance and card hover; no scroll reveals, no parallax, no autoplay.

## Responsive

- >= 1024: container 1120; 2×2 cards; hero spread 760; 3-column steps; about 4/8.
- 640–1023: container 100% - 48; hero spread 100%; cards 2×2 until 760, then 1 column; about stacks at 900; steps 3 columns until 760.
- < 640: 24px gutters; H1 44–52; hero spread 100% with 16px stage padding; cards 1 column; nav text menu; bottom bar; contact padding 40 24.

## Accessibility

- Contrast from DESIGN.md (light/dark); text on accent 6.0:1; muted 5.3:1; no color-only meaning. The audience chips include text.
- 44px minimum for links/buttons/menu rows; 12px gap.
- Semantic landmarks: header/nav, main, sections with h2, footer. One h1. Buttons vs links correct.
- Mobile menu: `aria-expanded`, `aria-controls`, `aria-hidden`, Escape, focus trap, return focus.
- `prefers-reduced-motion` and `prefers-color-scheme`.
- Images: alt text says “Vista previa del cuadernillo X”; decorative stage is `aria-hidden` only if duplicated.
- External links: `target="_blank" rel="noopener noreferrer"` and an accessible name that says “se abre en una pestaña nueva”.
- No forms; no validation states. No autoplay audio/video.

## Build handoff

Target: `general` (React + Vite + TypeScript).
Project: `/Users/santi/Desktop/psicopedagoga-ro`.
Design system: bespoke web, no component library, no Tailwind, no new dependencies.

Replace:
- `src/App.tsx` with the sections above.
- `src/styles.css` with tokens, light/dark, layout and components.
- `index.html`: remove Google Fonts/Manrope/Fraunces; keep title, description, canonical, OG, JSON-LD. System fonts only.
- `public/favicon.svg`: accent rounded square with white “R” (display face) and a small white dot; no text beyond the monogram.
- `src/content.ts`: keep product truth, titles, subtitles, descriptions, bullets, audience, FAQs, WhatsApp/IG/site data. Remove unused `color`/`ink`/`topics` if the new UI does not use them. Do not invent prices, claims, testimonials or credentials.

Use the real page images:
- `/previews/rutinas.png`
- `/previews/memoria.png`
- `/previews/limites.png`
- `/previews/aula.png`

Do not regenerate or alter `public/og.jpg`; the orchestrator will. Do not change `Dockerfile` or `nginx.conf`.

Run `npm run build` and `npx oxlint src`; fix all errors. Report changed files, build/lint results, deviations, and any content that needs Rocío’s confirmation. Do not commit, push or deploy.
