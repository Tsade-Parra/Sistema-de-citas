import { Navigate } from 'react-router-dom'
import { getCurrentUser } from '../services/auth.js'

export default function ProtectedRoute({ children, role }) {
  const user = getCurrentUser()
  if (!user) return <Navigate to="/login" replace />
  if (role && user.role !== role) {
    return <Navigate to={user.role === 'admin' ? '/admin' : '/paciente'} replace />
  }
  return children
}
