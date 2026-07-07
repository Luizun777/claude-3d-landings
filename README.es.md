<p align="center">
  <img src="docs/assets/banner.svg" alt="claude-3d-landings" width="100%" />
</p>

<h1 align="center">claude-3d-landings</h1>

<p align="center">
  <b>Describe tu producto. Responde un brief corto. Suelta tus imágenes.</b><br/>
  Un equipo de agentes de Claude investiga tu nicho, define la dirección de arte y construye una<br/>
  landing 3D estilo Awwwards (hero WebGL, animaciones de scroll, tipografía gigante) reutilizable en cualquier proyecto.
</p>

<p align="center">🇬🇧 <a href="README.md"><b>English documentation</b></a></p>

---

## ✨ Qué incluye

- **6 agentes especializados** (`.claude/agents/`): researcher, art-director, 3d-artist, motion-designer, frontend-dev y qa-reviewer, orquestados por `CLAUDE.md`.
- **8 skills** (`.claude/skills/`): el cuestionario de brief, metodología de investigación, 10 recetas de dirección de arte, 7 flujos de animación con nombre, recetas de heroes 3D, recetas GSAP de scroll, shaders GLSL, presupuesto de performance y rutas de handoff.
- **Un template funcional** (`template/`): Vite + React 19 + react-three-fiber + drei + GSAP (ScrollTrigger y SplitText, ahora 100% gratis) + Lenis + Tailwind v4. Compila de fábrica con arte procedural de placeholder.

## 🎬 Cómo funciona

1. **Brief** — le dices a Claude qué necesitas; te hace las preguntas del brief y le pasas las imágenes que quieres ver en 3D (`assets/input/`).
2. **Investigación** — el `researcher` analiza tu nicho, competencia y referentes.
3. **Dirección de arte** — el `art-director` propone concepto, paleta, tipografías y el hero 3D. **Tú apruebas.**
4. **Construcción** — `3d-artist` + `motion-designer` + `frontend-dev` personalizan el template.
5. **QA** — `qa-reviewer` audita build, performance y accesibilidad.
6. **Entrega** — `npm run dev` y a producción (o intégralo en tu proyecto con la skill `handoff`).

Todo el contenido vive en **un solo archivo**: `template/src/config/site.config.js` (copy, paleta, fuentes, objeto del hero, tus imágenes). Los agentes editan ese archivo; los componentes solo lo leen.

## 🚀 Inicio rápido

