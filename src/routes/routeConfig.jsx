import { PublicLayout } from '../components/PublicLayout' 
import { LandingPage } from '../pages/LandingPage' 
import { LoginPage } from '../pages/LoginPage' 
import { NotFoundPage } from '../pages/NotFoundPage' 

const routeConfig = [ 
{ 
    element: <PublicLayout />, 
    children: [ 
    { path: '/', element: <LandingPage /> }, 
    { path: '/login', element: <LoginPage /> }, 
    { path: '*', element: <NotFoundPage /> }, 
    ], 
}, 
] 

export { routeConfig }