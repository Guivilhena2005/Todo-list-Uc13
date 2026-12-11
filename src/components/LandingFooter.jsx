
import { Link } from 'react-router-dom'

function LandingFooter() {
  return (
    <footer className="flex flex-col items-center gap-3 text-center px-4 py-8 border-t border-outline">
      <span className="font-display font-bold text-on-surface">
        ToDo List
      </span>

      <nav className="flex gap-4">
        <Link
          to="/"
          className="text-on-surface-muted text-sm hover:text-on-surface"
        >
          Início
        </Link>

        <Link
          to="/sobre"
          className="text-on-surface-muted text-sm hover:text-on-surface"
        >
          Sobre
        </Link>

        <Link
          to="/tasks"
          className="text-on-surface-muted text-sm hover:text-on-surface"
        >
          Minhas tarefas
        </Link>
      </nav>

      <p className="text-on-surface-muted text-xs">
        Desenvolvido por Jeremias O Nunes — projeto de estudo em React.
      </p>
    </footer>
  )
}

export { LandingFooter }
