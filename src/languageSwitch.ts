import { flushSync } from 'react-dom'

const SPRING = 'cubic-bezier(0.34, 1.3, 0.64, 1)'
const EASE_OUT = 'cubic-bezier(0.23, 1, 0.32, 1)'

// Cancela la animación anterior para que los clics seguidos no se acumulen
function restart(el: Element, frames: Keyframe[] | PropertyIndexedKeyframes, options: KeyframeAnimationOptions) {
  el.getAnimations().forEach((a) => a.cancel())
  el.animate(frames, options)
}

// Cambia el idioma estirando o encogiendo la isla mientras los textos nuevos suben a su lugar
export function animateLanguage(header: HTMLElement, change: () => void) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return change()

  const links = [...header.querySelectorAll<HTMLElement>('.nav-list a')]
  const pill = header.querySelector<HTMLElement>('.nav-pill')!
  // Se mide antes de cancelar: un segundo clic continúa desde el ancho actual
  const before = links.map((link) => link.offsetWidth)
  links.forEach((link) => link.getAnimations().forEach((a) => a.cancel()))

  flushSync(change)

  // En el menú móvil los enlaces van en columna y la isla no cambia de ancho
  if (getComputedStyle(links[0].parentElement!).flexDirection === 'row') {
    const after = links.map((link) => link.offsetWidth)
    pill.style.transition = 'none' // sigue a los enlaces cuadro a cuadro
    const stretch = links.map((link, i) =>
      link.animate({ width: [`${before[i]}px`, `${after[i]}px`] }, { duration: 350, easing: SPRING }),
    )
    Promise.allSettled(stretch.map((a) => a.finished)).then(() => {
      if (links.every((link) => !link.getAnimations().length)) pill.style.transition = ''
    })
  }

  // Solo opacidad y transform: el desenfoque costaba cuadros
  header.querySelectorAll<HTMLElement>('.swap').forEach((text, i) => {
    restart(text, [{ opacity: 0, transform: 'translateY(0.7em)' }, { opacity: 1, transform: 'none' }], { duration: 260, delay: i * 20, easing: EASE_OUT, fill: 'backwards' })
  })

  document.querySelectorAll('#main, .footer').forEach((el) => restart(el, { opacity: [0.5, 1] }, { duration: 250, easing: 'ease-out' }))
}
