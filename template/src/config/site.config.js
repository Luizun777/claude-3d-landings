/**
 * ══════════════════════════════════════════════════════════════
 *  site.config.js — ÚNICA fuente de verdad de contenido y tema.
 *  Los agentes (art-director / frontend-dev) editan ESTE archivo.
 *  Los componentes solo leen de aquí. No hardcodear copy en JSX.
 * ══════════════════════════════════════════════════════════════
 */

export const site = {
  name: 'NOVA',

  seo: {
    title: 'NOVA — Estudio digital',
    description: 'Landings 3D inmersivas que convierten visitantes en clientes.',
  },

  /* ── Tema (receta: dark-lux · ver .claude/skills/art-direction) ── */
  theme: {
    colors: {
      bg: '#0a0a0b',
      surface: '#141416',
      text: '#f2f0ec',
      muted: '#8a8781',
      accent: '#c8a24a',
      accent2: '#2a2a2e',
    },
    fonts: {
      display: "'Space Grotesk', sans-serif",
      body: "'Inter', sans-serif",
    },
    radius: '1rem',
    motion: { dur: 1.1, ease: 'power3.out' },
  },

  nav: {
    links: [
      { label: 'Trabajo', href: '#showcase' },
      { label: 'Servicios', href: '#features' },
      { label: 'Estudio', href: '#manifesto' },
    ],
    cta: { label: 'Hablemos', href: '#cta' },
  },

  hero: {
    kicker: 'Estudio digital — MMXXVI',
    title: 'Diseño que se siente vivo',
    subtitle: 'Construimos landings 3D inmersivas que convierten visitantes en clientes.',
    cta: { label: 'Ver el trabajo', href: '#showcase' },
    /** Objeto de la escena: 'icosahedron' | 'torusKnot' | 'sphereDistort' */
    object: 'icosahedron',
  },

  /* Imágenes del usuario (assets/input → public/images).
     src: null ⇒ ImagePlane genera un gradiente procedural (nunca falla). */
  showcase: {
    kicker: 'Trabajo seleccionado',
    title: 'Proyectos que respiran',
    images: [
      { src: null, title: 'Aurora', tag: 'Branding · 3D', alt: 'Proyecto Aurora' },
      { src: null, title: 'Umbra', tag: 'Web · WebGL', alt: 'Proyecto Umbra' },
      { src: null, title: 'Kinetic', tag: 'Producto · Motion', alt: 'Proyecto Kinetic' },
    ],
  },

  features: {
    kicker: 'Lo que hacemos',
    title: 'Capacidades',
    items: [
      { title: 'Dirección de arte', desc: 'Concepto, paleta y tipografía con intención. Nada genérico.' },
      { title: 'Experiencias 3D', desc: 'WebGL que corre a 60fps en un portátil promedio, no solo en la demo.' },
      { title: 'Motion design', desc: 'Scroll narrativo, reveals y micro-interacciones con un solo lenguaje.' },
      { title: 'Conversión', desc: 'Cada sección existe para empujar al CTA. Lo bello también vende.' },
    ],
  },

  manifesto: {
    text:
      'Creemos que una página no se lee: se recorre. Cada scroll es una escena, cada hover una respuesta, cada pixel una decisión. Hacemos webs que la gente recuerda haber sentido.',
  },

  cta: {
    title: '¿Construimos algo memorable?',
    subtitle: 'Cuéntanos tu proyecto y te respondemos en 24h.',
    label: 'Agendar llamada',
    href: 'mailto:hola@example.com',
  },

  footer: {
    note: '© 2026 NOVA Studio — Hecho con claude-3d-landings',
    links: [
      { label: 'Instagram', href: '#' },
      { label: 'LinkedIn', href: '#' },
      { label: 'GitHub', href: '#' },
    ],
  },
}
