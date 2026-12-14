
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { usuarioService } from '../services/usuarioService'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'

function LoginForm() {
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function aoSubmeter(event) {
    event.preventDefault()
    setErro('')
    setMensagem('')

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
      const usuario = await usuarioService.verificarCredenciais(email, senha)

      if (!usuario) {
        setErro('E-mail ou senha incorretos.')
        return
      }

      setMensagem(`Bem-vindo, ${usuario.nome}!`)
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

        {mensagem && (
          <p role="status" className="text-on-surface text-sm font-semibold">
            {mensagem}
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
