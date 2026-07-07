import { Suspense, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { site } from '../config/site.config.js'
import FloatingObject from './FloatingObject.jsx'
import Particles from './Particles.jsx'

/** Parallax de cámara con el mouse (lerp, sin allocations). */
function CameraRig() {
  const { camera, pointer } = useThree()
  useFrame(() => {
    camera.position.x += (pointer.x * 0.45 - camera.position.x) * 0.05
    camera.position.y += (pointer.y * 0.25 - camera.position.y) * 0.05
    camera.lookAt(0, 0, 0)
  })
  return null
}

/**
 * Escena del hero. progressRef ∈ [0,1] llega del ScrollTrigger del Hero
 * y mueve el objeto al scrollear (patrón en .claude/skills/hero-3d).
 */
export default function HeroScene({ progressRef }) {
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(max-width: 768px)').matches
  const accent = site.theme.colors.accent
  const bg = site.theme.colors.bg

  return (
    <Canvas
      dpr={isMobile ? [1, 1.5] : [1, 2]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <color attach="background" args={[bg]} />
      <fog attach="fog" args={[bg, 7, 14]} />

      <ambientLight intensity={0.25} />
      <directionalLight position={[4, 6, 5]} intensity={1.1} />
      <pointLight position={[-5, -2, 3]} intensity={14} color={accent} />

      <Suspense fallback={null}>
        <FloatingObject type={site.hero.object} accent={accent} progressRef={progressRef} />
        <Particles count={isMobile ? 300 : 900} color={accent} />
      </Suspense>

      <CameraRig />
    </Canvas>
  )
}
