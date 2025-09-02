import { useState } from 'react'
import { login, getCurrentUser } from '../services/auth.js'
import { Navigate, useNavigate } from 'react-router-dom'

export default function Login() {
  const existing = getCurrentUser()
  const navigate = useNavigate()
  const [form, setForm] = useState({ username: '', password: '' })
  const [error, setError] = useState('')

  if (existing) {
    return <Navigate to={existing.role === 'admin' ? '/admin' : '/paciente'} />
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    const user = login(form.username.trim(), form.password)
    if (!user) {
      setError('Credenciales inválidas')
      return
    }
    navigate(user.role === 'admin' ? '/admin' : '/paciente')
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth: 420, margin: '40px auto'}}>
        <h2>Iniciar sesión</h2>
        <p>Usuarios de prueba:</p>
        <ul>
          <li><code>admin / admin123</code> (admin)</li>
          <li><code>brenda / brenda123</code> (paciente)</li>
        </ul>
        <form onSubmit={onSubmit} className="row">
          <input
            name="username"
            placeholder="Usuario"
            value={form.username}
            onChange={onChange}
            autoComplete="username"
          />
          <input
            type="password"
            name="password"
            placeholder="Contraseña"
            value={form.password}
            onChange={onChange}
            autoComplete="current-password"
          />
          {error && <div className="badge warn">{error}</div>}
          <button className="btn primary" type="submit">Entrar</button>
        </form>
      </div>
    </div>
  )
}
