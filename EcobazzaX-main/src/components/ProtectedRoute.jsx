import { Navigate, useLocation } from 'react-router-dom'
import { useApp } from '../hooks/useApp'

export function ProtectedRoute({ children }) {
  const { state } = useApp()
  const location = useLocation()

  if (!state.auth.token) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }

  return children
}

