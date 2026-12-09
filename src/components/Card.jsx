function Card({ children, className = "", ...props }) {
return (
    <div
    className={`bg-surface border border-outline rounded-lg shadow-lg p-6 ${className}`}
    {...props}
    >
    {children}
    </div>
);
}

export { Card };
