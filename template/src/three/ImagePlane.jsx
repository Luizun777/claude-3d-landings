import { useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import gsap from 'gsap'

/* Shader: displacement al hover + RGB shift (receta en .claude/skills/shaders) */
const vertex = /* glsl */ `
  uniform float uTime;
  uniform float uHover;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec3 pos = position;
    float wave = sin(pos.x * 3.0 + uTime * 1.4) * sin(pos.y * 2.0 + uTime);
    pos.z += wave * 0.12 * uHover;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`

const fragment = /* glsl */ `
  uniform sampler2D uTexture;
  uniform float uHover;
  varying vec2 vUv;
  void main() {
    vec2 uv = vUv;
    float shift = 0.008 * uHover;
    float r = texture2D(uTexture, uv + vec2(shift, 0.0)).r;
    float g = texture2D(uTexture, uv).g;
    float b = texture2D(uTexture, uv - vec2(shift, 0.0)).b;
    gl_FragColor = vec4(r, g, b, 1.0);
  }
`

/** Gradiente procedural para cuando no hay imagen (nunca falla). */
function makeGradientTexture(colorA, colorB, seed = 0) {
  const size = 512
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const c = canvas.getContext('2d')

  const ang = (seed * 137.5 * Math.PI) / 180
  const g = c.createLinearGradient(
    size / 2 - Math.cos(ang) * size,
    size / 2 - Math.sin(ang) * size,
    size / 2 + Math.cos(ang) * size,
    size / 2 + Math.sin(ang) * size,
  )
  g.addColorStop(0, colorA)
  g.addColorStop(1, colorB)
  c.fillStyle = g
  c.fillRect(0, 0, size, size)

  // halo suave para dar volumen
  const r = c.createRadialGradient(size * 0.35, size * 0.3, 40, size * 0.35, size * 0.3, size * 0.8)
  r.addColorStop(0, 'rgba(255,255,255,0.22)')
  r.addColorStop(1, 'rgba(255,255,255,0)')
  c.fillStyle = r
  c.fillRect(0, 0, size, size)

  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  return tex
}

/**
 * Imagen → plano 3D con shader de displacement al hover.
 * - src: ruta en /public (o null ⇒ gradiente procedural con colorA/colorB)
 * - fit: llena el viewport del canvas (para cards del showcase)
 */
export default function ImagePlane({ src = null, colorA = '#c8a24a', colorB = '#1a1a2e', seed = 0, fit = true, interactive = true }) {
  const mesh = useRef()
  const { viewport } = useThree()

  const texture = useMemo(() => {
    if (src) {
      const tex = new THREE.TextureLoader().load(src)
      tex.colorSpace = THREE.SRGBColorSpace
      return tex
    }
    return makeGradientTexture(colorA, colorB, seed)
  }, [src, colorA, colorB, seed])

  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uTime: { value: 0 },
      uHover: { value: 0 },
    }),
    [texture],
  )

  useFrame((_, dt) => {
    uniforms.uTime.value += dt
  })

  const over = () => interactive && gsap.to(uniforms.uHover, { value: 1, duration: 0.6, ease: 'power2.out' })
  const out = () => interactive && gsap.to(uniforms.uHover, { value: 0, duration: 0.8, ease: 'power2.out' })

  const scale = fit ? [viewport.width * 1.02, viewport.height * 1.02, 1] : [1, 1, 1]

  return (
    <mesh ref={mesh} scale={scale} onPointerOver={over} onPointerOut={out}>
      <planeGeometry args={[1, 1, 32, 32]} />
      <shaderMaterial uniforms={uniforms} vertexShader={vertex} fragmentShader={fragment} />
    </mesh>
  )
}
