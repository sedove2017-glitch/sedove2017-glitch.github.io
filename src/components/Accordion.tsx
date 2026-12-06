import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { EASE } from '../lib/anim'
import { Plus } from './icons'

type Item = { q: string; a: string }

export function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div>
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q} className="border-t border-bone/10 last:border-b">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group flex w-full items-start justify-between gap-6 py-6 text-left"
            >
              <span className="display pr-2 text-[1.05rem] transition-colors group-hover:text-accent md:text-[1.3rem]">
                {item.q}
              </span>
              <span
                className={`mt-0.5 grid h-7 w-7 shrink-0 place-items-center border transition-all duration-500 ${
                  isOpen
                    ? 'border-accent text-accent'
                    : 'border-bone/20 text-mute group-hover:border-bone/40 group-hover:text-bone'
                }`}
              >
                <Plus
                  className={`h-3.5 w-3.5 transition-transform duration-500 ${
                    isOpen ? 'rotate-45' : ''
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  key="content"
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: EASE }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pr-10 pb-7 text-[0.95rem] leading-relaxed text-mute">
                    {item.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
