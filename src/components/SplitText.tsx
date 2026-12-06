import { motion, useReducedMotion } from 'motion/react'
import { EASE } from '../lib/anim'

type Props = {
  text: string
  className?: string
  delay?: number
  stagger?: number
}

/**
 * Построчный/пословный подъём текста из-под маски.
 * Слова, а не буквы: для кириллицы посимвольная анимация читается хуже.
 */
export function SplitText({ text, className, delay = 0, stagger = 0.055 }: Props) {
  const reduce = useReducedMotion()
  const words = text.split(' ')

  if (reduce) return <span className={className}>{text}</span>

  return (
    <span className={className} aria-label={text}>
      {words.map((word, i) => (
        <span
          key={`${word}-${i}`}
          aria-hidden
          className="inline-block overflow-hidden pb-[0.14em] -mb-[0.14em] align-bottom"
        >
          <motion.span
            className="inline-block will-change-transform"
            initial={{ y: '115%' }}
            animate={{ y: '0%' }}
            transition={{ duration: 1.1, delay: delay + i * stagger, ease: EASE }}
          >
            {word}
            {i < words.length - 1 ? '\u00A0' : ''}
          </motion.span>
        </span>
      ))}
    </span>
  )
}
