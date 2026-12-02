import { flushSync } from 'react-dom'

// Funde el tema anterior con el nuevo. Mientras dura (320 ms) los clics caen en
// <html>, así que se guardan y se entregan al terminar para que no se pierdan.
export function fadeTheme(apply: () => void) {
  if (!document.startViewTransition) return apply()
  const transition = document.startViewTransition(() => flushSync(apply))
  const hold = (e: MouseEvent) => {
    if (e.target !== document.documentElement) return
    const { clientX, clientY } = e
    transition.finished.then(() => document.elementFromPoint(clientX, clientY)?.closest<HTMLElement>('a, button, label')?.click())
  }
  addEventListener('click', hold, true)
  transition.finished.finally(() => removeEventListener('click', hold, true))
}
