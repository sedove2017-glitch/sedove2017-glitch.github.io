import type { CSSProperties } from 'react'

type Props = {
  items: string[]
  duration?: number
  reverse?: boolean
  className?: string
}

/** Бегущая строка из двух одинаковых копий: сдвиг на 50% даёт бесшовный цикл. */
export function Marquee({ items, duration = 46, reverse = false, className }: Props) {
  const set = (
    <div className="flex shrink-0 items-center">
      {items.map((item) => (
        <span key={item} className="flex items-center">
          <span className="display px-[0.45em] text-[clamp(2rem,5.2vw,4.6rem)] whitespace-nowrap">
            {item}
          </span>
          <span className="text-accent text-[0.5em]">✦</span>
        </span>
      ))}
    </div>
  )

  return (
    <div className={`marquee overflow-hidden py-2 ${className ?? ''}`}>
      <div
        className={`marquee-track flex w-max ${reverse ? 'reverse' : ''}`}
        style={{ '--duration': `${duration}s` } as CSSProperties}
      >
        {set}
        <div aria-hidden>{set}</div>
      </div>
    </div>
  )
}
