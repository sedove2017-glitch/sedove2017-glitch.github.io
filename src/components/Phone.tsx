import type { CSSProperties } from 'react'
import type { Finish } from '../content/product'

type Props = {
  finish: Finish
  width?: number
  fluid?: boolean
  className?: string
}

/**
 * Телефон целиком на CSS: корпус, блок камер, экран с островком.
 * Лицевые и обратные грани развёрнуты друг к другу — вращение родителя
 * показывает нужную сторону.
 */
export function Phone({ finish, width = 320, fluid = false, className }: Props) {
  const style = {
    '--phone-w': `${width}px`,
    '--t1': finish.t1,
    '--t2': finish.t2,
    '--t3': finish.t3,
    '--glow': finish.glow,
    ...(fluid ? { width: '100%' } : {}),
  } as CSSProperties

  return (
    <div className={`phone-shell select-none ${className ?? ''}`} style={style}>
      <div className="phone-face phone-back">
        <div className="phone-camera">
          <span className="lens lens-a" />
          <span className="lens lens-b" />
          <span className="lens lens-c" />
          <span className="phone-flash" />
        </div>
      </div>

      <div className="phone-face phone-front">
        <div className="phone-screen">
          <div className="absolute inset-0" style={{ background: finish.screen }} />
          <div
            className="absolute top-[14%] -left-1/4 h-[52%] w-[95%] rounded-full opacity-45 blur-2xl"
            style={{ background: 'radial-gradient(circle, #ffffff, transparent 68%)' }}
          />
          <div
            className="absolute -right-1/3 bottom-0 h-[40%] w-[90%] rounded-full opacity-30 blur-2xl"
            style={{ background: 'radial-gradient(circle, #ffd7e6, transparent 70%)' }}
          />

          <div className="phone-island" />

          <div className="absolute inset-x-0 top-0 flex items-center justify-end gap-1.5 px-5 pt-[9px]">
            <span className="flex items-end gap-[2px]">
              {[3, 5, 7, 9].map((h) => (
                <span
                  key={h}
                  className="w-[2px] rounded-[1px] bg-white/80"
                  style={{ height: `${h}px` }}
                />
              ))}
            </span>
            <svg width="11" height="9" viewBox="0 0 16 12" fill="none" aria-hidden>
              <path
                d="M1 4.4A10.5 10.5 0 0 1 15 4.4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                className="text-white/80"
              />
              <path
                d="M4 7.4A6.2 6.2 0 0 1 12 7.4"
                stroke="currentColor"
                strokeWidth="1.7"
                strokeLinecap="round"
                className="text-white/80"
              />
              <circle cx="8" cy="10.4" r="1.4" className="fill-white/80" />
            </svg>
            <span className="relative ml-0.5 h-[8px] w-[15px] rounded-[3px] border border-white/55 p-[1.5px]">
              <span className="block h-full w-[72%] rounded-[1px] bg-white/85" />
            </span>
          </div>

          <div className="absolute inset-x-5 top-[12%]">
            <div className="font-mono text-[8px] tracking-[0.18em] text-white/70 uppercase">
              воскресенье, 6 декабря
            </div>
            <div className="mt-1 text-[46px] leading-none font-extralight tracking-[-0.04em] text-white">
              9:41
            </div>
          </div>

          <div className="absolute inset-x-4 top-[34%] rounded-[18px] border border-white/20 bg-white/10 px-3.5 py-3 backdrop-blur-md">
            <div className="flex items-baseline justify-between font-mono text-[8px] tracking-[0.12em] text-white/75 uppercase">
              <span>Москва</span>
              <span>−4°</span>
            </div>
            <div className="mt-1.5 text-[11px] leading-tight text-white/95">
              Снег, к вечеру тише
            </div>
          </div>

          <div className="absolute inset-x-4 bottom-3 rounded-[22px] border border-white/20 bg-white/10 p-2.5 backdrop-blur-md">
            <div className="grid grid-cols-4 gap-2.5">
              {['#f9b0cb', '#9fbcff', '#9ee6ae', '#d9c9ff'].map((c) => (
                <span
                  key={c}
                  className="aspect-square rounded-[11px] opacity-90"
                  style={{ background: `linear-gradient(150deg, ${c}, ${c}88)` }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
