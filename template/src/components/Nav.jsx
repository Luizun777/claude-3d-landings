import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { site } from '../config/site.config.js'
import { getLenis } from '../hooks/useLenis.js'

gsap.registerPlugin(ScrollTrigger)

export default function Nav() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(ref.current, { y: -24, opacity: 0, duration: 0.9, ease: 'power3.out', delay: 0.4 })
      ScrollTrigger.create({
        start: 'top -80',
        onUpdate: (self) => ref.current?.classList.toggle('nav-solid', self.progress > 0 || self.scroll() > 80),
      })
    }, ref)
    return () => ctx.revert()
  }, [])

  const go = (e, href) => {
    if (href?.startsWith('#')) {
      e.preventDefault()
      getLenis()?.scrollTo(href, { offset: -8 })
    }
  }

  return (
    <header
      ref={ref}
      className="fixed top-0 left-0 right-0 z-50 transition-colors duration-300 [&.nav-solid]:backdrop-blur-md"
      style={{ background: 'transparent' }}
    >
      <nav className="container-x flex items-center justify-between py-5" aria-label="Principal">
        <a
          href="#top"
          onClick={(e) => go(e, '#top')}
          className="h-display text-lg tracking-tight"
          style={{ color: 'var(--c-text)' }}
        >
          {site.name}
          <span style={{ color: 'var(--c-accent)' }}>.</span>
        </a>

        <ul className="hidden md:flex items-center gap-8">
          {site.nav.links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={(e) => go(e, l.href)}
                className="text-sm transition-colors"
                style={{ color: 'var(--c-muted)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--c-text)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--c-muted)')}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={site.nav.cta.href} onClick={(e) => go(e, site.nav.cta.href)} className="btn btn-ghost !py-2.5 !px-5 text-sm">
          {site.nav.cta.label}
        </a>
      </nav>
    </header>
  )
}
