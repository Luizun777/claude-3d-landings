---
name: scroll-motion
description: Recetas GSAP + ScrollTrigger + SplitText + Lenis para animaciones de scroll, reveals y micro-interacciones. Úsala en la FASE 3 al implementar animaciones.
---

# Scroll & motion — recetas

Lenis ya está integrado (`src/hooks/useLenis.js`: `lenis.on('scroll', ScrollTrigger.update)` + `gsap.ticker`). GSAP 3.13+ = ScrollTrigger y SplitText **gratis**. Patrón obligatorio en cada sección:

```jsx
useEffect(() => {
  const ctx = gsap.context(() => { /* animaciones */ }, sectionRef)
  return () => ctx.revert()
}, [])
```

## 1. Headline con SplitText (hero, ya implementado en Hero.jsx)
```js
const split = SplitText.create(titleEl, { type: 'chars,words', mask: 'chars' })
gsap.from(split.chars, { yPercent: 110, stagger: 0.025, duration: 1.1, ease: 'power4.out', delay: 0.2 })
```
`mask` crea el efecto "sale de una línea invisible". Para serif editorial usa `type:'lines'` + `yPercent:100`.

## 2. Reveal de secciones en batch (Features.jsx)
```js
ScrollTrigger.batch('[data-reveal]', {
  start: 'top 85%', once: true,
  onEnter: els => gsap.fromTo(els, { y: 48, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.09, duration: 0.9, ease: 'power3.out' })
})
gsap.set('[data-reveal]', { opacity: 0 })  // estado inicial fuera del batch
```
Marca cualquier elemento con `data-reveal` y entra solo.

## 3. Manifiesto palabra a palabra con scrub (Manifesto.jsx)
```js
const split = SplitText.create(el, { type: 'words' })
gsap.fromTo(split.words, { opacity: 0.12 }, {
  opacity: 1, stagger: 0.06, ease: 'none',
  scrollTrigger: { trigger: el, start: 'top 75%', end: 'bottom 45%', scrub: true }
})
```

## 4. Hero pinned con fade/scale al scrollear (Hero.jsx)
```js
gsap.to(contentEl, { opacity: 0, y: -60, ease: 'none',
  scrollTrigger: { trigger: section, start: 'top top', end: '85% top', scrub: true } })
```
Y el mismo trigger alimenta el 3D: `onUpdate: self => { progressRef.current = self.progress }`.

## 5. Parallax de imágenes
```js
gsap.to(imgEl, { yPercent: -12, ease: 'none',
  scrollTrigger: { trigger: wrapper, start: 'top bottom', end: 'bottom top', scrub: true } })
```
La imagen dentro de un wrapper `overflow:hidden` y un 15-20% más alta.

## 6. Scroll horizontal (sección showcase alternativa)
```js
const track = trackRef.current
gsap.to(track, { x: () => -(track.scrollWidth - innerWidth), ease: 'none',
  scrollTrigger: { trigger: section, pin: true, scrub: 1, end: () => '+=' + (track.scrollWidth - innerWidth) } })
```

## 7. Botón magnético (CTA.jsx, ya implementado)
mousemove sobre el wrapper → `gsap.to(btn, { x: dx*0.35, y: dy*0.35, duration: 0.4, ease:'power3.out' })`; mouseleave → `x:0,y:0` con `elastic.out(1, 0.4)`.

## 8. Marquee infinito
Dos copias del contenido en un track flex; `gsap.to(track, { xPercent: -50, repeat: -1, duration: 18, ease: 'none' })`. Pausa con `prefers-reduced-motion`.

## 9. Contador de métricas
```js
gsap.from(counterObj, { value: 0, duration: 1.6, ease: 'power1.out', snap: { value: 1 },
  onUpdate: () => el.textContent = fmt(counterObj.value),
  scrollTrigger: { trigger: el, start: 'top 85%', once: true } })
```

## Accesibilidad y disciplina
- Usa `gsap.matchMedia()`: en `(prefers-reduced-motion: reduce)` reemplaza reveals por `gsap.set(..., {opacity:1, y:0})`.
- Anima solo `transform` + `opacity`. `will-change` únicamente durante la animación.
- Duraciones/easings: los de `docs/ART-DIRECTION.md`. Consistencia > variedad.
- `once: true` por defecto en reveals; scrub para narrativa; nunca ambos a la vez sobre el mismo elemento.

## Flujos nombrados (composiciones completas)

El brief entrega un flujo con nombre; se implementa combinando las recetas de arriba:

| Flujo | Composición | Recetas |
|---|---|---|
| `scroll-story` | Hero pinned (`pin: true`, `end: '+=200%'`) + progressRef mueve cámara/objeto por "capítulos" + contenido que entra/sale por capítulo | 4 + 1 + skill `hero-3d` |
| `product-exploded` | Producto (GLB o ImagePlane) con timeline scrub: rota → se acerca → revela detalle; los textos laterales cambian por tramo | 4 + skill `hero-3d` receta C |
| `portal-zoom` | Escala de la escena/imagen crece con scrub (zoom hacia dentro) + fade cruzado a la siguiente sección; gradiente animado de fondo | 4 + 5 + skill `shaders` receta 4 |
| `gallery-horizontal` | Sección pinned con track horizontal + contador 01/0N + parallax interno en cada card | 6 + 5 + 9 |
| `text-kinetic` | SplitText en todos los headings + manifiesto scrub + marquee + números que cuentan | 1 + 3 + 8 + 9 |
| `minimal-fade` | Solo batch reveals suaves (y ≤ 16px) + parallax mínimo en imágenes; sin pin, sin marquee | 2 + 5 |
| `micro-playful` | Reveals con `back.out` + botones magnéticos + hover squash en cards + cursor que reacciona | 2 + 7 |

Intensidad (del brief): `sutil` = duraciones -30%, sin pin, menos stagger · `media` = valores de las recetas · `cinemática` = pin permitido, partículas al máximo del presupuesto, duraciones +20%. La intensidad NUNCA rompe el presupuesto de `performance-3d`.
