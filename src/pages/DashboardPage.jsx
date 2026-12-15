
import { Link, useNavigate } from 'react-router-dom'

import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { useAuth } from '../context/AuthContext'

function DashboardPage() {
  const { usuario, carregando, logout } = useAuth()
  const navigate = useNavigate()

  if (carregando) {
    return <p className="flex-1 text-center text-on-surface-muted p-6">Carregando...</p>
  }

  if (!usuario) {
    return (
      <div className="flex-1 flex items-center justify-center px-4">
        <Card className="max-w-narrow text-center flex flex-col items-center gap-3">
          <h1 className="text-lg font-semibold">Você não está logado</h1>
          <Link to="/login" className="text-primary-pressed hover:text-primary">
            Entrar
          </Link>
        </Card>
      </div>
    )
  }

  const primeiroNome = usuario.nome.split(' ')[0]

  function sair() {
    logout()
    navigate('/login')
  }

  return (
    <div className="flex-1 flex items-center justify-center px-4 py-6">
      <Card className="w-full max-w-narrow flex flex-col items-center gap-4 text-center">
        <h1 className="font-display font-bold text-xl">Olá, {primeiroNome}!</h1>
        <p className="text-on-surface-muted">
          Você entrou como <strong>{usuario.email}</strong>. Recarregue a página: a sessão
          continua.
        </p>
        <Button variant="secondary" onClick={sair}>
          Sair
        </Button>
      </Card>
    </div>
  )
}

export { DashboardPage }
