import { useEffect } from 'react'
import { site } from './config/site.config.js'
import { useLenis } from './hooks/useLenis.js'
import Preloader from './components/Preloader.jsx'
import Nav from './components/Nav.jsx'
import Hero from './components/sections/Hero.jsx'
import ShowcaseImages from './components/sections/ShowcaseImages.jsx'
import Features from './components/sections/Features.jsx'
import Manifesto from './components/sections/Manifesto.jsx'
import CTA from './components/sections/CTA.jsx'
import Footer from './components/Footer.jsx'

/** Aplica el theme del config como CSS variables globales. */
function useTheme() {
  useEffect(() => {
    const r = document.documentElement.style
    const { colors, fonts, radius } = site.theme
    r.setProperty('--c-bg', colors.bg)
    r.setProperty('--c-surface', colors.surface)
    r.setProperty('--c-text', colors.text)
    r.setProperty('--c-muted', colors.muted)
    r.setProperty('--c-accent', colors.accent)
    r.setProperty('--c-accent2', colors.accent2)
    r.setProperty('--f-display', fonts.display)
    r.setProperty('--f-body', fonts.body)
    r.setProperty('--radius', radius)
    document.title = site.seo.title
  }, [])
}

export default function App() {
  useTheme()
  useLenis()

  return (
    <div className="grain">
      <Preloader />
      <Nav />
      <main>
        {/* El frontend-dev reordena/añade secciones aquí según el brief */}
        <Hero />
        <ShowcaseImages />
        <Features />
        <Manifesto />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}
