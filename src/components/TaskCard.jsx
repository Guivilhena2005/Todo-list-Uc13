
import { AlertTriangle, Calendar, Pencil, Trash2 } from 'lucide-react'
import { useState } from 'react'

import { taskService } from '../services/taskService'
import { estaAtrasada, formatarPrazo } from '../utils/tasks'
import { Button } from './Button'
import { Modal } from './Modal'
import { PriorityBadge } from './PriorityBadge'
import { TaskForm } from './TaskForm'

function TaskCard({ task, onAlterada }) {
  const [editando, setEditando] = useState(false)
  const [confirmandoExclusao, setConfirmandoExclusao] = useState(false)
  const [alternando, setAlternando] = useState(false)
  const [excluindo, setExcluindo] = useState(false)
  const [erro, setErro] = useState(null)

  const concluida = task.status === 'concluida'
  const atrasada = estaAtrasada(task)

  async function aoAlternarStatus() {
    setErro(null)
    setAlternando(true)

    try {
      await taskService.atualizar(task.id, {
        status: concluida ? 'pendente' : 'concluida',
      })

      onAlterada()
    } catch (e) {
      setErro(e.message)
    } finally {
      setAlternando(false)
    }
  }

  async function aoConfirmarExclusao() {
    setErro(null)
    setExcluindo(true)

    try {
      await taskService.remover(task.id)
      setConfirmandoExclusao(false)
      onAlterada()
    } catch (e) {
      setErro(e.message)
    } finally {
      setExcluindo(false)
    }
  }

  return (
    <div
      className={`bg-surface border border-outline rounded-lg shadow-lg p-4 ${concluida ? 'opacity-60' : ''}`}
    >
      <div className="flex items-center gap-4">
        <input
          type="checkbox"
          checked={concluida}
          onChange={aoAlternarStatus}
          disabled={alternando}
          aria-label={concluida ? 'Reabrir tarefa' : 'Concluir tarefa'}
          className="shrink-0 w-5 h-5 accent-primary"
        />

        <div className="flex-1 min-w-0 flex flex-col gap-2">
          <span
            className={`text-md font-medium break-words ${concluida ? 'line-through text-on-surface-muted' : 'text-on-surface'}`}
          >
            {task.titulo}
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <PriorityBadge prioridade={task.prioridade} />

            {task.prazo ? (
              <span
                className={`inline-flex items-center gap-1 text-xs ${atrasada ? 'text-danger font-semibold' : 'text-on-surface-muted'}`}
              >
                {atrasada ? (
                  <AlertTriangle size={14} className="shrink-0" aria-hidden="true" />
                ) : (
                  <Calendar size={14} className="shrink-0" aria-hidden="true" />
                )}

                {formatarPrazo(task.prazo)}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex gap-1 shrink-0">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setEditando(true)}
            aria-label="Editar tarefa"
          >
            <Pencil size={16} aria-hidden="true" />
          </Button>

          <Button
            variant="ghost"
            size="sm"
            onClick={() => setConfirmandoExclusao(true)}
            aria-label="Excluir tarefa"
          >
            <Trash2 size={16} aria-hidden="true" />
          </Button>
        </div>
      </div>

      {erro ? (
        <p role="alert" className="text-danger text-sm mt-2">
          {erro}
        </p>
      ) : null}

      <Modal
        open={editando}
        onClose={() => setEditando(false)}
        title="Editar tarefa"
      >
        <TaskForm
          tarefaEmEdicao={task}
          aoSalvar={() => {
            setEditando(false)
            onAlterada()
          }}
          aoCancelar={() => setEditando(false)}
        />
      </Modal>

      <Modal
        open={confirmandoExclusao}
        onClose={() => setConfirmandoExclusao(false)}
        title="Excluir tarefa"
      >
        <p className="text-on-surface-muted">
          Tem certeza que deseja excluir <strong>{task.titulo}</strong>? Essa ação não pode ser desfeita.
        </p>

        <div className="flex justify-end gap-3">
          <Button
            variant="ghost"
            onClick={() => setConfirmandoExclusao(false)}
          >
            Cancelar
          </Button>

          <Button
            variant="danger"
            onClick={aoConfirmarExclusao}
            disabled={excluindo}
          >
            {excluindo ? 'Excluindo...' : 'Excluir'}
          </Button>
        </div>
      </Modal>
    </div>
  )
}

export { TaskCard }
