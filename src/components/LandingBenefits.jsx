
import { Check } from 'lucide-react'

import { Card } from './Card'

const BENEFICIOS = [
  'Nunca mais esqueça um prazo importante',
  'Foque primeiro no que tem prioridade alta',
  'Veja sua produtividade evoluir com dados reais',
  'Simples desde o primeiro uso, sem curva de aprendizado',
]

function LandingBenefits() {
  return (
    <section className="max-w-narrow mx-auto px-4 py-8">
      <Card className="flex flex-col gap-4">
        <h2 className="font-display font-bold text-lg text-center">
          Por que usar o ToDo List
        </h2>

        <ul className="flex flex-col gap-3">
          {BENEFICIOS.map((beneficio) => (
            <li
              key={beneficio}
              className="flex items-center gap-3 text-on-surface"
            >
              <span
                className="shrink-0 inline-flex items-center justify-center w-6 h-6 rounded-full bg-success text-on-surface"
                aria-hidden="true"
              >
                <Check size={14} strokeWidth={3} />
              </span>

              {beneficio}
            </li>
          ))}
        </ul>
      </Card>
    </section>
  )
}

export { LandingBenefits }
