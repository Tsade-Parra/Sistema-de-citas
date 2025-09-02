import { Link, useLocation, useNavigate } from 'react-router-dom'
import { getCurrentUser, logout } from '../services/auth.js'
import { useState, useEffect } from 'react'

export default function Navbar() {
  const [user, setUser] = useState(getCurrentUser())
  const nav = useNavigate()
  const loc = useLocation()

  // Actualiza usuario cuando cambias de ruta (después de login)
  useEffect(() => {
    setUser(getCurrentUser())
  }, [loc.pathname])

  const handleLogout = () => {
    logout()
    setUser(null) // borra usuario en estado
    nav('/login')
  }

  return (
    <div className="nav">
      <div className="container wrap">
        <div><strong>Sistema de Citas</strong></div>
        <div className="links">
          {!user && <Link to="/login" className="btn">Login</Link>}

          {user?.role === 'patient' && (
            <>
              <Link to="/paciente" className="btn">Mis citas</Link>
              <Link to="/citas/nueva" className="btn primary">Nueva cita</Link>
            </>
          )}

          {user?.role === 'admin' && (
            <Link to="/admin" className="btn">Panel admin</Link>
          )}

          {user && (
            <>
              <span className="badge muted">{user.name} · {user.role}</span>
              <button className="btn" onClick={handleLogout}>
                Cerrar sesión
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
