import { Link } from 'react-router-dom'
import { site } from '../content/site'
import { scrollToTop } from '../lib/scroll'

export function Footer() {
  return (
    <footer className="mt-20 border-t border-bone/10">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="display text-[1.6rem] leading-none">{site.name}</div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-mute">
            Концепт-витрина iPhone 17 Pro. Телефон собран на CSS, анимации — на Motion. Ничего не
            продаётся: это демонстрация дизайна и кода.
          </p>
        </div>

        <div className="md:col-span-4">
          <div className="kicker">Что здесь есть</div>
          <div className="mt-4 flex flex-col gap-2 text-sm">
            <span>3D-телефон с переворотом</span>
            <span>Живой фон за курсором</span>
            <span>Параллакс и плавный скролл</span>
            <span className="text-mute">React · TypeScript · Motion · Lenis</span>
          </div>
        </div>

        <div className="md:col-span-3 md:text-right">
          <div className="kicker">Разделы</div>
          <div className="mt-4 flex flex-col gap-2 text-sm md:items-end">
            <Link to="/#overview" className="link w-fit">
              Обзор
            </Link>
            <Link to="/#colors" className="link w-fit">
              Цвета
            </Link>
            <Link to="/#faq" className="link w-fit">
              Вопросы
            </Link>
            <button type="button" onClick={() => scrollToTop(false)} className="link mt-2 w-fit">
              Наверх ↑
            </button>
          </div>
        </div>
      </div>

      <div className="container-x flex flex-col gap-3 border-t border-bone/10 py-6 sm:flex-row sm:items-center sm:justify-between">
        <span className="text-[0.7rem] tracking-[0.12em] text-mute uppercase">
          © {site.year} {site.name}
        </span>
        <span className="text-[0.7rem] tracking-[0.12em] text-mute uppercase">
          Демо · без продаж и оплаты
        </span>
        <span className="text-[0.7rem] tracking-[0.12em] text-mute uppercase">
          Не официальный сайт Apple
        </span>
      </div>
    </footer>
  )
}
