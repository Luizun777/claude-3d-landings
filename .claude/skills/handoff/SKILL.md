---
name: handoff
description: Cómo entregar la landing terminada e integrarla en otro proyecto con lógica de negocio (formularios, rutas, analytics, backend). Úsala en la FASE 5 o cuando el usuario diga "quiero llevarlo a mi proyecto".
---

# Handoff — de landing a producto

La landing generada vive en `template/` y es un proyecto Vite independiente. Tres caminos según lo que quiera el usuario:

## Camino A — Publicar tal cual (estático)
```bash
cd template && npm run build   # → dist/
```
`dist/` se sube a Vercel / Netlify / Cloudflare Pages / GitHub Pages. Sin servidor. El formulario del CTA puede apuntar a Formspree/Web3Forms/Google Forms mientras no haya backend.

## Camino B — La landing ES el inicio del producto
El template es React estándar; se le añade negocio encima:
1. Rutas: `npm i react-router` → envolver `App` y mover las secciones a una ruta `/`.
2. Formularios reales: reemplazar el `href` del CTA por un `<form>` con estado + fetch a tu API. Endpoints en `.env` (`VITE_API_URL`) — nunca hardcodear.
3. Analytics: script en `index.html` (Plausible/GA4) + eventos en los CTA (`data-analytics` ya está en los botones).
4. SEO extra: si se necesita SSR/SEO fuerte → migrar a Next (camino C).

## Camino C — Trasplantar a un proyecto existente (Next.js u otro React)
Qué copiar y en qué orden:
1. `src/three/` completo (HeroScene, FloatingObject, ImagePlane, Particles) — no tiene dependencias del template.
2. `src/components/sections/` las secciones que quieras + `src/hooks/useLenis.js`.
3. `src/config/site.config.js` + las CSS variables del theme (`src/styles/global.css` bloque `:root` y utilidades `.btn`, `.glass`, `.container`).
4. Dependencias: `npm i three @react-three/fiber @react-three/drei gsap lenis`.
5. En Next: los componentes con R3F/GSAP llevan `'use client'` arriba; SplitText/ScrollTrigger se registran una vez en un provider cliente.
6. Fuentes: mover los `<link>` de Google Fonts al layout/head del proyecto destino.

## Qué entregar al usuario (mensaje final)
- Cómo correrlo: `cd template && npm install && npm run dev`.
- Dónde cambiar contenido: `src/config/site.config.js` (todo el copy y theme).
- Dónde están sus imágenes: `public/images/`.
- El camino (A/B/C) recomendado según su brief, con los 2-3 primeros pasos concretos.

## Reglas
- Nunca mezclar lógica de negocio dentro de `src/three/` ni de las secciones: el negocio consume las secciones, no al revés.
- Cualquier clave/endpoint → `.env` con prefijo `VITE_` (o del framework destino). `.env` está gitignoreado.
