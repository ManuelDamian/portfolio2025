import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Moon, Sun, Sunrise } from 'lucide-react'
import { THEME_BG, type Theme } from '../themes'
import { FLIGHT, HIT, fly, impact } from '../themeHit'
import { fadeTheme } from '../themeFade'

const OPTIONS = [['sun', Sunrise], ['light', Sun], ['dark', Moon]] as const

function paint(theme: Theme) {
  document.documentElement.dataset.theme = theme
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_BG[theme])
}

function ThemeSwitch() {
  const { t } = useTranslation()
  // El valor inicial lo fija el script de index.html antes del primer pintado
  const initial = (document.documentElement.dataset.theme ?? 'dark') as Theme
  const [theme, setTheme] = useState(initial) // opción elegida
  const [landed, setLanded] = useState<Theme | null>(initial) // dónde está ya el círculo
  const thumb = useRef<HTMLSpanElement>(null)
  const timer = useRef(0)

  useEffect(() => {
    paint((document.documentElement.dataset.theme ?? 'dark') as Theme)
    return () => clearTimeout(timer.current)
  }, [])

  const choose = (next: Theme, event: MouseEvent<HTMLInputElement>) => {
    if (next === theme) return
    localStorage.setItem('theme', next)
    const label = event.currentTarget.parentElement!
    const box = label.parentElement!
    const dot = label.offsetWidth
    const to = OPTIONS.findIndex(([id]) => id === next) * dot
    // Si venía volando, el nuevo viaje parte de donde esté
    const now = thumb.current!.getBoundingClientRect()
    const from = { left: now.left - box.getBoundingClientRect().left, width: now.width }
    clearTimeout(timer.current)
    thumb.current!.getAnimations().forEach((a) => a.cancel())
    setTheme(next)

    const arrive = () => {
      paint(next)
      setLanded(next)
    }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return arrive()

    setLanded(null)
    fly(thumb.current!, from, to, dot)
    timer.current = window.setTimeout(() => {
      // Los colores cambian justo con el golpe
      fadeTheme(() => {
        arrive()
        impact(box, label, next, Math.sign(to - from.left) || 1)
      })
    }, FLIGHT * HIT)
  }

  return (
    <fieldset className="themes" style={{ '--pos': OPTIONS.findIndex(([id]) => id === theme) } as React.CSSProperties}>
      <legend className="sr-only">{t('themes.theme')}</legend>
      <span className="theme-thumb" ref={thumb} aria-hidden="true" />
      {OPTIONS.map(([id, Icon]) => (
        <label key={id} className={landed === id ? 'on' : undefined} title={t(`themes.${id}`)}>
          <input className="sr-only" type="radio" name="theme" value={id} checked={theme === id} onChange={() => {}} onClick={(e) => choose(id, e)} />
          <Icon aria-hidden="true" />
          <span className="sr-only">{t(`themes.${id}`)}</span>
        </label>
      ))}
    </fieldset>
  )
}

export default ThemeSwitch
