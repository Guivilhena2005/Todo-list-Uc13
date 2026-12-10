import { Outlet } from 'react-router-dom' 

import { Header } from './Header' 

function PublicLayout() { 
return ( 
    <div className="flex flex-col min-h-screen"> 
    <a 
        href="#conteudo-principal" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] px-4 
py-2 bg-primary text-on-surface rounded-sm font-semibold" 
    > 
        Pular para o conteúdo 
    </a> 
    <Header /> 
    <main id="conteudo-principal" className="flex-1 flex flex-col"> 
        <Outlet /> 
    </main> 
    </div> 
) 
} 

export { PublicLayout }