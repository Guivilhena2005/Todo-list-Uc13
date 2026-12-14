
import { useState } from 'react'
import { Link } from 'react-router-dom'

import { Button } from './Button'
import { Card } from './Card'
import { Input } from './Input'
import { TermosDeUsoModal } from './TermosDeUsoModal'
import { usuarioService } from '../services/usuarioService'

function CadastroForm() {
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmarSenha, setConfirmarSenha] = useState('')
  const [aceiteTermos, setAceiteTermos] = useState(false)
  const [erro, setErro] = useState('')
  const [mensagem, setMensagem] = useState('')
  const [termosAbertos, setTermosAbertos] = useState(false)

  const [enviando, setEnviando] = useState(false)
  async function aoSubmeter(event) {
    event.preventDefault()
    setErro('')
    setMensagem('')

    if (!nome) {
      setErro('Informe seu nome.')
      return
    }

    if (!email) {
      setErro('Informe seu e-mail.')
      return
    }

    if (!senha) {
      setErro('Informe sua senha.')
      return
    }

    if (senha.length < 6) {
      setErro('A senha precisa ter pelo menos 6 caracteres.')
      return
    }

    if (!confirmarSenha) {
      setErro('Confirme sua senha.')
      return
    }

    if (senha !== confirmarSenha) {
      setErro('As senhas não conferem.')
      return
    }

    if (!aceiteTermos) {
      setErro('É preciso aceitar os termos de uso.')
      return
    }

    setEnviando(true)
    try {
      const Novousuario = await usuarioService.criarUsuario(nome, email, senha)
      setMensagem(`Conta criada! Bem-vindo, ${Novousuario.nome}!`)
    } catch (e) {
      setErro(e.message)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <Card className="w-full max-w-[400px] flex flex-col gap-5">
      <h1 className="font-display font-bold text-xl text-center">
        Criar conta
      </h1>

      <form
        onSubmit={aoSubmeter}
        className="flex flex-col gap-4"
        noValidate
      >
        <Input
          label="Nome"
          id="nome"
          placeholder="Seu nome"
          autoComplete="name"
          value={nome}
          onChange={(event) => setNome(event.target.value)}
        />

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
          autoComplete="new-password"
          value={senha}
          onChange={(event) => setSenha(event.target.value)}
        />

        <Input
          label="Confirmar senha"
          id="confirmarSenha"
          type="password"
          placeholder="••••••••"
          autoComplete="new-password"
          value={confirmarSenha}
          onChange={(event) => setConfirmarSenha(event.target.value)}
        />

        <label className="flex items-start gap-2 text-sm text-on-surface-muted">
          <input
            type="checkbox"
            className="accent-primary w-4 h-4 shrink-0 mt-0.5"
            checked={aceiteTermos}
            onChange={(event) => setAceiteTermos(event.target.checked)}
          />

          <span>
            Ao continuar, você aceita os{' '}
            <button
              type="button"
              className="inline text-primary-pressed underline cursor-pointer hover:text-primary"
              onClick={() => setTermosAbertos(true)}
            >
              termos de uso
            </button>{' '}
            do ToDo List.
          </span>
        </label>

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
          {enviando ? 'Criando conta...' : 'Criar conta'}
        </Button>
      </form>

      <p className="text-center text-sm text-on-surface-muted">
        Já tem conta?{' '}
        <Link to="/login" className="text-primary-pressed hover:text-primary">
          Entrar
        </Link>
      </p>

      <TermosDeUsoModal
        open={termosAbertos}
        onClose={() => setTermosAbertos(false)}
      />
    </Card>
  )
}

export { CadastroForm }
