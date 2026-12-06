import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'motion/react'

/**
 * Вспышка-искры в точке клика. Тот же приём, что ClickSpark в reactbits,
 * но без библиотеки: 7 коротких линий, 620 мс, и DOM-узел удаляется.
 */
export function ClickSpark() {
  const hostRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (reduce) return
    const host = hostRef.current
    if (!host) return

    const onDown = (e: PointerEvent) => {
      const spark = document.createElement('span')
      spark.className = 'spark'
      spark.style.left = `${e.clientX}px`
      spark.style.top = `${e.clientY}px`

      const count = 7
      for (let i = 0; i < count; i += 1) {
        const line = document.createElement('i')
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5
        const dist = 13 + Math.random() * 12
        line.style.setProperty('--rot', `${angle}rad`)
        line.style.setProperty('--dist', `${dist}px`)
        line.style.animationDelay = `${i * 9}ms`
        spark.appendChild(line)
      }

      host.appendChild(spark)
      window.setTimeout(() => spark.remove(), 760)
    }

    window.addEventListener('pointerdown', onDown, { passive: true })
    return () => window.removeEventListener('pointerdown', onDown)
  }, [reduce])

  return <div ref={hostRef} className="spark-host" aria-hidden />
}
