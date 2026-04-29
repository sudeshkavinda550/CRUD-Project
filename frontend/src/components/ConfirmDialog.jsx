import '../styles/ConfirmDialog.css'
import '../styles/App.css'

/**
 * ConfirmDialog — modal dialog to confirm a destructive action.
 *
 * Props:
 *   name      {string}   — name of the entity being deleted
 *   onConfirm {function} — called when the user confirms deletion
 *   onCancel  {function} — called when the user cancels
 */
export default function ConfirmDialog({ name, onConfirm, onCancel }) {
  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="confirm-dialog" onClick={(e) => e.stopPropagation()}>
        <h3 className="confirm-dialog__title">Delete user?</h3>
        <p className="confirm-dialog__message">
          This will permanently remove{' '}
          <span className="confirm-dialog__name">{name}</span> from the
          database. This action cannot be undone.
        </p>
        <div className="confirm-dialog__actions">
          <button className="btn btn--secondary-light" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn btn--danger" onClick={onConfirm}>
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}