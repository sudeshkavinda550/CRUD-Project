import { useEffect } from 'react'
import '../styles/Toast.css'

/**
 * Toast — auto-dismissing notification banner.
 *
 * Props:
 *   message  {string}   — notification text
 *   type     {string}   — 'success' | 'error' | 'info'
 *   onClose  {function} — called after 3 seconds
 */
export default function Toast({ message, type = 'success', onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={`toast toast--${type}`}>
      {message}
    </div>
  )
}
