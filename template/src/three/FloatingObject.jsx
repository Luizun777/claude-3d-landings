import { useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, MeshDistortMaterial } from '@react-three/drei'

/**
 * Objeto paramétrico del hero. Cambia por site.config.js → hero.object:
 * 'icosahedron' | 'torusKnot' | 'sphereDistort'
 * (recetas en .claude/skills/hero-3d)
 */
export default function FloatingObject({ type = 'icosahedron', accent = '#c8a24a', progressRef }) {
  const group = useRef()

  useFrame((state, dt) => {
    const g = group.current
    if (!g) return
    const p = progressRef?.current ?? 0
    // rotación idle + empuje por scroll (sin allocations)
    g.rotation.y += dt * 0.15
    g.rotation.x = p * 0.9
    g.position.y = -p * 1.4
    g.scale.setScalar(1 - p * 0.25)
  })

  return (
    <Float speed={1.4} rotationIntensity={0.5} floatIntensity={0.9}>
      <group ref={group}>
        {type === 'torusKnot' && (
          <mesh>
            <torusKnotGeometry args={[1, 0.32, 220, 36]} />
            <meshStandardMaterial color="#1b1b1f" metalness={0.9} roughness={0.25} />
          </mesh>
        )}

        {type === 'sphereDistort' && (
          <mesh>
            <sphereGeometry args={[1.5, 64, 64]} />
            <MeshDistortMaterial color={accent} distort={0.35} speed={1.5} roughness={0.2} metalness={0.4} />
          </mesh>
        )}

        {type === 'icosahedron' && (
          <>
            <mesh>
              <icosahedronGeometry args={[1.4, 0]} />
              <meshStandardMaterial color="#131316" flatShading metalness={0.75} roughness={0.3} />
            </mesh>
            {/* arista luminosa */}
            <mesh scale={1.003}>
              <icosahedronGeometry args={[1.4, 0]} />
              <meshBasicMaterial color={accent} wireframe transparent opacity={0.35} />
            </mesh>
          </>
        )}
      </group>
    </Float>
  )
}
