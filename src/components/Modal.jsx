
import { X } from 'lucide-react'
import { useEffect, useId , useRef } from 'react'
import { createPortal } from 'react-dom'

function Modal({ open, onClose, title, children }) {
  const titleId = useId()
  const dialoRef = useRef(null)
  const previouslyFocusedRef = useRef(null)
  useEffect(() => {
    if (!open) return
    previouslyFocusedRef.current = document.activeElement
    dialoRef.current?.focus()
    function aoTeclar(evento) {
      if (evento.key === 'Escape') onClose()
    }

    document.addEventListener('keydown', aoTeclar)

    return () => {
      document.removeEventListener('keydown', aoTeclar)
      previouslyFocusedRef.current?.focus?.()
    }
  }, [open, onClose])

  if (!open) return null

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/60 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        ref={dialoRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="w-full max-w-[420px] bg-surface-raised border border-outline rounded-lg shadow-lg p-6 flex flex-col gap-4"
        onClick={(evento) => evento.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <h2 id={titleId} className='font-display font-display font-bold text-md'>
            {title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label="Fechar"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-surface border border-outline text-on-surface cursor-pointer hover:bg-outline"
          >
            <X size={16} aria-hidden="true" />
          </button>
        </div>

        {children}
      </div>
    </div>,
    document.body
  )
}

export { Modal }
