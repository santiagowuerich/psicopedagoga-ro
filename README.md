# Rocío García — cuadernillos PDF

Landing de una sola página para vender cuadernillos PDF de psicopedagogía y estimulación cognitiva. React + Vite, sin backend: la compra se coordina por WhatsApp.

## Desarrollo

```bash
npm install
npm run dev
```

## Editar contenido

Casi todo el texto, los productos y las preguntas están en `src/content.ts`:

- `site`: nombre, teléfono, Instagram y URL.
- `products`: cada cuadernillo (título, bajada, descripción, bullets y color de tapa).
- `faqs`: preguntas y respuestas.

Los precios no están definidos: las tarjetas muestran **“Valor a consultar”** y el CTA abre WhatsApp con un mensaje por producto. Cuando estén los valores y el medio de pago, se actualiza esa parte.

## Foto de Rocío

La portada usa un monograma **R** como marca. Para usar una foto:

1. Guardar `public/rocio.jpg` (retrato vertical, idealmente 800×1000 o más).
2. En `src/App.tsx`, dentro de `Portrait`, reemplazar el bloque `.portrait-monogram` por:

```tsx
<img className="portrait-photo" src="/rocio.jpg" alt="Rocío García" />
```

3. Agregar en `src/styles.css`:

```css
.portrait-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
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
