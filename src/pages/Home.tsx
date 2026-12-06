import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { camera, faq, finishes, highlights } from '../content/product'
import { pageTransition, EASE } from '../lib/anim'
import { getLenis } from '../lib/scroll'
import { Accordion } from '../components/Accordion'
import { Magnetic } from '../components/Magnetic'
import { Marquee } from '../components/Marquee'
import { Phone } from '../components/Phone'
import { Reveal } from '../components/Reveal'
import { SpinBadge } from '../components/SpinBadge'
import { SplitText } from '../components/SplitText'
import { ArrowUpRight } from '../components/icons'

export function Home() {
  const [finish, setFinish] = useState(finishes[0])
  const [open, setOpen] = useState(false)
  const [origin, setOrigin] = useState({ x: 0, y: 0, scale: 1, rotate: -24 })
  const [overlayW, setOverlayW] = useState(340)
  const heroPhoneRef = useRef<HTMLDivElement>(null)
  const heroRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })
  const phoneParallax = useTransform(scrollYProgress, [0, 1], [0, 90])

  const openPhone = (el: HTMLElement | null = heroPhoneRef.current, rotate = -24) => {
    if (!el) return
    const r = el.getBoundingClientRect()
    const w = Math.min(360, window.innerWidth * 0.72, (window.innerHeight - 150) / 2.05)
    setOverlayW(w)
    setOrigin({
      x: r.left + r.width / 2 - window.innerWidth / 2,
      y: r.top + r.height / 2 - window.innerHeight / 2,
      scale: r.width / w,
      rotate,
    })
    setOpen(true)
  }

  const openCentered = () => {
    const w = Math.min(360, window.innerWidth * 0.72, (window.innerHeight - 150) / 2.05)
    setOverlayW(w)
    setOrigin({ x: 0, y: 90, scale: 0.82, rotate: -18 })
    setOpen(true)
  }

  useEffect(() => {
    if (!open) return
    const lenis = getLenis()
    lenis?.stop()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      lenis?.start()
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <motion.main {...pageTransition}>
      <section
        ref={heroRef}
        className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pt-24 pb-8"
      >
        <div className="container-x relative w-full">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1, delay: 0.1 }}
                className="flex items-center gap-3"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                <span className="kicker">iPhone 17 Pro · концепт-витрина</span>
              </motion.div>

              <h1 className="display mt-6 text-[clamp(2.2rem,6.6vw,5.2rem)]">
                <SplitText text="iPhone 17 Pro" />
                <br />
                <span className="display-i text-accent">
                  <SplitText text="в розовом" delay={0.1} />
                </span>
                <br />
                <SplitText text="титане." delay={0.18} />
              </h1>

              <p className="body-lg mt-7 max-w-lg">
                Тот самый розовый, который не выглядит как розовый. Три камеры по 48 МП, экран
                6,3″ на 120 Гц и титан, который переживёт карман с ключами.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Magnetic strength={0.16}>
                  <button type="button" onClick={() => openPhone()} className="btn btn-accent">
                    Посмотреть экран
                    <ArrowUpRight className="h-4 w-4" />
                  </button>
                </Magnetic>
                <a href="#overview" className="btn">
                  Характеристики
                </a>
              </div>

              <dl className="mt-10 grid max-w-xl grid-cols-2 gap-x-8 gap-y-2 font-mono text-[0.66rem] tracking-[0.12em] uppercase sm:grid-cols-4">
                {[
                  ['Экран', '6,3″ · 120 Гц'],
                  ['Чип', 'A19 Pro'],
                  ['Камера', '48 МП × 3'],
                  ['Корпус', 'титан'],
                ].map(([k, v], i) => (
                  <div key={k} className="flex flex-col gap-1 border-t border-bone/10 pt-2">
                    <dt className="text-mute">{k}</dt>
                    <dd className={i === 3 ? 'text-accent' : 'text-bone/90'}>{v}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="lg:col-span-5">
              <motion.div
                style={{ y: phoneParallax, perspective: 1800 }}
                className="relative mx-auto w-[clamp(190px,24vw,260px)]"
              >
                <div
                  className="phone-stand"
                  style={{ bottom: '-3%', height: '26px', width: '78%' }}
                />
                <motion.div
                  ref={heroPhoneRef}
                  style={{ transformStyle: 'preserve-3d' }}
                  animate={{ opacity: open ? 0 : 1 }}
                  transition={{ duration: 0.25 }}
                  onClick={() => openPhone()}
                  className="cursor-pointer"
                  data-cursor="hover"
                  role="button"
                  tabIndex={0}
                  aria-label="Показать экран iPhone"
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') openPhone()
                  }}
                >
                  <div className="float-y">
                    <div
                      className="transition-transform duration-700"
                      style={{ transform: 'rotateY(-24deg) rotateX(5deg)' }}
                    >
                      <Phone finish={finish} fluid />
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <div className="mt-7 text-center">
                <span className="kicker">Нажмите на телефон — он перевернётся</span>
              </div>
            </div>
          </div>
        </div>

        <div className="container-x relative mt-6 flex items-end justify-between">
          <a href="#overview" className="group flex items-center gap-4">
            <span className="relative block h-10 w-px overflow-hidden bg-bone/15">
              <span className="scroll-line absolute inset-x-0 top-0 block h-4 bg-accent" />
            </span>
            <span className="kicker transition-colors group-hover:text-bone">Смотреть ниже</span>
          </a>
          <SpinBadge text="ДЕМО-ВИТРИНА · РОЗОВЫЙ ТИТАН · 2026 · " />
        </div>
      </section>

      <div className="border-y border-bone/10 bg-white/45">
        <div className="mask-fade-r">
          <Marquee
            items={['Розовый титан', '48 МП', '120 Гц', 'A19 Pro', '4K 120', 'USB-C']}
            duration={52}
          />
        </div>
      </div>

      <Overview />
      <Camera />
      <Colors finish={finish} setFinish={setFinish} onOpen={openPhone} />
      <Faq onOpen={openCentered} />
      <Demo onOpen={openCentered} />

      <PhoneOverlay
        open={open}
        onClose={() => setOpen(false)}
        finish={finish}
        origin={origin}
        width={overlayW}
      />
    </motion.main>
  )
}

