import { Form } from 'react-router-dom'
import { PublicLayout } from '../components/PublicLayout' 
import { CadastroPage } from '../pages/CadastroPage'
import { LandingPage } from '../pages/LandingPage' 
import { LoginPage } from '../pages/LoginPage' 
import { NotFoundPage } from '../pages/NotFoundPage' 

const routeConfig = [ 
{ 
    element: <PublicLayout />, 
    children: [ 
    { path: '/', element: <LandingPage /> }, 
    { path: '/login', element: <LoginPage /> }, 
    { path: '/cadastro', element: <CadastroPage /> }, 
    { path: '*', element: <NotFoundPage /> }, 
    ], 
}, 
] 

export { routeConfig }