import { Button } from './Button' 

function EmptyState({ icon, title, description, actionLabel, onAction, titleAs = 'h2' }) { 
const Icon = icon 
const Titulo = titleAs 
return ( 
    <div className="flex flex-col items-center text-center gap-2 px-4 py-8 text-on-surface-muted"> 
    <span 
        className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-surface shadow-sm" 
        aria-hidden="true" 
    > 
        <Icon size={28} /> 
    </span> 
    <Titulo className="font-display font-semibold text-md text-on-surface">{title}</Titulo> 
    {description ? <p className="text-sm max-w-[320px]">{description}</p> : null} 
    {actionLabel && onAction ? ( 
        <Button type="button" variant="secondary" size="sm" onClick={onAction} className="mt-2"> 
        {actionLabel} 
        </Button> 
    ) : null} 
    </div> 
) 
} 

export { EmptyState }