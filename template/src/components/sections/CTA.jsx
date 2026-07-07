import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../../config/site.config.js'

gsap.registerPlugin(ScrollTrigger)

/** Cierre con botón magnético (receta 7 de .claude/skills/scroll-motion). */
export default function CTA() {
  const section = useRef(null)
  const wrapRef = useRef(null)
  const btnRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set('[data-reveal]', { y: 48, opacity: 0 })
      ScrollTrigger.batch('[data-reveal]', {
        start: 'top 85%',
        once: true,
        onEnter: (els) =>
          gsap.to(els, { y: 0, opacity: 1, stagger: 0.12, duration: 1, ease: 'power3.out' }),
      })

      // botón magnético (solo dispositivos con puntero fino)
      if (window.matchMedia('(pointer: fine)').matches) {
        const wrap = wrapRef.current
        const btn = btnRef.current
        const onMove = (e) => {
          const r = wrap.getBoundingClientRect()
          const dx = e.clientX - (r.left + r.width / 2)
          const dy = e.clientY - (r.top + r.height / 2)
          gsap.to(btn, { x: dx * 0.35, y: dy * 0.35, duration: 0.4, ease: 'power3.out' })
        }
        const onLeave = () => gsap.to(btn, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' })
        wrap.addEventListener('mousemove', onMove)
        wrap.addEventListener('mouseleave', onLeave)
        return () => {
          wrap.removeEventListener('mousemove', onMove)
          wrap.removeEventListener('mouseleave', onLeave)
        }
      }
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} id="cta" className="py-32 md:py-48 relative overflow-hidden" aria-label="Contacto">
      {/* glow de fondo */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 60%, color-mix(in srgb, var(--c-accent) 14%, transparent), transparent)',
        }}
      />
      <div className="container-x relative z-10 text-center">
        <h2 data-reveal className="h-display mx-auto max-w-3xl" style={{ fontSize: 'clamp(2.4rem, 6vw, 5.5rem)' }}>
          {site.cta.title}
        </h2>
        <p data-reveal className="mt-6 text-lg" style={{ color: 'var(--c-muted)' }}>
          {site.cta.subtitle}
        </p>
        <div data-reveal ref={wrapRef} className="mt-12 inline-block p-8">
          <a ref={btnRef} href={site.cta.href} className="btn text-base !px-10 !py-4" data-analytics="footer-cta">
            {site.cta.label}
          </a>
        </div>
      </div>
    </section>
  )
}
