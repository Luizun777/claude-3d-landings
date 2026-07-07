---
name: hero-3d
description: Recetas de heroes 3D con react-three-fiber (objeto flotante, imagen como plano con shader, partículas, modelo GLB, texto 3D). Úsala en la FASE 3 al implementar o modificar la escena del hero.
---

# Heroes 3D — recetas

El template ya trae la infraestructura en `template/src/three/`. Estas recetas explican qué hay, cómo variarlo y cómo añadir tipos nuevos.

## Base (ya implementada)
`HeroScene.jsx` monta: `<Canvas dpr={[1,2]} camera={{position:[0,0,6], fov:40}}>` + luces (ambient tenue + point light color accent + directional) + fog del color bg + `FloatingObject` (con `Float` de drei) + `Particles` + parallax de cámara con el mouse (lerp en `useFrame`, sin allocations).

## Receta A — Objeto paramétrico (default, cero assets)
`FloatingObject.jsx` cambia por `site.config.js → hero.object`:
- `icosahedron` → `<icosahedronGeometry args={[1.4, 0]}>` + `meshStandardMaterial flatShading` + hijo wireframe levemente escalado. Vibe: dark-lux, tech.
- `torusKnot` → `<torusKnotGeometry args={[1, .32, 220, 36]}>` metálico. Vibe: brutalist, statement.
- `sphereDistort` → `MeshDistortMaterial` (drei) `distort .35 speed 1.5`. Vibe: glass-tech, organic.
Variaciones rápidas: `roughness/metalness`, color emissive = accent al 20%, velocidad de `Float`.

## Receta B — Imagen del usuario como plano 3D (la del brief)
`ImagePlane.jsx`: plano con `ShaderMaterial` (displacement + RGB shift al hover; ver skill `shaders`). Si `src` es null genera gradiente procedural con `CanvasTexture` — no falla nunca.
Para usarla en el hero: móntala en `HeroScene` en vez de `FloatingObject`, tamaño ~`[4.5, 3]`, con `Float floatIntensity={0.4}`. Las imágenes van en `template/public/images/` y se declaran en `site.config.js`.

## Receta C — Modelo GLB del usuario
```jsx
import { useGLTF } from '@react-three/drei'
function Model({ url, ...props }) {
  const { scene } = useGLTF(url)
  return <primitive object={scene} {...props} />
}
useGLTF.preload('/models/product.glb')
```
- GLB en `template/public/models/`. Comprime: `npx gltf-transform optimize in.glb out.glb --compress draco --texture-compress webp`.
- Envuélvelo en `<Float>` y `<Suspense fallback={null}>`. Centra/escala con `useEffect` midiendo `Box3`.
- Presupuesto: ≤ 2 MB comprimido, ≤ 150k tris (skill `performance-3d`).

## Receta D — Campo de partículas protagonista
`Particles.jsx` ya existe (Points + PointsMaterial additive, drift en useFrame). Para hero de partículas puras: sube `count` a ~2500 en desktop (800 mobile), tamaño 0.02–0.04, color accent, y anima `rotation.y` con el scroll.

## Scroll + mouse (patrón del template)
El hero recibe `progressRef` (0→1 del ScrollTrigger de la sección). En `useFrame`:
```js
group.rotation.y = base + progressRef.current * Math.PI * 0.6
group.position.y = -progressRef.current * 1.2
camera.position.x += (pointer.x * 0.4 - camera.position.x) * 0.05  // lerp, sin new
```

## Reglas
- Un solo `<Canvas>` en el hero. Los showcase cards tienen los suyos chicos (dpr [1,1.5], antialias false).
- Nada de `Environment` con presets remotos (descargan HDRI de CDN): luces manuales.
- Mobile (`matchMedia('(max-width: 768px)')`): partículas /3, sin displacement de shader, `dpr [1,1.5]`.
- Colores SIEMPRE desde el theme (props desde el componente que lee el config).
- `frameloop="always"` solo en el hero visible; considera pausar con `IntersectionObserver` si añades más canvases.
