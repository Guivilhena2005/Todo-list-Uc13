import { AlelertTriangle, Calendar, ClipboardList, Search, SearchX } from 'lucide-react'

import { EmptyState } from './EmptyState'
import {TaskCard } from './TaskCard'

function TaskList({ tasks , temFiltroAtivo, onAlterada}) {
    if (tasks.length === 0) {
        return temFiltroAtivo ? (
            <EmptyState
            icon={SearchX}
            title="Nenhuma tarefa encontrada"
            description= " Tente ajustar a busca ou os filtros."
            />
        ) : (
            <EmptyState
            icon={ClipboardList}
            title="Nenhuma  tarefa encontrada"
            description="Adcione a primeira tarefa no formulario acima"
            />
        )
    }
    return (
        <div className="flex flex-col gap-3">
            {tasks.map((task) => (
                <TaskCard key= {task.id} task={task} onAlterada= {onAlterada} />
            ))}
        </div>
    )
}

export { TaskList }