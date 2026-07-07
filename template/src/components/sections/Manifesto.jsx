import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { site } from '../../config/site.config.js'

gsap.registerPlugin(ScrollTrigger, SplitText)

/** Texto manifiesto que se ilumina palabra a palabra con el scroll. */
export default function Manifesto() {
  const section = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      document.fonts.ready.then(() => {
        // guard: evita doble split en StrictMode/HMR
        if (!textRef.current || textRef.current.dataset.split) return
        textRef.current.dataset.split = '1'
        ctx.add(() => {
          const split = SplitText.create(textRef.current, { type: 'words' })
          gsap.fromTo(
            split.words,
            { opacity: 0.12 },
            {
              opacity: 1,
              stagger: 0.06,
              ease: 'none',
              scrollTrigger: {
                trigger: textRef.current,
                start: 'top 75%',
                end: 'bottom 45%',
                scrub: true,
              },
            },
          )
        })
      })
    }, section)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={section} id="manifesto" className="py-32 md:py-48" aria-label="Manifiesto">
      <div className="container-x">
        <p
          ref={textRef}
          className="h-display max-w-5xl"
          style={{ fontSize: 'clamp(1.6rem, 3.4vw, 3.2rem)', lineHeight: 1.25 }}
        >
          {site.manifesto.text}
        </p>
      </div>
    </section>
  )
}
