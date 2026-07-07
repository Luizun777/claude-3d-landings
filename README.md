<p align="center">
  <img src="docs/assets/banner.svg" alt="claude-3d-landings" width="100%" />
</p>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-c8a24a" alt="MIT License"></a>
  <img src="https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white" alt="React 19">
  <img src="https://img.shields.io/badge/three.js-r185-000000?logo=threedotjs&logoColor=white" alt="three.js">
  <img src="https://img.shields.io/badge/GSAP-3.15-88ce02?logo=greensock&logoColor=black" alt="GSAP">
  <img src="https://img.shields.io/badge/Vite-8-646cff?logo=vite&logoColor=white" alt="Vite">
  <img src="https://img.shields.io/badge/Claude_Code-agents_+_skills-d97757?logo=anthropic&logoColor=white" alt="Claude Code ready">
</p>

<h1 align="center">claude-3d-landings</h1>

<p align="center">
  <b>Describe your product. Answer a short brief. Drop your images.</b><br/>
  A team of Claude agents researches your niche, art-directs, and builds an award-style<br/>
  3D landing page (WebGL hero, scroll-driven motion, huge display type) you can reuse anywhere.
</p>

<p align="center">🇪🇸 <a href="README.es.md"><b>Documentación completa en español</b></a></p>

---

## ✨ What you get

- **6 specialized agents** (`.claude/agents/`) — researcher, art-director, 3d-artist, motion-designer, frontend-dev, qa-reviewer — orchestrated by `CLAUDE.md`.
- **8 skills** (`.claude/skills/`) — the intake questionnaire, research methodology, 10 art-direction recipes, 7 named animation flows, 3D hero recipes, GSAP scroll recipes, GLSL shaders, a hard performance budget, and handoff paths.
- **A working template** (`template/`) — Vite + React 19 + react-three-fiber + drei + GSAP (ScrollTrigger & SplitText, now 100% free) + Lenis + Tailwind v4. Builds out of the box with procedural placeholder art.

## 🎬 How it works

```mermaid
flowchart LR
    A["💬 your prompt"] --> B["📋 brief<br/>(questions + your images)"]
    B --> C["🔎 researcher"]
    C --> D["🎨 art-director"]
    D -->|your OK| E["🧊 3d-artist"]
    E --> F["🌀 motion-designer"]
    F --> G["🧱 frontend-dev"]
    G --> H["✅ qa-reviewer"]
    H --> I["🚀 dev / handoff"]
```

Everything content-related lives in **one file** — `template/src/config/site.config.js` (copy, palette, fonts, hero object, your images). The agents edit that file; components just read it.

## 🚀 Quick start

