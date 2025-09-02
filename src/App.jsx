import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar.jsx'
import Login from './pages/Login.jsx'
import AdminDashboard from './pages/AdminDashboard.jsx'
import PatientDashboard from './pages/PatientDashboard.jsx'
import NewAppointment from './pages/NewAppointment.jsx'
import ProtectedRoute from './routes/ProtectedRoute.jsx'
import { getCurrentUser } from './services/auth.js'

export default function App() {
  const user = getCurrentUser() // lee el usuario actual

  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          {/* Ruta raíz */}
          <Route
            path="/"
            element={
              user
                ? user.role === 'admin'
                  ? <Navigate to="/admin" />
                  : <Navigate to="/paciente" />
                : <Navigate to="/login" />
            }
          />

          {/* Login */}
          <Route path="/login" element={<Login />} />

          {/* Admin Dashboard */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute role="admin">
                <AdminDashboard />
              </ProtectedRoute>
            }
          />

          {/* Patient Dashboard */}
          <Route
            path="/paciente"
            element={
              <ProtectedRoute role="patient">
                <PatientDashboard />
              </ProtectedRoute>
            }
          />

          {/* Nueva cita */}
          <Route
            path="/citas/nueva"
            element={
              <ProtectedRoute role="patient">
                <NewAppointment />
              </ProtectedRoute>
            }
          />

          {/* Cualquier otra ruta */}
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </div>
    </>
  )
}
