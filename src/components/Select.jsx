function Select({ label, id, children, ...props }) {
return (
    <div className="flex flex-col gap-2">
    {label ? (
        <label
        htmlFor={id}
        className="text-sm font-medium text-on-surface-muted"
        >
        {label}
        </label>
    ) : null}
    <select
        id={id}
        className="bg-surface border border-outline text-on-surface rounded-md px-4 py-3 text-base 
focus:outline-none focus:border-transparent focus:ring-2 focus:ring-primary"
        {...props}
    >
        {children}
    </select>
    </div>
);
}

export { Select };
