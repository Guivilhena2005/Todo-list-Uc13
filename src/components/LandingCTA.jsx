
import { Link } from 'react-router-dom'

function LandingCTA() {
  return (
    <section className="flex flex-col items-center text-center gap-5 px-4 py-12">
      <h2 className="font-display font-bold text-xl">
        Pronto pra organizar sua rotina?
      </h2>

      <Link
        to="/cadastro"
        className="inline-flex items-center justify-center gap-2 font-display font-medium rounded-full transition px-7 py-3.5 text-md bg-primary text-on-surface shadow-md hover:bg-primary-pressed active:shadow-pressed active:translate-y-0.5"
      >
        Começar agora — é grátis
      </Link>
    </section>
  )
}

export { LandingCTA }
