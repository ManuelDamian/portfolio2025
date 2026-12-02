import { useMemo } from 'react'
import { useTranslation } from 'react-i18next'
import { Terminal, type TerminalLine } from 'react-minimal-terminal'

function Hero() {
  const { t, i18n } = useTranslation()
  const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  const lines = useMemo<TerminalLine[]>(() => [
    { type: 'input', value: 'whoami' },
    { type: 'text', value: t('hero.whoami') },
    { type: 'input', value: 'cat stack.txt' },
    { type: 'text', value: 'React · TypeScript · JavaScript · Node.js' },
    { type: 'input', value: 'pnpm add react-minimal-terminal' },
    { type: 'progress', value: '', progressLength: 20 },
    { type: 'text', value: t('hero.installed') },
  ], [t])

  return (
    <section id="top" className="hero">
      <div className="wrap hero-copy">
        <h1 translate="no">Manuel <br />Damián</h1>
        <p className="role">{t('hero.role')}</p>
        <p className="lead">{t('hero.intro')}</p>
        <div className="actions">
          <a className="btn" href="#contact">{t('hero.contact')}</a>
          <a className="btn btn-ghost" href="/CV2026MD.pdf" download>{t('hero.cv')}</a>
        </div>
      </div>
      {/* Decorativa: todo su contenido ya está como texto en la página */}
      <div className="wrap hero-terminal" aria-hidden="true" translate="no">
        <Terminal
          key={i18n.language}
          lines={lines}
          title="manuel — zsh"
          size="S"
          theme={{ bg: 'var(--term)', text: 'var(--text)' }}
          // La librería usa `||`, así que 0 se respeta solo como opción global
          options={{
            promptColor: 'var(--accent)',
            ...(still ? { startDelay: 0, typeDelay: 0, lineDelay: 0 } : { startDelay: 400, typeDelay: 45, lineDelay: 500 }),
          }}
        />
      </div>
    </section>
  )
}

export default Hero
