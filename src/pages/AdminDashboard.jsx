import { useEffect, useMemo, useState } from 'react'
import { listAll, setStatus, seedIfEmpty } from '../services/appointments.js'
import AppointmentTable from '../components/AppointmentTable.jsx'

export default function AdminDashboard() {
  const [all, setAll] = useState([])
  const [filters, setFilters] = useState({ doctor: '', patient: '' })

  useEffect(() => {
    seedIfEmpty()
    setAll(listAll())
  }, [])

  const data = useMemo(() => {
    return all.filter(a =>
      (filters.doctor ? a.doctor.toLowerCase().includes(filters.doctor.toLowerCase()) : true) &&
      (filters.patient ? a.patientName.toLowerCase().includes(filters.patient.toLowerCase()) : true)
    )
  }, [all, filters])

  const markAttended = (id) => {
    setStatus(id, 'attended')
    setAll(listAll())
  }

  const cancel = (id) => {
    setStatus(id, 'canceled')
    setAll(listAll())
  }

  return (
    <div className="container">
      <h2>Panel de administración</h2>
      <div className="card row">
        <input placeholder="Filtrar por doctor" value={filters.doctor}
               onChange={e => setFilters(f => ({...f, doctor: e.target.value}))}/>
        <input placeholder="Filtrar por paciente" value={filters.patient}
               onChange={e => setFilters(f => ({...f, patient: e.target.value}))}/>
      </div>

      <AppointmentTable
        items={data}
        canMark
        canCancel
        onMark={(_, __) => markAttended(_)}
        onCancel={cancel}
      />
    </div>
  )
}