function SectionTop({ label, right }: { label: string; right?: string }) {
  return (
    <div className="flex items-baseline justify-between gap-6 border-t border-bone/10 pt-5">
      <span className="kicker">{label}</span>
      {right && <span className="kicker hidden sm:block">{right}</span>}
    </div>
  )
}

function Overview() {
  return (
    <section id="overview" className="container-x scroll-mt-24 py-20 md:py-28">
      <SectionTop label="01 — Обзор" right="iPhone 17 Pro" />

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 className="display text-[clamp(2rem,4.4vw,3.6rem)]">
            <SplitText text="Всё, что важно," />
            <br />
            <span className="display-i text-mute">
              <SplitText text="без звёздочек." delay={0.08} />
            </span>
          </h2>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <p className="body-lg">
            Никаких «до 33 часов в идеальных условиях». Ниже — то, что вы почувствуете в первый же
            день: вес, скорость, экран и камера.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-mute">
            Корпус — титан, а не алюминий: на 19 грамм легче, чем кажется по фото, и не собирает
            отпечатки так, как сталь.
          </p>
        </div>
      </div>

      <div className="mt-14 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {highlights.map((h, i) => (
          <Reveal key={h.label} delay={i * 0.06}>
            <div className="border-t border-bone/10 pt-5">
              <div className="display text-[clamp(1.9rem,3.4vw,2.8rem)]">{h.value}</div>
              <div className="kicker mt-2 leading-relaxed">{h.label}</div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}

function Camera() {
  return (
    <section id="camera" className="container-x scroll-mt-24 py-20 md:py-28">
      <SectionTop label="02 — Камера" right="48 МП × 3" />

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-end">
        <h2 className="display text-[clamp(2rem,4.4vw,3.6rem)] lg:col-span-7">
          <SplitText text="Три камеры." />
          <br />
          <span className="display-i text-mute">
            <SplitText text="Одна история." delay={0.08} />
          </span>
        </h2>
        <p className="text-sm leading-relaxed text-mute lg:col-span-4 lg:col-start-9">
          Все три модуля — на 48 мегапикселей. Это значит, что «снять на телефото» больше не значит
          «потерять качество».
        </p>
      </div>

      <div className="mt-14 grid gap-6 md:grid-cols-3">
        {camera.map((c, i) => (
          <Reveal key={c.id} delay={i * 0.07}>
            <div className="group border border-bone/10 p-6 transition-colors duration-500 hover:border-bone/25">
              <div className="flex items-start justify-between">
                <div className="relative grid h-14 w-14 place-items-center rounded-full bg-bone/[0.04] ring-1 ring-bone/10">
                  <span className="h-7 w-7 rounded-full bg-[radial-gradient(circle_at_35%_30%,#6d5a64,#241d21_45%,#0b090a_72%)] ring-1 ring-bone/10" />
                  <span className="absolute h-1.5 w-1.5 rounded-full bg-white/60 blur-[1px] left-[18px] top-[16px]" />
                </div>
                <span className="kicker">{c.id}</span>
              </div>

              <div className="mt-6 flex items-baseline gap-3">
                <span className="display text-[2rem]">{c.mp}</span>
                <span className="kicker">{c.title}</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-mute">{c.text}</p>
            </div>
          </Reveal>
        ))}
      </div>

      <p className="mt-6 text-xs text-mute">
        ProRAW, портретный режим, 4K 120 к/с и стабилизация — на месте. Без «доступно в бета-версии».
      </p>
    </section>
  )
}

type ColorsProps = {
  finish: (typeof finishes)[number]
  setFinish: (f: (typeof finishes)[number]) => void
  onOpen: (el: HTMLElement | null, rotate?: number) => void
}

function Colors({ finish, setFinish, onOpen }: ColorsProps) {
  const phoneRef = useRef<HTMLDivElement>(null)
  return (
    <section id="colors" className="container-x scroll-mt-24 py-20 md:py-28">
      <SectionTop label="03 — Цвета" right="Титан" />

      <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-6">
          <h2 className="display text-[clamp(2rem,4.4vw,3.6rem)]">
            <SplitText text="Розовый — не единственный." />
            <br />
            <span className="display-i text-accent">
              <SplitText text="Но лучший." delay={0.08} />
            </span>
          </h2>

          <div className="mt-8">
            {finishes.map((f) => {
              const active = f.id === finish.id
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => setFinish(f)}
                  className={`group flex w-full items-center gap-4 border-t border-bone/10 py-5 text-left transition-opacity duration-300 ${
                    active ? 'opacity-100' : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <span
                    className="h-9 w-9 shrink-0 rounded-full"
                    style={{
                      background: `linear-gradient(145deg, ${f.t1}, ${f.t3})`,
                      boxShadow: `0 0 0 1px rgba(255,255,255,0.25), 0 0 26px -6px ${f.glow}`,
                    }}
                  />
                  <span className="flex-1">
                    <span className="display block text-[1.05rem]">{f.name}</span>
                    <span className="mt-1 block text-xs leading-relaxed text-mute">{f.note}</span>
                  </span>
                  <span
                    className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors duration-300 ${
                      active ? 'bg-accent' : 'bg-bone/15'
                    }`}
                  />
                </button>
              )
            })}
          </div>

          <button
            type="button"
            onClick={() => onOpen(phoneRef.current, 18)}
            className="btn mt-6"
          >
            Посмотреть экран
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="lg:col-span-5 lg:col-start-8">
          <div
            key={finish.id}
            className="relative mx-auto w-[clamp(200px,24vw,270px)]"
            style={{ perspective: 1600 }}
          >
            <motion.div
              ref={phoneRef}
              initial={{ opacity: 0, rotateY: -10, y: 14 }}
              animate={{ opacity: 1, rotateY: 18, y: 0 }}
              transition={{ duration: 0.7, ease: EASE }}
              style={{ transformStyle: 'preserve-3d' }}
            >
              <Phone finish={finish} fluid />
            </motion.div>
          </div>
          <p className="mt-8 text-center text-xs text-mute">{finish.note}</p>
        </div>
      </div>
    </section>
  )
}

