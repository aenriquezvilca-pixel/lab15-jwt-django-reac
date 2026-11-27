import { useState } from 'react'
import axios from 'axios'
import { useNavigate, Navigate } from 'react-router-dom'

export default function Login() {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)
  const navigate = useNavigate()

  // Si ya hay sesión iniciada, ir directo al catálogo
  if (localStorage.getItem('access')) {
    return <Navigate to="/home" replace />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setCargando(true)
    try {
      // Se solicita el token JWT al backend de Django
      const res = await axios.post('http://127.0.0.1:8000/api/token/', {
        username,
        password,
      })
      // Se guarda el token al iniciar sesión
      localStorage.setItem('access', res.data.access)
      localStorage.setItem('refresh', res.data.refresh)
      localStorage.setItem('usuario', username)
      navigate('/home')
    } catch (err) {
      setError('Usuario o contraseña incorrectos')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="login-page">
      <span className="floating f1">🍰</span>
      <span className="floating f2">🧁</span>
      <span className="floating f3">🎂</span>
      <span className="floating f4">🍓</span>
      <span className="floating f5">🍩</span>

      <div className="login-card">
        <div className="logo">🎂</div>
        <h1>Dulce Capricho</h1>
        <p className="subtitle">Pastelería artesanal · Inicia sesión para ver nuestros pasteles</p>

        <form onSubmit={handleSubmit}>
          <label>Usuario</label>
          <input
            placeholder="Ingresa tu usuario"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
          <label>Contraseña</label>
          <input
            type="password"
            placeholder="Ingresa tu contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <button type="submit" disabled={cargando}>
            {cargando ? 'Ingresando...' : 'Ingresar 🍰'}
          </button>
          {error && <p className="error">{error}</p>}
        </form>
      </div>
    </div>
  )
}
