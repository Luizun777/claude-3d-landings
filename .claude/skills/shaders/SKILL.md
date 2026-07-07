---
name: shaders
description: Shaders GLSL listos para landings (displacement de imagen al hover, RGB shift, grain, gradiente animado de fondo). Úsala en la FASE 3 cuando toques ImagePlane o efectos de material.
---

# Shaders — recetas

El template implementa el shader principal en `template/src/three/ImagePlane.jsx`. Uniforms del patrón: `uTexture`, `uTime`, `uHover` (0→1 animado con GSAP en pointerover/out), `uVelocity` (velocidad de scroll opcional).

## 1. Displacement + RGB shift al hover (el del template)
Vertex:
```glsl
uniform float uTime; uniform float uHover;
varying vec2 vUv;
void main() {
  vUv = uv;
  vec3 pos = position;
  float wave = sin(pos.x * 3.0 + uTime * 1.4) * sin(pos.y * 2.0 + uTime) ;
  pos.z += wave * 0.12 * uHover;              // ondula solo al hover
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
```
Fragment:
```glsl
uniform sampler2D uTexture; uniform float uHover; uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 uv = vUv;
  float shift = 0.008 * uHover;
  float r = texture2D(uTexture, uv + vec2(shift, 0.0)).r;
  float g = texture2D(uTexture, uv).g;
  float b = texture2D(uTexture, uv - vec2(shift, 0.0)).b;
  gl_FragColor = vec4(r, g, b, 1.0);
}
```
JS: `gsap.to(mat.uniforms.uHover, { value: 1, duration: .6, ease: 'power2.out' })` al entrar el puntero. Plano con segmentos (`planeGeometry args={[w,h,32,32]}`) para que el vertex tenga vértices que doblar.

## 2. Skew por velocidad de scroll
Pasa `uVelocity` (desde `lenis.on('scroll', e => vel = e.velocity)` con lerp):
```glsl
pos.y += sin(uv.x * 3.1415) * uVelocity * 0.02;  // curva tipo bandera al scrollear
```

## 3. Grain / ruido de película (overlay CSS-free)
Fragment (añadir antes del gl_FragColor final de cualquier material, o plano fullscreen):
```glsl
float grain = fract(sin(dot(gl_FragCoord.xy + uTime * 60.0, vec2(12.9898,78.233))) * 43758.5453);
color.rgb += (grain - 0.5) * 0.06;
```
Alternativa barata sin WebGL: overlay `<div>` con SVG feTurbulence en CSS (`opacity .05`, `pointer-events:none`).

## 4. Gradiente animado de fondo (hero sin assets)
Plano fullscreen detrás del contenido:
```glsl
uniform vec3 uColorA; uniform vec3 uColorB; uniform float uTime;
varying vec2 vUv;
void main() {
  float n = sin(vUv.x * 3.0 + uTime * .3) * .5 + sin(vUv.y * 2.0 - uTime * .2) * .5;
  vec3 col = mix(uColorA, uColorB, smoothstep(-1.0, 1.0, n));
  gl_FragColor = vec4(col, 1.0);
}
```
Colores desde el theme: `new THREE.Color(theme.colors.bg)` y `accent` al 30% (`.lerp`).

## Cómo declararlos en R3F (patrón del template)
```jsx
const uniforms = useMemo(() => ({ uTexture: { value: tex }, uTime: { value: 0 }, uHover: { value: 0 } }), [tex])
useFrame((_, dt) => { uniforms.uTime.value += dt })
<shaderMaterial uniforms={uniforms} vertexShader={vert} fragmentShader={frag} />
```
GLSL como template strings en el mismo archivo (sin loaders extra).

## Reglas
- `uHover`/`uVelocity` SIEMPRE animados con lerp o GSAP — nunca saltos.
- Mobile: desactiva displacement (deja `uHover` en 0) — ver `performance-3d`.
- Nada de `texture2D` dentro de loops; máximo 3 lecturas de textura por fragment.
- Si el efecto necesita ruido de calidad, usa simplex 2D pegado como función GLSL (webgl-noise, licencia MIT) en vez de `fract(sin(...))`.
