
import { BarChart3, CheckCircle2, Search, Target } from 'lucide-react'

import { Card } from './Card'

const FUNCIONALIDADES = [
  {
    icon: CheckCircle2,
    titulo: 'Gerencie suas tarefas',
    descricao:
      'Crie, edite e conclua tarefas com poucos cliques, sem telas complicadas.',
  },
  {
    icon: Target,
    titulo: 'Prioridade e prazo',
    descricao:
      'Marque o que é urgente e defina prazos — nada de tarefa importante se perdendo.',
  },
  {
    icon: Search,
    titulo: 'Busca e filtros',
    descricao:
      'Encontre qualquer tarefa rapidamente por texto, status ou prioridade.',
  },
  {
    icon: BarChart3,
    titulo: 'Painel de resumo',
    descricao:
      'Veja num relance quantas tarefas estão pendentes, concluídas e atrasadas.',
  },
]

function LandingFeatures() {
  return (
    <section
      id="funcionalidades"
      className="max-w-wide mx-auto px-4 py-12"
    >
      <h2 className="text-center font-display font-bold text-xl mb-8">
        Tudo que você precisa pra manter o ritmo
      </h2>

      <div className="flex flex-col gap-4 md:grid md:grid-cols-2 lg:grid-cols-4">
        {FUNCIONALIDADES.map(({ icon, titulo, descricao }) => {
          const Icon = icon

          return (
            <Card key={titulo} className="flex flex-col gap-2">
              <span
                className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-background text-primary"
                aria-hidden="true"
              >
                <Icon size={22} />
              </span>

              <h3 className="font-display font-semibold text-md">
                {titulo}
              </h3>

              <p className="text-on-surface-muted text-sm leading-normal">
                {descricao}
              </p>
            </Card>
          )
        })}
      </div>
    </section>
  )
}

export { LandingFeatures }
