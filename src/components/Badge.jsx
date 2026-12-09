const TONS = { 
neutral: 'bg-surface text-on-surface-muted border border-outline', 
primary: 'bg-primary text-on-surface', 
secondary: 'bg-secondary text-on-surface', 
danger: 'bg-danger text-on-surface', 
success: 'bg-success text-on-surface', 
}
function Badge({ children, tone = 'neutral' }) { 
return ( 
<span className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-semibold 
${TONS[tone]}`}> 
{children} 
</span> 
)
}
export { Badge }