
import { PublicLayout } from '../components/PublicLayout'
import { AuthenticatedLayout } from '../components/AuthenticatedLayout'
import { CadastroPage } from '../pages/CadastroPage'
import { DashboardPage } from '../pages/DashboardPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SobrePage } from '../pages/SobrePage'
import { TasksPage } from '../pages/TasksPage'
import { RequireAuth } from './guards/RequireAuth'

const routeConfig = [
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/cadastro', element: <CadastroPage /> },
      { path: '/sobre', element: <SobrePage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
  {
    element: <RequireAuth />,
    children: [
      {
        element: <AuthenticatedLayout />,
        children: [
          { path: '/dashboard', element: <DashboardPage /> },
          { path: '/tasks', element: <TasksPage /> },
        ],
      },
    ],
  },
]

export { routeConfig }
