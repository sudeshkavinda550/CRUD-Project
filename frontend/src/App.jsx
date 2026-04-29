import { useState, useEffect, useCallback } from 'react'
import { getUsers, createUser, updateUser, deleteUser } from './services/userService'
import UserCard      from './components/UserCard'
import UserModal     from './components/UserModal'
import ConfirmDialog from './components/ConfirmDialog'
import Toast         from './components/Toast'
import './styles/App.css'

export default function App() {
  const [users,         setUsers]         = useState([])
  const [loading,       setLoading]       = useState(true)
  const [search,        setSearch]        = useState('')
  const [modalOpen,     setModalOpen]     = useState(false)
  const [editUser,      setEditUser]      = useState(null)
  const [deleteTarget,  setDeleteTarget]  = useState(null)
  const [toast,         setToast]         = useState(null)

  // ── Data fetching ─────────────────────────────────────────

  const fetchUsers = useCallback(async () => {
    setLoading(true)
    try {
      const res = await getUsers()
      setUsers(res.data ?? [])
    } catch {
      notify('Failed to load users. Is the Go backend running?', 'error')
      setUsers([])
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchUsers()
  }, [fetchUsers])

  // ── Notifications ─────────────────────────────────────────

  const notify = (message, type = 'success') => {
    setToast({ message, type })
  }

  // ── CRUD operations ───────────────────────────────────────

  const handleCreate = async (payload) => {
    await createUser(payload)
    notify('User created successfully.')
    fetchUsers()
  }

  const handleUpdate = async (payload) => {
    await updateUser(editUser.ID ?? editUser.id, payload)
    notify('User updated.', 'info')
    fetchUsers()
  }

  const handleDelete = async () => {
    if (!deleteTarget) return
    try {
      await deleteUser(deleteTarget.id)
      notify(`${deleteTarget.name} has been removed.`, 'error')
      fetchUsers()
    } catch {
      notify('Failed to delete user.', 'error')
    } finally {
      setDeleteTarget(null)
    }
  }

  // ── Derived state ─────────────────────────────────────────

  const filteredUsers = users.filter(
    (u) =>
      u.name?.toLowerCase().includes(search.toLowerCase()) ||
      u.email?.toLowerCase().includes(search.toLowerCase()),
  )

  const openCreate = () => {
    setEditUser(null)
    setModalOpen(true)
  }

  const openEdit = (user) => {
    setEditUser(user)
    setModalOpen(true)
  }

  // ── Render ────────────────────────────────────────────────

  return (
    <div className="app">

      {/* Header */}
      <header className="header">
        <div className="header__brand">
          <h1 className="header__title">User Manager</h1>
        </div>

        <div className="header__actions">
          <div className="status-badge">
            <div className={`status-dot ${loading ? 'status-dot--loading' : 'status-dot--active'}`} />
            <span>{loading ? 'Loading' : `${users.length} user${users.length !== 1 ? 's' : ''}`}</span>
          </div>

          <button className="btn btn--secondary" onClick={fetchUsers}>
            Refresh
          </button>

          <button className="btn btn--primary" onClick={openCreate}>
            Add user
          </button>

        </div>
      </header>

      {/* Main */}
      <main className="main">

        {/* Toolbar */}
        <div className="toolbar">
          <input
            className="search-input"
            type="search"
            placeholder="Search by name or email..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {!loading && (
            <span className="result-count">
              {filteredUsers.length} result{filteredUsers.length !== 1 ? 's' : ''}
            </span>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="spinner-wrap">
            <div className="spinner" />
            <span className="spinner-text">Connecting to API...</span>
          </div>
        )}

        {/* Empty state */}
        {!loading && filteredUsers.length === 0 && (
          <div className="empty-state">
            <div className="empty-state__line" />
            <p className="empty-state__title">
              {search ? 'No matching users' : 'No users yet'}
            </p>
            <p className="empty-state__text">
              {search
                ? 'Try a different search term.'
                : 'Create your first user to get started.'}
            </p>
            {!search && (
              <button className="btn btn--primary-dark" onClick={openCreate}>
                Add user
              </button>
            )}
          </div>
        )}

        {/* User grid */}
        {!loading && filteredUsers.length > 0 && (
          <div className="user-grid">
            {filteredUsers.map((user) => (
              <UserCard
                key={user.ID ?? user.id}
                user={user}
                onEdit={openEdit}
                onDelete={(id, name) => setDeleteTarget({ id, name })}
              />
            ))}
          </div>
        )}

      </main>

      {/* Create / Edit modal */}
      {modalOpen && (
        <UserModal
          user={editUser}
          onClose={() => setModalOpen(false)}
          onSave={editUser ? handleUpdate : handleCreate}
        />
      )}

      {/* Delete confirmation */}
      {deleteTarget && (
        <ConfirmDialog
          name={deleteTarget.name}
          onConfirm={handleDelete}
          onCancel={() => setDeleteTarget(null)}
        />
      )}

      {/* Toast notification */}
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}

    </div>
  )
}