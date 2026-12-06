import { useEffect, useState, type MouseEvent } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { site } from '../content/site'
import { scrollToTop, scrollToId } from '../lib/scroll'
import { ArrowUpRight } from './icons'
import { EASE } from '../lib/anim'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const onHome = pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [open])

  const go = (hash: string) => (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    setOpen(false)
    if (onHome) {
      scrollToId(hash)
    } else {
      navigate(`/#${hash}`)
    }
  }

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        <div
          className={`border-b transition-all duration-500 ${
            scrolled
              ? 'border-bone/10 bg-ink/85 backdrop-blur-xl'
              : 'border-transparent bg-transparent'
          }`}
        >
          <div className="container-x flex h-16 items-center justify-between md:h-20">
            <Link
              to="/"
              onClick={() => scrollToTop(true)}
              className="group flex items-baseline gap-2.5"
            >
              <span className="display text-[1.3rem] leading-none tracking-[-0.03em]">ТИТАН</span>
              <span className="hidden font-mono text-[0.55rem] tracking-[0.14em] text-mute uppercase transition-colors group-hover:text-bone sm:block">
                iPhone · демо
              </span>
            </Link>

            <nav className="hidden items-center gap-9 md:flex">
              {site.nav.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={go(item.href.slice(1))}
                  className="kicker link transition-colors hover:text-bone"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#colors"
                onClick={go('colors')}
                className="btn btn-accent hidden !px-4 !py-2.5 sm:inline-flex"
              >
                Смотреть
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <button
                type="button"
                onClick={() => setOpen((v) => !v)}
                aria-label={open ? 'Закрыть меню' : 'Открыть меню'}
                aria-expanded={open}
                className="relative grid h-10 w-10 place-items-center border border-bone/15 md:hidden"
              >
                <span
                  className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
                    open ? 'rotate-45' : '-translate-y-1'
                  }`}
                />
                <span
                  className={`absolute h-px w-4 bg-current transition-transform duration-300 ${
                    open ? '-rotate-45' : 'translate-y-1'
                  }`}
                />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-30 bg-ink md:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="container-x flex h-full flex-col justify-center pb-20">
              {site.nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={go(item.href.slice(1))}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 + i * 0.06, duration: 0.5, ease: EASE }}
                  className="display border-b border-bone/10 py-4 text-[2.4rem]"
                >
                  {item.label}
                </motion.a>
              ))}
              <div className="mt-10 flex flex-col gap-4">
                <p className="kicker max-w-xs leading-relaxed">
                  Демо-витрина: без продаж и оплаты. Только дизайн и анимации.
                </p>
                <a
                  href="#colors"
                  onClick={go('colors')}
                  className="btn btn-accent w-fit"
                >
                  Посмотреть цвета
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