Requires [Claude Code](https://docs.claude.com/en/docs/claude-code) (or Cowork) and Node 20+.

```bash
git clone https://github.com/YOUR_USER/claude-3d-landings.git
cd claude-3d-landings

# One-shot setup: checks Node + Claude CLI, installs template deps.
# Add --global to also install the skills/agents into ~/.claude —
# it validates what's already there and only copies what's missing.
bash scripts/setup.sh          # macOS / Linux
# .\scripts\setup.ps1          # Windows PowerShell (add -Global)

claude
```

Then just tell Claude what you need:

> *"Quiero una landing para mi marca de café de especialidad. Tengo 3 fotos del producto que quiero ver en 3D."*

Claude runs the brief, asks its questions, you drop your images into `assets/input/`, approve the art direction, and get a finished landing in `template/`:

```bash
cd template && npm install && npm run dev
```

## 🧠 The agent team

| Agent | Phase | Does |
|---|---|---|
| `researcher` | 1 | Niche + competitor scan, message angle, section map, seed copy |
| `art-director` | 2 | Concept, exact palette/typography tokens, motion language, 3D hero concept |
| `3d-artist` | 3 | R3F scenes: hero object, your images as shader planes, particles, GLB |
| `motion-designer` | 3 | Lenis + ScrollTrigger + SplitText choreography |
| `frontend-dev` | 3 | Sections, final copy, responsive, SEO meta |
| `qa-reviewer` | 4 | Build check, perf budget, a11y, verdict |

## 🧰 The skills

| Skill | What it encodes |
|---|---|
| `brief-3d-landing` | Detailed intake: goal, audience, CTA, named style recipe, animation flow + intensity, surface details, images |
| `research-landing` | Research methodology → 1-page actionable report |
| `art-direction` | 10 ready style recipes, from `dark-lux` to `liquid-chrome` (full table below) |
| `hero-3d` | Hero recipes: parametric object, image→3D plane, particles, GLB models |
| `scroll-motion` | 9 GSAP recipes + 7 named animation flows (`scroll-story`, `product-exploded`, `portal-zoom`…) |
| `shaders` | GLSL: hover displacement, RGB shift, grain, animated gradients |
| `performance-3d` | Hard budgets (draw calls, textures, DPR, bundle) + QA checklist |
| `handoff` | 3 paths to ship: static, grow into product, transplant into Next.js |

### 📥 Installing the skills

**Option A — per project (zero setup, recommended).** Skills and agents in `.claude/` are picked up automatically when you open Claude Code *inside this repo*. Clone → `claude` → done.

**Option B — globally for your user.** Make them available in every project. The setup script validates what's already installed and copies only what's missing:

```bash
bash scripts/setup.sh --global     # macOS / Linux
# .\scripts\setup.ps1 -Global      # Windows PowerShell
```

Or manually:

```bash
# macOS / Linux
cp -r .claude/skills/* ~/.claude/skills/
cp -r .claude/agents/* ~/.claude/agents/

# Windows (PowerShell)
Copy-Item -Recurse .claude\skills\* $HOME\.claude\skills\
Copy-Item -Recurse .claude\agents\* $HOME\.claude\agents\
```

**Option C — Cowork (Claude Desktop).** Settings → Capabilities → Skills → add the skill folder (or zip a skill folder and rename it `name.skill` to share/install it). Then select this repo's folder in Cowork and prompt away.

> Verify with `/skills` (or ask "what skills do you have?") inside Claude Code.

## 🖼️ The template

```
template/
├── index.html               # fonts + SEO meta
├── src/
│   ├── config/site.config.js   ← single source of truth (copy + theme)
│   ├── styles/global.css       # design tokens as CSS vars + utilities
│   ├── hooks/useLenis.js       # smooth scroll ⇄ ScrollTrigger sync
│   ├── three/                  # HeroScene · FloatingObject · ImagePlane (shader) · Particles
│   └── components/sections/    # Hero · ShowcaseImages · Features · Manifesto · CTA
└── public/images/              # your images end up here
```

Design decisions baked in: single hero canvas with DPR clamp, no runtime CDN assets, procedural gradient fallbacks when you have no images yet, `prefers-reduced-motion` respected, every GSAP effect inside `gsap.context` with cleanup.

## 🎨 Style recipes

| Recipe | For | Feel |
|---|---|---|
| `dark-lux` | premium brands, hardware, agencies | near-black, muted gold, slow & heavy |
| `glass-tech` | SaaS, AI, fintech | deep navy, indigo→cyan, precise & fast |
| `soft-editorial` | beauty, architecture, portfolios | bone white, serif italics, airy |
| `brutalist-neon` | streetwear, gaming, events | black, lime, aggressive & physical |
| `organic-pastel` | food, wellness, friendly apps | cream, coral, playful |
| `minimal-mono` | editorial, consulting, serious portfolios | black & white, hairlines, whitespace |
| `bento-grid` | feature-rich SaaS, dashboards | modular cells, tidy density |
| `aurora-dream` | creative AI, music, dreamy brands | ethereal gradients, always floating |
| `liquid-chrome` | music, fashion drops, digital events | Y2K chrome, monospace, elastic |
| `neo-tactile` | indie tools, young fintech, education | raw borders, hard shadows, physical |

And **7 animation flows** you can request by name in the brief: `scroll-story` · `product-exploded` · `portal-zoom` · `gallery-horizontal` · `text-kinetic` · `minimal-fade` · `micro-playful` — each with a `sutil / media / cinemática` intensity dial.

## 📦 Shipping it

Three documented paths in the `handoff` skill: **A)** deploy `template/dist` as a static site (Vercel/Netlify/Pages) · **B)** grow the template into the product (router, forms, analytics) · **C)** transplant `src/three/` + sections + tokens into an existing React/Next app.

## 🙏 Credits & inspiration

Built on the shoulders of [three.js](https://threejs.org), [react-three-fiber / drei](https://github.com/pmndrs/react-three-fiber), [GSAP](https://gsap.com) (free for everyone since 3.13 — thanks Webflow), [Lenis](https://lenis.darkroom.engineering) and [Vite](https://vite.dev). Aesthetic north stars: the WebGL landing scene on Awwwards/Godly and the AI-assisted design workflows the community is sharing.

## 📄 License

[MIT](LICENSE) — use it, sell with it, remix it. A star ⭐ is appreciated.
