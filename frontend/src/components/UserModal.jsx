import { useState, useEffect } from 'react'
import '../styles/UserModal.css'
import '../styles/App.css'

/**
 * UserModal — modal form for creating or editing a user.
 *
 * Props:
 *   user    {object|null} — null triggers create mode; an object triggers edit mode
 *   onClose {function}   — called to dismiss the modal
 *   onSave  {function}   — called with form payload; must return a Promise
 */
export default function UserModal({ user, onClose, onSave }) {
  const [form, setForm]       = useState({ name: '', email: '', age: '' })
  const [errors, setErrors]   = useState({})
  const [loading, setLoading] = useState(false)

  // Pre-fill the form when editing an existing user.
  useEffect(() => {
    if (user) {
      setForm({
        name:  user.name  ?? '',
        email: user.email ?? '',
        age:   String(user.Age ?? user.age ?? ''),
      })
    }
  }, [user])

  const validate = () => {
    const e = {}
    if (!form.name.trim())  e.name  = 'Name is required.'
    if (!form.email.trim()) e.email = 'Email is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email address.'
    if (form.age && Number.isNaN(Number(form.age))) e.age = 'Age must be a number.'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (field) => (e) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    try {
      await onSave({ ...form, age: Number(form.age) || 0 })
      onClose()
    } catch (err) {
      setErrors({ submit: err.response?.data?.error ?? 'Something went wrong. Please try again.' })
    } finally {
      setLoading(false)
    }
  }

  const isEdit = Boolean(user)

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>

        {/* Header */}
        <div className="modal__header">
          <h2 className="modal__title">
            {isEdit ? 'Edit user' : 'Add new user'}
          </h2>
          <p className="modal__subtitle">
            {isEdit
              ? 'Update the fields you want to change.'
              : 'Fill in the details to create a new user.'}
          </p>
        </div>

        {/* Submit error */}
        {errors.submit && (
          <div className="form-error-banner">{errors.submit}</div>
        )}

        {/* Name field */}
        <div className="form-field">
          <label className="form-label">Name</label>
          <input
            className={`form-input${errors.name ? ' form-input--error' : ''}`}
            type="text"
            placeholder="John Doe"
            value={form.name}
            onChange={handleChange('name')}
          />
          {errors.name && <p className="form-error">{errors.name}</p>}
        </div>

        {/* Email field */}
        <div className="form-field">
          <label className="form-label">Email</label>
          <input
            className={`form-input${errors.email ? ' form-input--error' : ''}`}
            type="email"
            placeholder="john@example.com"
            value={form.email}
            onChange={handleChange('email')}
          />
          {errors.email && <p className="form-error">{errors.email}</p>}
        </div>

        {/* Age field */}
        <div className="form-field">
          <label className="form-label">Age</label>
          <input
            className={`form-input${errors.age ? ' form-input--error' : ''}`}
            type="number"
            placeholder="25"
            value={form.age}
            onChange={handleChange('age')}
          />
          {errors.age && <p className="form-error">{errors.age}</p>}
        </div>

        {/* Actions */}
        <div className="modal__actions">
          <button className="btn btn--secondary-light" onClick={onClose}>
            Cancel
          </button>
          <button
            className="btn btn--primary-dark"
            onClick={handleSubmit}
            disabled={loading}
          >
            {loading ? 'Saving...' : isEdit ? 'Update user' : 'Create user'}
          </button>
        </div>

      </div>
    </div>
  )
}