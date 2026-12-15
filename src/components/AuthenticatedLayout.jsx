import { Outlet } from 'react-router-dom' 
  
import { Sidebar } from './Sidebar' 
  
function AuthenticatedLayout() { 
  return ( 
    <div className="h-screen flex flex-col md:flex-row"> 
      <a 
        href="#conteudo-principal" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] px-4 
py-2 bg-primary text-on-surface rounded-sm font-semibold" 
      > 
        Pular para o conteúdo 
      </a> 
      <Sidebar /> 
      <main id="conteudo-principal" className="flex-1 min-h-0 overflow-y-auto flex flex-col pb-24 md:pb
0"> 
        <Outlet /> 
      </main> 
    </div> 
  ) 
} 
  
export { AuthenticatedLayout }