Necesitas [Claude Code](https://docs.claude.com/en/docs/claude-code) (o Cowork) y Node 20+.

```bash
git clone https://github.com/TU_USUARIO/claude-3d-landings.git
cd claude-3d-landings

# Setup en un paso: valida Node + Claude CLI e instala las deps del template.
# Con --global además instala las skills/agentes en ~/.claude —
# valida lo que ya tienes y solo copia lo que falte.
bash scripts/setup.sh          # macOS / Linux
# .\scripts\setup.ps1          # Windows PowerShell (añade -Global)

claude
```

Y le pides lo que necesitas:

> *"Quiero una landing para mi marca de café de especialidad. Tengo 3 fotos del producto que quiero ver en 3D."*

Claude corre el brief, te pregunta lo necesario, sueltas tus imágenes en `assets/input/`, apruebas la dirección de arte y recibes la landing terminada en `template/`:

```bash
cd template && npm install && npm run dev
```

## 🧠 El equipo de agentes

| Agente | Fase | Hace |
|---|---|---|
| `researcher` | 1 | Nicho + competencia, ángulo de mensaje, mapa de secciones, copy semilla |
| `art-director` | 2 | Concepto, tokens exactos de paleta/tipografía, lenguaje de motion, hero 3D |
| `3d-artist` | 3 | Escenas R3F: objeto del hero, tus imágenes como planos con shader, partículas, GLB |
| `motion-designer` | 3 | Coreografía Lenis + ScrollTrigger + SplitText |
| `frontend-dev` | 3 | Secciones, copy final, responsive, meta SEO |
| `qa-reviewer` | 4 | Build, presupuesto de performance, a11y, veredicto |

## 🧰 Las skills

| Skill | Qué codifica |
|---|---|
| `brief-3d-landing` | Intake detallado: objetivo, público, CTA, receta de estilo con nombre, flujo de animación + intensidad, detalles de superficie, imágenes |
| `research-landing` | Metodología de investigación → reporte accionable de 1 página |
| `art-direction` | 10 recetas de estilo listas, de `dark-lux` a `liquid-chrome` (tabla completa abajo) |
| `hero-3d` | Recetas de hero: objeto paramétrico, imagen→plano 3D, partículas, modelos GLB |
| `scroll-motion` | 9 recetas GSAP + 7 flujos de animación con nombre (`scroll-story`, `product-exploded`, `portal-zoom`…) |
| `shaders` | GLSL: displacement al hover, RGB shift, grain, gradientes animados |
| `performance-3d` | Presupuestos duros (draw calls, texturas, DPR, bundle) + checklist QA |
| `handoff` | 3 caminos para publicar: estático, crecer a producto, trasplantar a Next.js |

### 📥 Cómo instalar las skills

**Opción A — por proyecto (cero configuración, recomendada).** Las skills y agentes de `.claude/` se detectan automáticamente al abrir Claude Code *dentro de este repo*. Clonas → `claude` → listo.

**Opción B — global para tu usuario.** Para tenerlas en todos tus proyectos. El script de setup valida lo que ya está instalado y copia solo lo que falta:

```bash
bash scripts/setup.sh --global     # macOS / Linux
# .\scripts\setup.ps1 -Global      # Windows PowerShell
```

O manualmente:

```bash
# macOS / Linux
cp -r .claude/skills/* ~/.claude/skills/
cp -r .claude/agents/* ~/.claude/agents/

# Windows (PowerShell)
Copy-Item -Recurse .claude\skills\* $HOME\.claude\skills\
Copy-Item -Recurse .claude\agents\* $HOME\.claude\agents\
```

**Opción C — Cowork (Claude Desktop).** Ajustes → Capacidades → Skills → añade la carpeta de la skill (o comprime la carpeta en zip y renómbrala `nombre.skill` para compartirla/instalarla). Luego selecciona la carpeta de este repo en Cowork y pide tu landing.

> Verifica con `/skills` (o pregunta "¿qué skills tienes?") dentro de Claude Code.

## 🖼️ El template

```
template/
├── index.html               # fuentes + meta SEO
├── src/
│   ├── config/site.config.js   ← única fuente de verdad (copy + theme)
│   ├── styles/global.css       # tokens de diseño como CSS vars + utilidades
│   ├── hooks/useLenis.js       # smooth scroll ⇄ sincronizado con ScrollTrigger
│   ├── three/                  # HeroScene · FloatingObject · ImagePlane (shader) · Particles
│   └── components/sections/    # Hero · ShowcaseImages · Features · Manifesto · CTA
└── public/images/              # aquí terminan tus imágenes
```

Decisiones ya tomadas: un solo canvas protagonista con DPR limitado, cero assets por CDN en runtime, gradientes procedurales cuando aún no tienes imágenes, `prefers-reduced-motion` respetado, y todo GSAP dentro de `gsap.context` con cleanup.

## 🎨 Recetas de estilo

| Receta | Para | Sensación |
|---|---|---|
| `dark-lux` | marcas premium, hardware, agencias | casi negro, oro apagado, lento y pesado |
| `glass-tech` | SaaS, AI, fintech | azul profundo, indigo→cian, preciso y rápido |
| `soft-editorial` | belleza, arquitectura, portfolios | blanco hueso, serif con itálicas, aire |
| `brutalist-neon` | streetwear, gaming, eventos | negro, lima, agresivo y físico |
| `organic-pastel` | comida, wellness, apps amables | crema, coral, juguetón |
| `minimal-mono` | editorial, consultoría, portfolios serios | blanco y negro, hairlines, aire |
| `bento-grid` | SaaS con muchas features, dashboards | celdas modulares, densidad ordenada |
| `aurora-dream` | AI creativa, música, marcas etéreas | gradientes etéreos, flotando siempre |
| `liquid-chrome` | música, drops de moda, eventos digitales | cromo Y2K, monospace, elástico |
| `neo-tactile` | herramientas indie, fintech joven, educación | bordes crudos, sombras duras, físico |

Y **7 flujos de animación** que puedes pedir por nombre en el brief: `scroll-story` · `product-exploded` · `portal-zoom` · `gallery-horizontal` · `text-kinetic` · `minimal-fade` · `micro-playful` — cada uno con intensidad `sutil / media / cinemática`.

## 📦 Publicarlo

Tres caminos documentados en la skill `handoff`: **A)** subir `template/dist` como sitio estático (Vercel/Netlify/Pages) · **B)** hacer crecer el template hasta ser el producto (router, formularios, analytics) · **C)** trasplantar `src/three/` + secciones + tokens a un proyecto React/Next existente.

## 🙏 Créditos e inspiración

Construido sobre [three.js](https://threejs.org), [react-three-fiber / drei](https://github.com/pmndrs/react-three-fiber), [GSAP](https://gsap.com) (gratis para todos desde la 3.13 — gracias Webflow), [Lenis](https://lenis.darkroom.engineering) y [Vite](https://vite.dev). Norte estético: las landings WebGL de Awwwards/Godly y los flujos de diseño con IA que comparte la comunidad.

## 📄 Licencia

[MIT](LICENSE) — úsalo, vende con él, remézclalo. Una estrella ⭐ se agradece.
