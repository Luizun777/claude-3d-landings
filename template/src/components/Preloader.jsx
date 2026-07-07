import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { site } from '../config/site.config.js'

/** Overlay simple que revela la página al cargar. */
export default function Preloader() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const ctx = gsap.context(() => {
      const hide = () =>
        gsap.to(el, {
          yPercent: -100,
          duration: 0.9,
          ease: 'power4.inOut',
          delay: 0.25,
          onComplete: () => gsap.set(el, { display: 'none' }),
        })
      if (document.readyState === 'complete') hide()
      else window.addEventListener('load', hide, { once: true })
    }, ref)
    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="fixed inset-0 z-[100] flex items-center justify-center"
      style={{ background: 'var(--c-bg)' }}
    >
      <span className="h-display text-2xl" style={{ color: 'var(--c-accent)' }}>
        {site.name}
      </span>
    </div>
  )
}
