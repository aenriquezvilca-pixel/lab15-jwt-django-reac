import { Navigate } from 'react-router-dom'

// Si no hay token guardado, redirige al login
export default function PrivateRoute({ children }) {
  const token = localStorage.getItem('access')
  return token ? children : <Navigate to="/" replace />
}
