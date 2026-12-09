function Input({ label, id, error, ...props }) { 
return ( 
    <div className="flex flex-col gap-2"> 
    {label ? ( 
        <label htmlFor={id} className="text-sm font-medium text-on-surface-muted"> 
        {label} 
        </label> 
    ) : null} 
    <input 
        id={id} 
        aria-invalid={!!error} 
        className={`bg-surface border text-on-surface rounded-md px-4 py-3 text-base placeholder:text-on
surface-muted focus:outline-none focus:border-transparent focus:ring-2 focus:ring-primary 
${error ? 'border-danger' : 'border-outline'}`} 
        {...props} 
    /> 
    {error ? ( 
        <span role="alert" className="text-xs text-danger"> 
        {error} 
        </span> 
    ) : null} 
    </div> 
) 
} 

export { Input } 