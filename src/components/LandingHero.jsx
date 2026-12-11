
import { Link } from 'react-router-dom'

function LandingHero() {
  return (
    <section className="flex flex-col items-center text-center gap-5 pt-16 px-4 pb-12 max-w-narrow mx-auto">
      <span className="inline-flex px-4 py-1.5 rounded-full bg-surface border border-outline text-sm text-on-surface-muted">
        Grátis, sem instalar nada
      </span>

      <h1 className="font-display font-bold text-2xl leading-tight md:text-3xl">
        Organize suas tarefas. Entenda sua produtividade.
      </h1>

      <p className="text-on-surface-muted text-md leading-relaxed">
        Crie, priorize e acompanhe suas tarefas num só lugar — e enxergue,
        com dados de verdade, como sua rotina está evoluindo.
      </p>

      <div className="flex flex-wrap justify-center gap-3">
        <Link
          to="/cadastro"
          className="inline-flex items-center justify-center gap-2 font-display font-medium rounded-full transition px-7 py-3.5 text-md bg-primary text-on-surface shadow-md hover:bg-primary-pressed active:shadow-pressed active:translate-y-0.5"
        >
          Começar agora
        </Link>

        <a
          href="#funcionalidades"
          className="inline-flex items-center justify-center gap-2 font-display font-medium rounded-full transition px-7 py-3.5 text-md bg-secondary text-on-surface shadow-md active:shadow-pressed active:translate-y-0.5"
        >
          Ver como funciona
        </a>
      </div>
    </section>
  )
}

export { LandingHero }