function Faq({ onOpen }: { onOpen: () => void }) {
  return (
    <section id="faq" className="container-x scroll-mt-24 py-20 md:py-28">
      <SectionTop label="04 — Вопросы" right="4 ответа" />

      <div className="mt-10 grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
          <h2 className="display text-[clamp(2rem,4.4vw,3.2rem)]">
            <SplitText text="Что обычно" />
            <br />
            <span className="display-i text-mute">
              <SplitText text="спрашивают." delay={0.08} />
            </span>
          </h2>
          <p className="mt-6 max-w-xs text-sm leading-relaxed text-mute">
            Если вопроса нет в списке — покрутите телефон. В демо он отвечает лучше меня.
          </p>
          <button type="button" onClick={onOpen} className="btn mt-6">
            Покрутить телефон
            <ArrowUpRight className="h-3.5 w-3.5" />
          </button>
        </div>

        <div className="lg:col-span-6 lg:col-start-7">
          <Accordion items={faq} />
        </div>
      </div>
    </section>
  )
}

function Demo({ onOpen }: { onOpen: () => void }) {
  return (
    <section id="demo" className="relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-[-30%] left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full blur-[140px]"
        style={{ background: 'radial-gradient(circle, rgba(234,111,158,0.26), transparent 65%)' }}
      />

      <div className="container-x relative py-20 md:py-32">
        <SectionTop label="05 — Демо" right="Без продаж и оплаты" />

        <h2 className="display mt-12 text-[clamp(2.2rem,7vw,5.6rem)]">
          <SplitText text="Покрутите." />
          <br />
          <span className="display-i text-mute">
            <SplitText text="Это демо-витрина." delay={0.1} />
          </span>
        </h2>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <p className="body-lg max-w-xl lg:col-span-5">
            Ничего не продаётся и не оплачивается. Это концепт магазина, собранный с нуля, чтобы
            показать, как может выглядеть аккуратная витрина техники: без стоковых шаблонов и
            тяжёлых 3D-моделей.
          </p>

          <dl className="grid gap-3 self-start font-mono text-[0.68rem] tracking-[0.13em] uppercase lg:col-span-4 lg:col-start-9">
            {[
              ['Телефон', 'CSS 3D'],
              ['Анимации', 'Motion'],
              ['Стек', 'React · TypeScript'],
              ['Макет', 'с нуля'],
            ].map(([k, v]) => (
              <div key={k} className="flex items-baseline justify-between gap-4 border-t border-bone/10 pt-2">
                <dt className="text-mute">{k}</dt>
                <dd className="text-bone/90">{v}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-bone/10 pt-8">
          <Magnetic strength={0.16}>
            <button type="button" onClick={onOpen} className="btn btn-accent">
              Открыть экран
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </Magnetic>
          <a href="#colors" className="btn">
            Другой цвет
          </a>
          <span className="text-xs text-mute">Клик по телефону в шапке делает то же самое.</span>
        </div>
      </div>
    </section>
  )
}

type OverlayProps = {
  open: boolean
  onClose: () => void
  finish: (typeof finishes)[number]
  origin: { x: number; y: number; scale: number; rotate: number }
  width: number
}

function PhoneOverlay({ open, onClose, finish, origin, width }: OverlayProps) {
  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div
            className="absolute inset-0 bg-ink/92 backdrop-blur-xl"
            onClick={onClose}
            aria-hidden
          />

          <div className="absolute inset-0 grid place-items-center" style={{ perspective: 2000 }}>
            <motion.div
              style={{ transformStyle: 'preserve-3d' }}
              initial={{
                x: origin.x,
                y: origin.y,
                scale: origin.scale,
                rotateY: origin.rotate,
                rotateX: 5,
              }}
              animate={{ x: 0, y: 0, scale: 1, rotateY: 180, rotateX: 0 }}
              exit={{
                x: origin.x,
                y: origin.y,
                scale: origin.scale,
                rotateY: origin.rotate,
                rotateX: 5,
              }}
              transition={{ type: 'spring', stiffness: 110, damping: 19, mass: 0.9 }}
            >
              <Phone finish={finish} width={width} />
            </motion.div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть"
            className="absolute top-6 right-6 grid h-11 w-11 place-items-center border border-bone/20 text-bone transition-colors hover:border-bone hover:bg-bone hover:text-ink md:top-8 md:right-10"
          >
            <span className="relative block h-4 w-4">
              <span className="absolute top-1/2 left-0 h-px w-4 rotate-45 bg-current" />
              <span className="absolute top-1/2 left-0 h-px w-4 -rotate-45 bg-current" />
            </span>
          </button>

          <div className="kicker absolute inset-x-0 bottom-8 text-center">
            Нажмите на фон или Esc, чтобы вернуть
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
