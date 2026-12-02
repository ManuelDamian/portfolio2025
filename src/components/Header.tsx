import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Menu, X } from 'lucide-react'
import ThemeSwitch from './ThemeSwitch'
import { animateLanguage } from '../languageSwitch'

const SECTIONS = ['projects', 'experience', 'skills', 'about', 'contact']

function Header() {
  const { t, i18n } = useTranslation()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const [scrolled, setScrolled] = useState(false)
  const list = useRef<HTMLDivElement>(null)
  const pill = useRef<HTMLSpanElement>(null)

  // Marca en el menú la sección que ocupa el centro de la pantalla
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    document.querySelectorAll('main section[id]').forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  // Desliza la píldora hasta el enlace activo, también si cambian el idioma o el ancho
  useLayoutEffect(() => {
    const place = () => {
      const link = list.current?.querySelector<HTMLElement>('[aria-current]')
      const mark = pill.current!
      mark.style.opacity = link ? '1' : '0'
      if (!link) return
      mark.style.width = `${link.offsetWidth}px`
      mark.style.transform = `translateX(${link.offsetLeft}px)`
    }
    place()
    const observer = new ResizeObserver(place)
    observer.observe(list.current!)
    return () => observer.disconnect()
  }, [active, i18n.language])

  const nextLang = i18n.language === 'es' ? 'en' : 'es'
  const current = SECTIONS.includes(active) && scrolled ? t(`nav.${active}`) : ''

  return (
    <header className="header" onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}>
      <div className={`island${scrolled ? ' scrolled' : ''}${open ? ' open' : ''}`}>
        <a className="brand" href="#top" translate="no" aria-label="Manuel Damián">
          <b aria-hidden="true">MD</b>
          <span aria-hidden="true"><span>Manuel Damián</span></span>
        </a>
        <span className="where" aria-hidden="true"><span className="swap">{current}</span></span>
        <nav id="nav" className="nav" aria-label={t('nav.label')}>
          <div className="nav-list" ref={list}>
            <span className="nav-pill" ref={pill} aria-hidden="true" />
            {SECTIONS.map((id) => (
              <a key={id} href={`#${id}`} aria-current={active === id ? 'true' : undefined} onClick={() => setOpen(false)}><span className="swap">{t(`nav.${id}`)}</span></a>
            ))}
          </div>
        </nav>
        <div className="header-actions">
          <button type="button" className="icon-btn" onClick={(e) => animateLanguage(e.currentTarget.closest('header')!, () => void i18n.changeLanguage(nextLang))} aria-label={t('nav.lang')}>
            <span className="swap">{nextLang.toUpperCase()}</span>
          </button>
          <ThemeSwitch />
          <button type="button" className="icon-btn menu-btn" onClick={() => setOpen(!open)} aria-label={t('nav.menu')} aria-expanded={open} aria-controls="nav">
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
