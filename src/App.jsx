import { AlertTriangle, CheckCircle2, ClipboardList, Clock, Pencil, SearchX, Trash2 } from 'lucide-react' 
import { Badge } from './components/Badge' 
import { Button } from './components/Button' 
import { Card } from './components/Card' 
import { EmptyState } from './components/EmptyState' 
import { Input } from './components/Input' 
import { PriorityBadge } from './components/PriorityBadge' 
import { Select } from './components/Select' 
import { StatCard } from './components/StatCard' 
import './index.css'

export default function App() { 
  return ( 
    <main className="max-w-wide mx-auto p-6 flex flex-col gap-10"> 
      <header> 
        <h1 className="font-display text-xl font-bold text-primary">Vitrine de componentes</h1> 
        <p className="text-on-surface-muted"> 
          Cada peça abaixo é UM componente, usado várias vezes com props diferentes. 
        </p> 
      </header> 
      <section className="flex flex-col gap-4"> 
        <h2 className="font-display text-lg font-semibold">Botões</h2> 
        <div className="flex flex-wrap items-center gap-3"> 
          <Button>Primário</Button> 
          <Button variant="secondary">Secundário</Button> 
          <Button variant="ghost">Fantasma</Button> 
          <Button variant="danger">Perigo</Button> 
        </div> 
        <div className="flex flex-wrap items-center gap-3"> 
          <Button size="sm">Pequeno</Button> 
          <Button size="md">Médio</Button> 
          <Button size="lg">Grande</Button> 
          <Button disabled>Desabilitado</Button> 
        </div> 
        <div className="flex flex-wrap items-center gap-3"> 
          <Button variant="secondary"> 
            <Pencil size={18} /> Editar 
          </Button> 
          <Button variant="danger"> 
            <Trash2 size={18} /> Excluir 
          </Button> 
        </div> 
      </section> 
      <section className="flex flex-col gap-4"> 
        <h2 className="font-display text-lg font-semibold">Etiquetas</h2> 
        <div className="flex flex-wrap items-center gap-3"> 
          <Badge>Neutro</Badge> 
          <Badge tone="primary">Primário</Badge> 
          <Badge tone="secondary">Secundário</Badge> 
          <Badge tone="success">Sucesso</Badge> 
          <Badge tone="danger">Perigo</Badge> 
        </div> 
        <div className="flex flex-wrap items-center gap-3"> 
          <PriorityBadge prioridade="baixa" /> 
          <PriorityBadge prioridade="media" /> 
          <PriorityBadge prioridade="alta" /> 
          <PriorityBadge prioridade="urgente" /> 
          <PriorityBadge prioridade="qualquer-coisa" /> 
        </div> 
      </section> 
      <section className="flex flex-col gap-4"> 
        <h2 className="font-display text-lg font-semibold">Cartões</h2> 
        <Card> 
          <p>Este texto é o <strong>children</strong> do Card.</p> 
        </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4"> 
          <StatCard icon={ClipboardList} label="Total" value={4} /> 
          <StatCard icon={Clock} label="Pendentes" value={3} tone="primary" /> 
          <StatCard icon={CheckCircle2} label="Concluídas" value={1} tone="success" /> 
          <StatCard icon={AlertTriangle} label="Atrasadas" value={1} tone="danger" /> 
        </div> 
      </section> 
      <section className="flex flex-col gap-4"> 
        <h2 className="font-display text-lg font-semibold">Campos</h2> 
        <Card className="flex flex-col gap-4"> 
          <Input label="E-mail" id="vitrine-email" type="email" placeholder="voce@exemplo.com" /> 
          <Input label="Senha" id="vitrine-senha" type="password" error="A senha precisa ter pelo menos 6 
caracteres." /> 
          <Select label="Prioridade" id="vitrine-prioridade"> 
            <option value="baixa">Baixa</option> 
            <option value="media">Média</option> 
            <option value="alta">Alta</option> 
            <option value="urgente">Urgente</option> 
          </Select> 
        </Card> 
      </section> 
      <section className="flex flex-col gap-4"> 
        <h2 className="font-display text-lg font-semibold">Estado vazio</h2> 
        <Card> 
          <EmptyState 
            icon={SearchX} 
            title="Nenhuma tarefa encontrada" 
            description="Tente outro termo de busca ou limpe os filtros." 
            actionLabel="Limpar filtros" 
            onAction={() => alert('Você clicou na ação do estado vazio!')} 
            titleAs="h3" 
          /> 
        </Card> 
      </section> 
    </main> 
  ) 
} 