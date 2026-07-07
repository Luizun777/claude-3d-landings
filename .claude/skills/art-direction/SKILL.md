---
name: art-direction
description: Recetas de dirección de arte (paletas, tipografías, motion, concepto 3D) para landings premium. Úsala en la FASE 2 para producir ART-DIRECTION.md y configurar el theme del template.
---

# Dirección de arte — 10 recetas

Elige UNA receta base según brief + research, adáptala al nicho y vuélcala en `docs/ART-DIRECTION.md` + `template/src/config/site.config.js → theme`. Las fuentes se cargan en `template/index.html` (Google Fonts). Combina cada receta con un flujo de animación (ver `scroll-motion` → Flujos nombrados).

## 1 — `dark-lux` (premium silencioso)
Para: marcas premium, agencias, hardware, moda, AI "seria".
- Paleta: bg `#0a0a0b` · surface `#141416` · text `#f2f0ec` · muted `#8a8781` · accent `#c8a24a` (oro apagado; alt rojo `#e04a2f`) · accent2 `#2a2a2e`
- Tipo: display **Archivo Expanded** o **Space Grotesk** 700 / body **Inter**. H1 `clamp(3rem,8vw,7.5rem)`, tracking -0.03em, MAYÚSCULAS.
- Motion: lento y pesado — dur 1–1.4s, ease `power3.out`. Flujo sugerido: `scroll-story` o `product-exploded`.
- Hero 3D: objeto metálico oscuro (`icosahedron` o GLB) con point light accent, partículas tenues, fog.

## 2 — `glass-tech` (SaaS / AI startup)
Para: apps, SaaS, herramientas dev, fintech.
- Paleta: bg `#05060f` · surface `rgba(255,255,255,.06)` · text `#eef2ff` · muted `#94a3c4` · accent `#6366f1` · accent2 `#22d3ee`
- Tipo: display **Space Grotesk** 600 / body **Inter**. Números tabulares en métricas.
- Motion: preciso y rápido — dur .6–.9s, ease `power2.out`, stagger .08. Glow en hover. Flujo: `minimal-fade` + `micro-playful` en cards.
- Hero 3D: `sphereDistort` gradiente accent→accent2, cards glass sobre el canvas.

## 3 — `soft-editorial` (belleza / lifestyle / estudio)
Para: cosmética, arquitectura, fotografía, portfolios.
- Paleta: bg `#f4f2ee` · surface `#ffffff` · text `#1c1b1a` · muted `#7d7a74` · accent `#3a5a8c` (o terracota `#b0552e`) · accent2 `#d9d5cd`
- Tipo: display **Fraunces** o **Playfair Display** (serif, itálicas de acento) / body **Karla** o **Inter**. H1 mezcla romana+itálica.
- Motion: aire y elegancia — dur 1–1.6s, ease `power4.out`, reveals con clip-path. Flujo: `text-kinetic` suave o `minimal-fade`.
- Hero 3D: imagen del usuario como `ImagePlane` grande con displacement sutil; tipografía por delante.

## 4 — `brutalist-neon` (streetwear / gaming / eventos)
Para: drops, festivales, gaming, crypto con actitud.
- Paleta: bg `#0d0d0d` · surface `#161616` · text `#fafafa` · muted `#9c9c9c` · accent `#ccff00` (alt magenta `#ff2ea6`) · accent2 `#4d4dff`
- Tipo: display **Archivo Black** o **Anton** / body **Space Grotesk**. H1 `clamp(4rem,12vw,11rem)`, puede desbordar.
- Motion: brusco y físico — dur .4–.7s, ease `expo.out`, marquees rápidos, glitches puntuales. Flujo: `text-kinetic` agresivo.
- Hero 3D: `torusKnot` wireframe+sólido en accent, rotación agresiva con scroll.

## 5 — `organic-pastel` (food / kids / wellness)
Para: comida, salud mental, educación, e-commerce amable.
- Paleta: bg `#fdf6f0` · surface `#ffffff` · text `#2b2321` · muted `#8c7f78` · accent `#e8636f` · accent2 `#f5c96b`
- Tipo: display **Sora** o **Quicksand** 700 / body **Inter**. Radius generoso (1.5rem).
- Motion: juguetón — dur .5–.8s, ease `back.out(1.4)`, squash sutil en hover. Flujo: `micro-playful`.
- Hero 3D: objeto blando (`sphereDistort` lento) pastel, o producto en `ImagePlane` con sombra suave.

