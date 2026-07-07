import { useEffect, useRef } from 'react'
import { Canvas } from '@react-three/fiber'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../../config/site.config.js'
import ImagePlane from '../../three/ImagePlane.jsx'

gsap.registerPlugin(ScrollTrigger)

/**
 * Las imágenes del usuario como planos 3D con shader de hover.
 * src: null ⇒ gradiente procedural (el 3d-artist las reemplaza con
 * las de assets/input copiadas a public/images).
 */
export default function ShowcaseImages() {
  const section = useRef(null)
  const { kicker, title, images } = site.showcase
  const accent = site.theme.colors.accent
  const accent2 = site.theme.colors.accent2

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', { y: 48, opacity: 0 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 85%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, opacity: 1, stagger: 0.09, duration: 0.9, ease: 'power3.out' }),
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} id="showcase" className="py-28 md:py-40" aria-label="Trabajo">
      <div className="container-x">
        <p data-reveal className="kicker mb-4">{kicker}</p>
        <h2 data-reveal className="h-display mb-14" style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}>
          {title}
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <article key={img.title} data-reveal className="group">
              <div
                className="relative aspect-[4/3] overflow-hidden"
                style={{ borderRadius: 'var(--radius)' }}
                role="img"
                aria-label={img.alt}
              >
                <Canvas
                  dpr={[1, 1.5]}
                  camera={{ position: [0, 0, 2], fov: 45 }}
                  gl={{ antialias: false, powerPreference: 'high-performance' }}
                >
                  <ImagePlane src={img.src} colorA={accent} colorB={accent2} seed={i + 1} />
                </Canvas>
              </div>
              <div className="mt-4 flex items-baseline justify-between">
                <h3 className="font-medium" style={{ fontFamily: 'var(--f-display)' }}>{img.title}</h3>
                <span className="text-xs" style={{ color: 'var(--c-muted)' }}>{img.tag}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
