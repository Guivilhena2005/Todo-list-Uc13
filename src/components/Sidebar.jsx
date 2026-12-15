
import { CheckSquare, Home, LogOut } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import { useAuth } from '../context/AuthContext'

const ITENS = [
  { rota: '/dashboard', rotulo: 'Painel', icon: Home },
  { rota: '/tasks', rotulo: 'Tarefas', icon: CheckSquare },
]

const ITEM =
  'flex flex-col items-center gap-0.5 p-2 rounded-sm cursor-pointer md:flex-row md:justify-start md:gap-3 md:px-3 md:py-2.5'

function Sidebar() {
  const { logout } = useAuth()

  function aoSair() {
    logout()
  }

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 flex items-center p-2 bg-surface border-t border-outline shadow-md md:static md:flex-col md:items-stretch md:w-[220px] md:min-h-screen md:px-4 md:py-6 md:gap-6 md:border-t-0 md:border-r md:shadow-none"
      aria-label="Navegação principal"
    >
      <Link to="/" className="hidden md:block font-display font-bold text-lg text-primary">
        ToDo List
      </Link>

      <ul className="flex-1 flex justify-around md:flex-none md:flex-col md:justify-start md:gap-1">
        {ITENS.map(({ rota, rotulo, icon }) => {
          const Icon = icon

          return (
            <li key={rota}>
              <NavLink
                to={rota}
                end
                className={({ isActive }) =>
                  `${ITEM} ${isActive ? 'text-primary md:bg-surface-raised' : 'text-on-surface-muted'}`
                }
              >
                <Icon size={20} className="shrink-0" aria-hidden="true" />
                <span className="text-xs font-medium md:text-sm">{rotulo}</span>
              </NavLink>
            </li>
          )
        })}

        <li>
          <button type="button" onClick={aoSair} className={`${ITEM} text-on-surface-muted`}>
            <LogOut size={20} className="shrink-0" aria-hidden="true" />
            <span className="text-xs font-medium md:text-sm">Sair</span>
          </button>
        </li>
      </ul>
    </nav>
  )
}

export { Sidebar }
