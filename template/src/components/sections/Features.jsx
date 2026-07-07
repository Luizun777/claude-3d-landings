import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../../config/site.config.js'

gsap.registerPlugin(ScrollTrigger)

export default function Features() {
  const section = useRef(null)
  const { kicker, title, items } = site.features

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
    <section ref={section} id="features" className="py-28 md:py-40" aria-label="Servicios">
      <div className="container-x">
        <p data-reveal className="kicker mb-4">{kicker}</p>
        <h2 data-reveal className="h-display mb-14" style={{ fontSize: 'clamp(2rem, 4.5vw, 4rem)' }}>
          {title}
        </h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {items.map((f, i) => (
            <article key={f.title} data-reveal className="glass p-7 flex flex-col gap-3 min-h-48">
              <span className="text-xs tabular-nums" style={{ color: 'var(--c-accent)' }}>
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="text-lg font-medium" style={{ fontFamily: 'var(--f-display)' }}>
                {f.title}
              </h3>
              <p className="text-sm leading-relaxed" style={{ color: 'var(--c-muted)' }}>
                {f.desc}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
