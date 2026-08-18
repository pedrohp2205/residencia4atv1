import { Modal } from './Modal'

interface ConfirmDialogProps {
  title: string
  message: string
  loading: boolean
  error: string | null
  onCancel: () => void
  onConfirm: () => void
}

export function ConfirmDialog({
  title,
  message,
  loading,
  error,
  onCancel,
  onConfirm,
}: ConfirmDialogProps) {
  return (
    <Modal title={title} onClose={onCancel}>
      <p className="confirm-message">{message}</p>

      {error && <p className="form-error">{error}</p>}

      <footer className="modal-footer">
        <button type="button" className="button ghost" onClick={onCancel} disabled={loading}>
          Cancelar
        </button>
        <button type="button" className="button danger" onClick={onConfirm} disabled={loading}>
          {loading ? 'Excluindo...' : 'Excluir'}
        </button>
      </footer>
    </Modal>
  )
}
