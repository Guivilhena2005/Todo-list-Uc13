
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import { useAuth } from '../context/AuthContext'

function LoginForm() {
  const navigate = useNavigate()
  const { login } = useAuth()
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function aoSubmeter(event) {
    event.preventDefault()
    setErro('')

    if (!email) {
      setErro('Informe seu e-mail')
      return
    }

    if (!senha) {
      setErro('Informe sua senha')
      return
    }

    setEnviando(true)

    try {
      const usuario = await login(email, senha)

      if (!usuario) {
        setErro('E-mail ou senha incorretos.')
        return
      }

      navigate('/dashboard')
    } catch (e) {
      setErro(e.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Card className="w-full max-w-[380px] flex flex-col gap-5">
      <h1 className="font-display font-bold text-xl text-center">
        Entrar
      </h1>

      <form onSubmit={aoSubmeter} className="flex flex-col gap-4" noValidate>
        <Input
          label="E-mail"
          id="email"
          type="email"
          placeholder="voce@exemplo.com"
          autoComplete="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
        />

        <Input
          label="Senha"
          id="senha"
          type="password"
          placeholder="••••••••"
          autoComplete="current-password"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
        />

        {erro && (
          <p role="alert" className="text-danger text-sm">
            {erro}
          </p>
        )}

        <Button type="submit" variant="primary" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </Button>
      </form>

      <p className="text-center text-sm text-on-surface-muted">
        Não tem conta?{' '}
        <Link to="/cadastro" className="text-primary-pressed hover:text-primary">
          Cadastre-se
        </Link>
      </p>
    </Card>
  )
}

export { LoginForm }
