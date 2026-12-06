import { useEffect } from 'react'
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react'

/**
 * Живой фон: небо, белые облака и мягкий розовый свет.
 * Реагирует на курсор (параллакс слоёв) и на скролл (медленный подъём).
 */
export function Sky() {
  const reduce = useReducedMotion()

  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 36, damping: 18, mass: 0.9 })
  const sy = useSpring(my, { stiffness: 36, damping: 18, mass: 0.9 })

  const { scrollYProgress } = useScroll()
  const farScroll = useTransform(scrollYProgress, [0, 1], [0, -220])
  const nearScroll = useTransform(scrollYProgress, [0, 1], [0, 300])

  const farX = useTransform(sx, (v) => v * -52)
  const farY = useTransform(sy, (v) => v * -34)
  const nearX = useTransform(sx, (v) => v * 74)
  const nearY = useTransform(sy, (v) => v * 48)

  useEffect(() => {
    if (reduce) return
    const onMove = (e: PointerEvent) => {
      mx.set(e.clientX / window.innerWidth - 0.5)
      my.set(e.clientY / window.innerHeight - 0.5)
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [mx, my, reduce])

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="sky-base absolute inset-0" />

      <motion.div style={{ y: farScroll }} className="absolute inset-0">
        <motion.div
          style={{ x: farX, y: farY }}
          className="absolute -top-[16%] -left-[12%] h-[54vmax] w-[54vmax]"
        >
          <div className="sky-cloud cloud-a h-full w-full" />
        </motion.div>

        <motion.div
          style={{ x: nearX, y: nearY }}
          className="absolute top-[0%] -right-[14%] h-[46vmax] w-[46vmax]"
        >
          <div className="sky-cloud cloud-b h-full w-full" />
        </motion.div>
      </motion.div>

      <motion.div
        style={{ y: nearScroll }}
        className="absolute inset-x-0 bottom-[-34%] h-[70vmax]"
      >
        <div className="sky-cloud cloud-c absolute left-[-10%] h-full w-[68vmax]" />
        <div className="sky-cloud cloud-d absolute right-[-8%] h-[86%] w-[60vmax]" />
        <div
          className="absolute bottom-[30%] left-1/2 h-[34vmax] w-[52vmax] -translate-x-1/2 rounded-full blur-[120px]"
          style={{ background: 'radial-gradient(circle, rgba(116,192,255,0.26), transparent 68%)' }}
        />
      </motion.div>

      {/* светлый слой, чтобы текст всегда читался */}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(255,255,255,0),rgba(255,255,255,0.08)_45%,rgba(255,255,255,0))]" />
    </div>
  )
}
