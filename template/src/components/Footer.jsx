import { site } from '../config/site.config.js'

export default function Footer() {
  return (
    <footer
      className="border-t"
      style={{ borderColor: 'color-mix(in srgb, var(--c-text) 8%, transparent)' }}
    >
      <div className="container-x flex flex-col md:flex-row items-center justify-between gap-4 py-8">
        <p className="text-sm" style={{ color: 'var(--c-muted)' }}>
          {site.footer.note}
        </p>
        <ul className="flex items-center gap-6">
          {site.footer.links.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                className="text-sm transition-colors"
                style={{ color: 'var(--c-muted)' }}
                onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--c-accent)')}
                onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--c-muted)')}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
