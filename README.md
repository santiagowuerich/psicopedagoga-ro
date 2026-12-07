# Rocío García — cuadernillos PDF

Landing de una sola página para vender cuadernillos PDF de psicopedagogía y estimulación cognitiva. React + Vite, sin backend: la compra se coordina por WhatsApp.

Diseño basado en **Apple HIG** con una paleta cálida y colorida: superficies crema, acentos pastel por sección, un solo teal de acción, tipografía editorial (Newsreader + Manrope + IBM Plex Mono) y páginas reales de los cuadernillos como imagen principal. Por ahora es **solo modo claro**. La especificación completa está en `.ulpi/design/DESIGN.md` y `.ulpi/design/psicopedagoga-ro.md`.

## Desarrollo

```bash
npm install
npm run dev
```

## Editar contenido

Casi todo el texto, los productos y las preguntas están en `src/content.ts`:

- `site`: nombre, teléfono, Instagram y URL.
- `products`: cada cuadernillo (título, bajada, descripción, bullets y audiencia).
- `faqs`: preguntas y respuestas.

Los precios no están definidos: las tarjetas muestran **“Valor a consultar”** y el CTA abre WhatsApp con un mensaje por producto. Cuando estén los valores y el medio de pago, se actualiza esa parte.

## Vistas previas de los cuadernillos

Las imágenes de `public/previews/` son páginas de muestra generadas con:

```bash
python3 scripts/make-previews.py
```

Son mockups de los PDF (800×1035) que se usan en el hero y en las tarjetas. Cuando existan los PDF reales, conviene reemplazar esos PNG por páginas reales exportadas a imagen.

El OG de 1200×630 se regenera con:

```bash
python3 scripts/make-og.py
```

## Foto de Rocío

La sección **Sobre mí** usa un monograma **R** como marca. Para usar una foto:

1. Guardar `public/rocio.jpg` (retrato cuadrado, idealmente 800×800 o más).
2. En `src/App.tsx`, dentro de `About`, reemplazar:

```tsx
<div className="monogram" aria-hidden="true">
  <span className="monogram-letter">R</span>
  <span className="monogram-tag">RG</span>
</div>
```

por:

```tsx
<img className="about-photo" src="/rocio.jpg" alt="Rocío García" width={800} height={800} />
```

3. Agregar en `src/styles.css`:

```css
.about-photo {
  width: 200px;
  height: 200px;
  border-radius: 28px;
  object-fit: cover;
}
```

## Build y deploy

```bash
npm run build
```

El deploy usa Docker + Nginx:

```bash
docker build -t psicopedagoga-ro .
docker run -p 8080:80 psicopedagoga-ro
```

En Dokploy se crea una aplicación con build type **Dockerfile**, branch `main`, puerto **80** y dominio `psicopedagoga.santiagowuerich.info` con Let's Encrypt.

## Checks

```bash
npm run build
npx oxlint src
```
