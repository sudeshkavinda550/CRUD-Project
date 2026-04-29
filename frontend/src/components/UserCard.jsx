import '../styles/UserCard.css'
import '../styles/App.css'

/**
 * UserCard — displays a single user record with edit and delete actions.
 *
 * Props:
 *   user     {object}   — user data returned from the API
 *   onEdit   {function} — called with the user object when Edit is clicked
 *   onDelete {function} — called with (id, name) when Delete is clicked
 */
export default function UserCard({ user, onEdit, onDelete }) {
  const id      = user.ID   ?? user.id
  const age     = user.Age  ?? user.age
  const initials = (user.name ?? '?')
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase()
    .slice(0, 2)

  return (
    <div className="user-card">

      {/* Header — avatar + name + email */}
      <div className="user-card__header">
        <div className="user-card__avatar">{initials}</div>
        <div className="user-card__info">
          <div className="user-card__name">{user.name}</div>
          <div className="user-card__email">{user.email}</div>
        </div>
      </div>

      <div className="user-card__divider" />

      {/* Metadata */}
      <div className="user-card__meta">
        <span className="user-card__meta-item">
          id <span>#{id}</span>
        </span>
        <span className="user-card__meta-item">
          age <span>{age || '—'}</span>
        </span>
      </div>

      {/* Actions */}
      <div className="user-card__actions">
        <button
          className="btn btn--secondary-light"
          onClick={() => onEdit(user)}
        >
          Edit
        </button>
        <button
          className="btn btn--outline-danger"
          onClick={() => onDelete(id, user.name)}
        >
          Delete
        </button>
      </div>

    </div>
  )
}