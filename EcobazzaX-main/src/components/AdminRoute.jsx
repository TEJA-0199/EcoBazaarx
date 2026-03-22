import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../hooks/useApp'

export function AdminRoute({ children }) {
  const { state } = useApp()
  const location = useLocation()

  if (!state.auth.token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  const role = state.auth.user?.role || 'user'
  if (role !== 'admin') {
    return <Navigate to="/" replace />
  }

  return children
}

