
import {
  CheckSquare,
  Component,
  Lock,
  Palette,
  Route,
  Zap,
} from 'lucide-react'

import { Card } from '../components/Card'

const CONCEITOS = [
  {
    icon: Component,
    titulo: 'Componentização',
    descricao:
      'Componentes reutilizáveis — Button, Input, Card, Modal e outros, usados em todo o app.',
  },
  {
    icon: Zap,
    titulo: 'Hooks',
    descricao:
      'useState, useEffect e hooks customizados (useTasks e useAuth).',
  },
  {
    icon: Route,
    titulo: 'Roteamento',
    descricao:
      'React Router — rotas protegidas pra quem precisa estar logado.',
  },
  {
    icon: Lock,
    titulo: 'Autenticação',
    descricao:
      'Sessão via Context API — hoje simulada, pronta pra virar uma API de verdade.',
  },
  {
    icon: CheckSquare,
    titulo: 'Tarefas',
    descricao:
      'Prioridade, prazo, busca e filtros — organizar o que importa, não só listar.',
  },
  {
    icon: Palette,
    titulo: 'Tailwind CSS',
    descricao:
      'Estilos escritos direto no JSX, com cores e sombras vindas de design tokens.',
  },
]

function SobrePage() {
  return (
    <div className="w-full max-w-narrow mx-auto px-4 py-8 flex flex-col gap-6">
      <div className="text-center flex flex-col gap-2">
        <h1 className="font-display font-bold text-2xl">
          Sobre esta aplicação
        </h1>

        <p className="text-on-surface-muted text-lg">
          Conheça mais sobre o projeto
        </p>
      </div>

      <Card className="flex flex-col gap-6">
        <p className="text-on-surface-muted text-md leading-relaxed">
          Esta é uma aplicação de lista de tarefas (ToDo List) desenvolvida
          com React e Vite — cadastro e login, tarefas com prioridade e
          prazo e um painel de resumo. Foi criada com o objetivo de praticar
          conceitos fundamentais do React:
        </p>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {CONCEITOS.map(({ icon, titulo, descricao }) => {
            const Icon = icon

            return (
              <div
                key={titulo}
                className="bg-surface rounded-md p-4"
              >
                <span
                  className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-background text-primary mb-2"
                  aria-hidden="true"
                >
                  <Icon size={20} />
                </span>

                <h3 className="font-display font-semibold text-md mb-1">
                  {titulo}
                </h3>

                <p className="text-on-surface-muted text-sm">
                  {descricao}
                </p>
              </div>
            )
          })}
        </div>

        <div className="text-center p-6 bg-surface border border-outline rounded-md flex flex-col gap-2">
          <p className="text-on-surface-muted">
            Desenvolvido por{' '}
            <strong className="text-primary">
              Luiz Guilherme Vilhena Pereira
            </strong>
          </p>

          <p className="text-on-surface-muted">
            Como parte de um projeto de estudo em React
          </p>
        </div>
      </Card>
    </div>
  )
}

export { SobrePage }
