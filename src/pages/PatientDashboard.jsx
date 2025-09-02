import { useEffect, useState } from 'react'
import { getCurrentUser } from '../services/auth.js'
import { listByPatientName, setStatus, seedIfEmpty, listAll } from '../services/appointments.js'
import AppointmentTable from '../components/AppointmentTable.jsx'

export default function PatientDashboard() {
  const user = getCurrentUser()
  const [items, setItems] = useState([])

  useEffect(() => {
    seedIfEmpty()
    setItems(listByPatientName(user.name))
  }, [user.name])

  const cancel = (id) => {
    setStatus(id, 'canceled')
    // refrescamos con la lista del paciente
    setItems(listByPatientName(user.name))
  }

  return (
    <div className="container">
      <h2>Mis citas</h2>
      <div className="card" style={{marginBottom: 12}}>
        <p>Puedes <a href="/citas/nueva">agendar una nueva cita</a>.</p>
      </div>

      <AppointmentTable
        items={items}
        canCancel
        onCancel={cancel}
      />
    </div>
  )
}
