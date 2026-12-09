import { Card } from "./Card";

const CORES = {
neutral: { icone: "text-on-surface-muted", numero: "text-on-surface" },
primary: { icone: "text-primary", numero: "text-primary" },
success: { icone: "text-success", numero: "text-success" },
danger: { icone: "text-danger", numero: "text-danger" },
};

function StatCard({ icon, label, value, tone = "neutral" }) {
    const Icon = icon;
    const cor = CORES[tone];
    return (
    <Card className="flex flex-col items-center text-center gap-1">
    <span
        className={`inline-flex items-center justify-center w-10 h-10 rounded-full bg-background 
${cor.icone}`}
        aria-hidden="true"
    >
        <Icon size={22} />
    </span>
    <span
        className={`font-display font-bold text-2xl leading-tight ${cor.numero}`}
    >
        {value}
    </span>
    <span className="text-sm text-on-surface-muted">{label}</span>
    </Card>
);
}

export { StatCard };
