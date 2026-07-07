---
name: brief-3d-landing
description: Cuestionario de intake para una landing 3D. Úsala SIEMPRE al inicio, cuando el usuario pida una landing, página, web o sitio ("quiero una landing para...", "hazme la página de...", "necesito una web de..."), antes de investigar o construir nada.
---

# Brief de landing 3D

Objetivo: capturar en pocas rondas todo lo necesario para investigar, dirigir arte y construir — incluyendo el ESTILO con nombre y el FLUJO DE ANIMACIÓN exacto. Guarda el resultado en `docs/brief.md`.

## Cómo preguntar
- Si tienes la herramienta `AskUserQuestion`, úsala (máx. 4 preguntas por ronda, 3 rondas).
- Si no, presenta las preguntas como lista numerada compacta.
- No interrogues: lo que el usuario ya dijo en su prompt no se re-pregunta; anótalo directo al brief.
- Ofrece SIEMPRE opciones con nombre (el usuario elige más rápido de un catálogo que de una pregunta abierta).

## Ronda 1 — Negocio
1. **Objetivo**: ¿qué debe lograr la página? (vender producto / captar leads-waitlist / portfolio-marca / evento / app download)
2. **Producto y nombre**: ¿qué es y cómo se llama? ¿Tagline existente o lo proponemos?
3. **Público**: ¿quién llega y qué le duele? (1-2 frases bastan)
4. **CTA principal**: ¿cuál es LA acción y a dónde apunta? (URL/email/#)

## Ronda 2 — Estilo (catálogo con nombre)
5. **Receta de estilo** (detalle en `art-direction`): 
   - `dark-lux` (premium oscuro, oro) · `glass-tech` (SaaS glassmorphism) · `soft-editorial` (claro, serif, aire) · `brutalist-neon` (negro+lima agresivo) · `organic-pastel` (amable, redondeado) · `minimal-mono` (B/N editorial) · `bento-grid` (celdas modulares) · `aurora-dream` (gradientes etéreos) · `liquid-chrome` (Y2K cromo+mono) · `neo-tactile` (neubrutalism, bordes y sombras duras)
   - o 1-3 links de referencia (los analizo y mapeo a la receta más cercana).
6. **Modo claro u oscuro** y ¿algún color innegociable de la marca?
7. **Tipografía**: ¿display serif (editorial), sans expandida (tech/premium), monospace (retro/dev) o libre según receta?
8. **Marca existente**: ¿logo, paleta o guías obligatorias? (si no, libertad creativa)

## Ronda 3 — Animación e imágenes (el diferencial)
9. **Flujo de animación** (elige 1-2; detalle en `scroll-motion` → Flujos nombrados):
   - `scroll-story` — el hero se queda pinned y la escena 3D evoluciona mientras scrolleas (cinemático, tipo Apple/Keychron)
   - `product-exploded` — el producto rota/se desarma por secciones con el scroll
   - `portal-zoom` — zoom continuo hacia dentro de la escena/imagen al scrollear (dreamcore)
   - `gallery-horizontal` — sección pinned con las imágenes avanzando en horizontal
   - `text-kinetic` — la tipografía es la protagonista: reveals por caracteres, marquees, manifiesto palabra a palabra
   - `minimal-fade` — sobrio: fades, micro-parallax, nada estridente
   - `micro-playful` — hovers que reaccionan (squash, magnetismo), reveals con rebote
10. **Intensidad**: `sutil` (acompaña) / `media` (se nota) / `cinemática` (es el show). Afecta duraciones, cantidad de partículas y cuántas cosas se mueven a la vez.
11. **Detalles de superficie** (multi-selección, elige 2-4): hover animado en botones/nav · scroll indicator · marquee de palabras · badge flotante (ej. "envío gratis") · preloader con logo · grain de película · cursor custom · contador de métricas.
12. **Imágenes para 3D**: ¿qué imágenes quiere ver en 3D? → pedirle que las suelte en `assets/input/` (JPG/PNG ≥1200px). Si no tiene: (a) gradientes procedurales del template, (b) placeholders de Unsplash/Pexels (solo URLs de placeholder, marcadas para reemplazo), (c) generarlas con IA si hay herramienta disponible. + **Secciones imprescindibles** (pricing, testimonios, FAQ...) e **idioma del copy**.

## Formato de docs/brief.md
```md
# Brief — {nombre}
- Objetivo: ...            | CTA: {texto} → {destino}
- Producto: ...            | Público / dolor: ...
- Receta de estilo: {nombre o links}  | Modo: {claro/oscuro} | Color de marca: ...
- Tipografía: {dirección}  | Marca: {restricciones o "libre"}
- Flujo de animación: {1-2 flujos} | Intensidad: {sutil/media/cinemática}
- Detalles de superficie: {lista}
- Imágenes: {archivos en assets/input | procedural | placeholders}
- Secciones: {lista} | Idioma copy: {es/en}
- Asunciones tomadas: {lo que decidiste tú}
```

## Al terminar
1. Verifica `assets/input/` (lista lo que encuentres y confírmalo).
2. Resume el brief en 3-4 líneas (estilo + flujo + intensidad incluidos) y anuncia la FASE 1.
