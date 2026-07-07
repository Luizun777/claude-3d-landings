---
name: performance-3d
description: Presupuesto de performance y checklist QA para landings con WebGL (draw calls, texturas, DPR, bundle, reduced-motion). Úsala en la FASE 3 al construir y en la FASE 4 al auditar.
---

# Performance 3D — presupuesto y checklist

Una landing que no corre a 60fps en un portátil promedio está MAL, por bonita que sea.

## Presupuesto (límites duros)
| Métrica | Límite | Cómo verificar |
|---|---|---|
| Draw calls | < 100 | `gl.info.render.calls` en useFrame (log temporal) |
| Triángulos en escena | < 300k (hero), < 150k por GLB | `gl.info.render.triangles` |
| Texturas | ≤ 2048px y ≤ 500 KB c/u | `ls -la public/images` + dimensiones |
| DPR | clamp `[1, 2]` desktop, `[1, 1.5]` mobile/cards | prop `dpr` del Canvas |
| Partículas | ≤ 3000 desktop, ≤ 1000 mobile | prop `count` |
| Chunk JS principal | < 800 KB gzip | salida de `npm run build` |
| GLB | ≤ 2 MB comprimido Draco | tamaño de archivo |

## Técnicas obligatorias en el template
- Un `<Canvas>` protagonista (hero). Canvases secundarios: `dpr [1,1.5]`, `gl={{ antialias: false, powerPreference: 'high-performance' }}`.
- Sin `Environment` de drei con presets (baja HDRIs por red). Luces manuales.
- `useFrame` sin allocations: vectores/quaternions creados fuera (useMemo/refs) y reutilizados.
- Geometrías/materiales compartidos con `useMemo`; dispose automático de R3F confiado (no crear en cada render).
- Imágenes DOM: `loading="lazy"` bajo el fold, `decoding="async"`, dimensiones explícitas (no CLS).
- Fuentes: `display=swap` en Google Fonts, preconnect en index.html.
- `prefers-reduced-motion`: CSS global ya lo respeta; en JS usa `gsap.matchMedia()`; en 3D reduce `Float`/rotaciones a estático.
- Mobile (`max-width: 768px`): partículas /3, displacement OFF, dpr 1.5.

## Compresión de assets
- GLB: `npx gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp`
- Imágenes: `npx sharp-cli -i in.jpg -o public/images/out.webp --resize 1600` (o cualquier convertidor a webp q≈80).

## Checklist QA (FASE 4 — qa-reviewer)
1. `npm run build` limpio; chunk principal < 800 KB gzip.
2. Grep `dpr=` presente con clamp; grep `new THREE.` dentro de `useFrame(` → 0 resultados.
3. Texturas dentro de presupuesto (tamaño y peso).
4. Scroll de arriba a abajo sin jank con CPU 4x throttle (si hay navegador disponible) — o revisión estática de los patrones.
5. `ctx.revert()` en todos los useEffect con GSAP; `lenis.destroy()` en el hook.
6. Sin fetch a CDNs en runtime (grep `https://` en src/ → solo fonts en index.html).
7. Lighthouse (si hay navegador): Performance ≥ 85 desktop. Reporta el número.
