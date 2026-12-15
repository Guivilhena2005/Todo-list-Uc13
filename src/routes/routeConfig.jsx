
import { PublicLayout } from '../components/PublicLayout'
import { CadastroPage } from '../pages/CadastroPage'
import { DashboardPage } from '../pages/DashboardPage'
import { LandingPage } from '../pages/LandingPage'
import { LoginPage } from '../pages/LoginPage'
import { NotFoundPage } from '../pages/NotFoundPage'
import { SobrePage } from '../pages/SobrePage'

const routeConfig = [
  {
    element: <PublicLayout />,
    children: [
      { path: '/', element: <LandingPage /> },
      { path: '/login', element: <LoginPage /> },
      { path: '/cadastro', element: <CadastroPage /> },
      { path: '/sobre', element: <SobrePage /> },
      {path: '/dashboard' , element: <DashboardPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]

export { routeConfig }