## 6 — `minimal-mono` (editorial B/N, "Minimalismo")
Para: editorial, consultoría, arquitectura, portfolios serios, medios.
- Paleta: bg `#ffffff` · surface `#f5f5f4` · text `#111110` · muted `#8a8a86` · accent `#111110` (el acento ES el negro; alt un solo color `#2447ff`) · accent2 `#e5e5e2`
- Tipo: display **Inter Tight** 600 o serif **Source Serif 4** / body **Inter**. Hairlines de 1px como separadores, mucho blanco.
- Motion: casi invisible — dur .5–.8s, ease `power2.out`, solo fades y desplazamientos ≤ 16px. Flujo: `minimal-fade`.
- Hero 3D: opcional y monocromo — `ImagePlane` en B/N con displacement mínimo, o sin 3D (tipografía sola).

## 7 — `bento-grid` (SaaS denso y ordenado)
Para: productos con muchas features, dashboards, portfolios multi-disciplina.
- Paleta: bg `#0b0c10` (o claro `#f6f7f9`) · surface `#15161c` · text `#f0f2f5` · muted `#8b90a0` · accent `#7c5cff` · accent2 `#00d4a6`
- Tipo: display **Space Grotesk** / body **Inter**. Cards con radius 1.25rem y padding generoso.
- Motion: por celda — reveals stagger .06 por card, hover que eleva la celda (y -4px + sombra). Flujo: `minimal-fade` + `micro-playful`.
- Hero 3D: una celda grande del bento contiene el canvas (objeto o `ImagePlane`); el resto son celdas de contenido. La sección Features se convierte en el bento (grid asimétrico 2-3 tamaños de celda).

## 8 — `aurora-dream` (gradientes etéreos / dreamcore)
Para: AI creativa, música, meditación, web3 suave, portadas "wow".
- Paleta: bg `#070510` · surface `#120f22` · text `#f4f1ff` · muted `#9a92b8` · accent `#b967ff` · accent2 `#33d6c8` (gradientes accent→accent2 por todos lados)
- Tipo: display **Sora** o **Space Grotesk** / body **Inter**. Texto con `background-clip:text` en gradiente para acentos.
- Motion: flotante y continuo — dur 1.2–1.8s, ease `sine.inOut`, cosas que nunca dejan de moverse lento. Flujo: `portal-zoom` o `scroll-story`.
- Hero 3D: shader de gradiente animado fullscreen (skill `shaders` receta 4) + `sphereDistort` translúcido; blobs de luz (divs con blur 80px) detrás del contenido.

## 9 — `liquid-chrome` (Y2K / retro-futurista)
Para: música, moda experimental, drops tech, festivales digitales.
- Paleta: bg `#0a0a0f` · surface `#14141c` · text `#e8e8f0` · muted `#7a7a8c` · accent `#c0c0d8` (cromo) · accent2 `#39ff88` (alt cian `#00e5ff`)
- Tipo: display **Unbounded** o **Syne** 800 / body **Space Mono** (monospace = clave del vibe). Scanlines sutiles como overlay.
- Motion: elástico y raro — dur .7–1s, ease `elastic.out(1,.5)` puntual, distorsiones al hover. Flujo: `product-exploded` o `text-kinetic`.
- Hero 3D: `torusKnot` o esfera con material metálico extremo (metalness 1, roughness .05) que refleja luces de colores; texto con efecto cromo (gradiente plata en `background-clip:text`).

## 10 — `neo-tactile` (neubrutalism preciso)
Para: herramientas indie, fintech joven, educación, productos con personalidad.
- Paleta: bg `#f2efe9` · surface `#ffffff` · text `#141414` · muted `#5f5c55` · accent `#ff5d3a` · accent2 `#2447ff` — bordes negros 2px y sombras duras offset (4px 4px 0 #141414).
- Tipo: display **Archivo** 700 / body **Inter**. Botones rectangulares con borde y sombra dura.
- Motion: físico — hover desplaza la card 2px y reduce la sombra (como presionar), dur .15–.3s, ease `power1.out`. Flujo: `micro-playful`.
- Hero 3D: objeto flat-shading con outline (wireframe negro), colores planos, sin fog — todo nítido.

## Reglas transversales
- Máx. 2 familias tipográficas y 2 acentos. Contraste AA text/bg.
- El accent en <10% de la superficie: CTA, detalles, luz 3D.
- Define SIEMPRE: `dur` base, `ease` firma, escala del h1 con clamp, y el flujo de animación elegido. El motion-designer los leerá literalmente.
- Detalles de superficie (elige 2-3, no todos): hover en nav/botones, scroll indicator, marquee, badge (ej. "envío gratis"), preloader con logo, grain, cursor custom.
- Deja el `theme` del config con hex exactos; los componentes los consumen como CSS vars.
