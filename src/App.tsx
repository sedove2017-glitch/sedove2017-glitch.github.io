import { useEffect, type ReactElement } from 'react'
import { cloneElement } from 'react'
import { AnimatePresence } from 'motion/react'
import { BrowserRouter, useLocation, useRoutes } from 'react-router-dom'
import Lenis from 'lenis'
import { setLenis, scrollToId, scrollToTop } from './lib/scroll'
import { Header } from './components/Header'
import { Footer } from './components/Footer'
import { Sky } from './components/Sky'
import { Cursor } from './components/Cursor'
import { ClickSpark } from './components/ClickSpark'
import { Home } from './pages/Home'
import { NotFound } from './pages/NotFound'

function AnimatedRoutes() {
  const location = useLocation()
  const element = useRoutes([
    { path: '/', element: <Home /> },
    { path: '*', element: <NotFound /> },
  ])

  return (
    <AnimatePresence mode="popLayout" initial={false}>
      {element && cloneElement(element as ReactElement, { key: location.pathname })}
    </AnimatePresence>
  )
}

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const id = hash.slice(1)
      const timer = window.setTimeout(() => scrollToId(id), 140)
      return () => window.clearTimeout(timer)
    }
    scrollToTop(true)
  }, [pathname, hash])

  return null
}

function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.05,
      smoothWheel: true,
      touchMultiplier: 1.15,
    })
    setLenis(lenis)
    if (import.meta.env.DEV) {
      ;(window as unknown as { __lenis: Lenis }).__lenis = lenis
    }

    let raf = 0
    const loop = (time: number) => {
      lenis.raf(time)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      setLenis(null)
      lenis.destroy()
    }
  }, [])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const href = anchor.getAttribute('href') ?? ''
      if (href.length < 2) return
      const el = document.getElementById(href.slice(1))
      if (!el) return
      e.preventDefault()
      scrollToId(href.slice(1))
      history.replaceState(null, '', href)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="grain relative min-h-screen">
        <Sky />
        <Cursor />
        <ClickSpark />
        <SmoothScroll />
        <ScrollManager />
        <div className="relative z-10">
          <Header />
          <AnimatedRoutes />
          <Footer />
        </div>
      </div>
    </BrowserRouter>
  )
}
