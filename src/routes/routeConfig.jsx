import { PublicLayout } from '../components/PublicLayout' 
import { LandingPage } from '../pages/LandingPage' 
import { NotFoundPage } from '../pages/NotFoundPage' 

const routeConfig = [ 
{ 
    element: <PublicLayout />, 
    children: [ 
    { path: '/', element: <LandingPage /> }, 
    { path: '*', element: <NotFoundPage /> }, 
    ], 
}, 
] 

export { routeConfig }