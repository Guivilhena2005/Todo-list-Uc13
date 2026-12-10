import { Link } from 'react-router-dom' 

function Header() { 
return ( 
    <header className="flex items-center justify-between gap-4 px-6 py-4 bg-surface border-b border
outline shadow-md sticky top-0 z-50"> 
    <Link to="/" className="font-display font-bold text-lg text-primary whitespace-nowrap"> 
        ToDo List 
    </Link> 
    <nav className="flex items-center gap-2" aria-label="Navegação principal"> 
        <Link to="/" className="px-4 py-2 rounded-sm text-on-surface font-medium hover:bg-outline"> 
        Início 
        </Link> 
        <Link to="/sobre" className="px-4 py-2 rounded-sm text-on-surface font-medium hover:bg-outline"> 
        Sobre 
        </Link> 
        <Link 
        to="/login" 
        className="px-5 py-2 rounded-full bg-surface-raised border border-outline text-on-surface font
semibold hover:border-primary" 
        > 
        Entrar 
        </Link> 
    </nav> 
    </header> 
) 
} 

export { Header }