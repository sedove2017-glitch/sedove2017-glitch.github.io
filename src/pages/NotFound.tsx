import { motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { pageTransition } from '../lib/anim'
import { ArrowUpRight } from '../components/icons'

export function NotFound() {
  return (
    <motion.main {...pageTransition}>
      <section className="container-x flex min-h-[78svh] flex-col justify-center py-32">
        <div className="kicker">Ошибка 404</div>
        <h1 className="display mt-5 text-[clamp(2.2rem,6vw,4.5rem)]">
          Такой страницы нет.
          <br />
          <span className="display-i text-mute">А телефон — есть.</span>
        </h1>
        <Link to="/#colors" className="btn mt-10 w-fit">
          К телефону
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </section>
    </motion.main>
  )
}
