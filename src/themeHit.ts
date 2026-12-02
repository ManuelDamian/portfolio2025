// Coreografía del selector de tema. Todo se anima con transform y opacity, que el
// navegador mueve fuera del hilo principal: así el círculo no se traba mientras
// la página entera se repinta con el tema nuevo.
export const FLIGHT = 560
export const HIT = 0.5 // fracción del vuelo en la que el círculo golpea su destino

const STEPS = 40
const EASE = 'cubic-bezier(0.23, 1, 0.32, 1)'

export function fly(thumb: HTMLElement, from: { left: number; width: number }, to: number, dot: number) {
  const start = from.left + from.width / 2
  const end = to + dot / 2
  const dir = Math.sign(end - start) || 1
  // Una sola curva continua muestreada: sin paradas entre fases
  const frames = Array.from({ length: STEPS + 1 }, (_, i) => {
    const t = i / STEPS
    let center: number, sx: number, sy: number
    if (t < HIT) {
      const u = t / HIT
      const stretch = Math.sin(Math.PI * u)
      center = start + (end - start) * u ** 1.7 // acelera hasta el golpe
      sx = 1 + (from.width / dot - 1) * (1 - u) + (Math.abs(end - start) / dot) * 0.55 * stretch
      sy = 1 - 0.3 * stretch
    } else {
      const v = (t - HIT) / (1 - HIT)
      const wobble = i === STEPS ? 0 : Math.exp(-3.5 * v) * Math.sin(v * Math.PI * 3)
      sx = 1 - 0.5 * wobble
      sy = 1 + 0.3 * wobble
      center = end + dir * ((dot * (1 - sx)) / 2) // el borde que golpeó no se despega
    }
    return { transform: `translateX(${center - end}px) scale(${sx}, ${sy})` }
  })
  thumb.animate(frames, { duration: FLIGHT, easing: 'linear' })
}

// El instante del choque: anillo, chispas, sacudida e icono
export function impact(box: HTMLElement, label: HTMLElement, id: string, dir: number) {
  box.querySelectorAll('.theme-fx').forEach((fx) => fx.remove())
  const spawn = (kind: string, frames: PropertyIndexedKeyframes) => {
    const fx = box.appendChild(document.createElement('span'))
    fx.className = `theme-fx ${kind}`
    fx.style.left = `${label.offsetLeft + label.offsetWidth / 2}px`
    fx.ariaHidden = 'true'
    fx.animate(frames, { duration: 420, easing: EASE, fill: 'forwards' }).onfinish = () => fx.remove()
  }
  spawn('theme-ring', { transform: ['scale(0.8)', 'scale(2.1)'], opacity: [0.9, 0] })
  for (let i = 0; i < 6; i++) {
    const turn = `rotate(${i * 60 + 30}deg)`
    spawn('theme-spark', { transform: [`${turn} translateX(1rem) scaleX(1)`, `${turn} translateX(2.3rem) scaleX(0.2)`], opacity: [1, 0] })
  }

  box.animate({ transform: ['none', `translateX(${dir * 4}px)`, `translateX(${dir * -1.5}px)`, 'none'] }, { duration: 280, easing: 'ease-out' })

  const enter: Record<string, string[]> = {
    sun: ['translateY(0.6rem) scale(0.7)', 'translateY(-0.15rem) scale(1.12)', 'none'],
    light: ['rotate(-150deg) scale(0.6)', 'rotate(14deg) scale(1.14)', 'none'],
    dark: ['rotate(-60deg) scale(0.7)', 'rotate(18deg) scale(1.12)', 'none'],
  }
  label.querySelector('svg')!.animate({ transform: enter[id] }, { duration: 420, easing: EASE })
}
