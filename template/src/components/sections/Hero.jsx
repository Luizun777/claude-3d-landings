import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { site } from '../../config/site.config.js'
import { getLenis } from '../../hooks/useLenis.js'
import HeroScene from '../../three/HeroScene.jsx'

gsap.registerPlugin(ScrollTrigger, SplitText)

export default function Hero() {
  const section = useRef(null)
  const content = useRef(null)
  const title = useRef(null)
  const progressRef = useRef(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Headline con SplitText (espera a que carguen las fuentes)
      document.fonts.ready.then(() => {
        // guard: evita doble split en StrictMode/HMR
        if (!title.current || title.current.dataset.split) return
        title.current.dataset.split = '1'
        ctx.add(() => {
          const split = SplitText.create(title.current, { type: 'chars,words', mask: 'chars' })
          gsap.from(split.chars, {
            yPercent: 110,
            stagger: 0.025,
            duration: 1.1,
            ease: 'power4.out',
            delay: 0.9,
          })
        })
      })

      gsap.from('[data-hero-fade]', {
        y: 24,
        opacity: 0,
        stagger: 0.12,
        duration: 1,
        ease: 'power3.out',
        delay: 1.5,
      })

      // Scroll: desvanece el contenido y alimenta la escena 3D
      ScrollTrigger.create({
        trigger: section.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          progressRef.current = self.progress
        },
      })
      gsap.to(content.current, {
        opacity: 0,
        y: -60,
        ease: 'none',
        scrollTrigger: { trigger: section.current, start: 'top top', end: '85% top', scrub: true },
      })
    }, section)
    return () => ctx.revert()
  }, [])

  const go = (e, href) => {
    if (href?.startsWith('#')) {
      e.preventDefault()
      getLenis()?.scrollTo(href)
    }
  }

  return (
    <section ref={section} id="top" className="relative h-svh min-h-[640px] overflow-hidden" aria-label="Hero">
      <HeroScene progressRef={progressRef} />

      {/* velo para legibilidad del texto sobre el 3D */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, transparent 40%, var(--c-bg) 100%)' }}
      />

      <div ref={content} className="relative z-10 h-full flex items-center">
        <div className="container-x">
          <p data-hero-fade className="kicker mb-6">{site.hero.kicker}</p>
          <h1
            ref={title}
            className="h-display max-w-4xl"
            style={{ fontSize: 'clamp(3rem, 8vw, 7.5rem)' }}
          >
            {site.hero.title}
          </h1>
          <p data-hero-fade className="mt-6 max-w-md text-lg" style={{ color: 'var(--c-muted)' }}>
            {site.hero.subtitle}
          </p>
          <div data-hero-fade className="mt-10 flex items-center gap-4">
            <a href={site.hero.cta.href} onClick={(e) => go(e, site.hero.cta.href)} className="btn" data-analytics="hero-cta">
              {site.hero.cta.label}
            </a>
          </div>
        </div>
      </div>

      <div
        data-hero-fade
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 text-xs tracking-[0.3em] uppercase"
        style={{ color: 'var(--c-muted)' }}
      >
        Scroll
      </div>
    </section>
  )
}
