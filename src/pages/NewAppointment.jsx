import { useState } from 'react'
import { create } from '../services/appointments.js'
import { getCurrentUser } from '../services/auth.js'
import { useNavigate } from 'react-router-dom'

const doctors = ['Dra. García', 'Dr. López', 'Dra. Martínez']

export default function NewAppointment() {
  const user = getCurrentUser()
  const nav = useNavigate()
  const [form, setForm] = useState({
    date: '', time: '', doctor: doctors[0], symptoms: ''
  })
  const [error, setError] = useState('')

  const onChange = (e) => {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  const onSubmit = (e) => {
    e.preventDefault()
    if (!form.date || !form.time || !form.doctor) {
      setError('Completa la fecha, hora y doctor.')
      return
    }
    create({
      patientName: user.name,
      doctor: form.doctor,
      date: form.date,
      time: form.time,
      symptoms: form.symptoms.trim()
    })
    nav('/paciente')
  }

  return (
    <div className="container">
      <div className="card" style={{maxWidth: 640, margin: '0 auto'}}>
        <h2>Nueva cita</h2>
        <form className="row" onSubmit={onSubmit}>
          <label>Fecha</label>
          <input type="date" name="date" value={form.date} onChange={onChange} />
          <label>Hora</label>
          <input type="time" name="time" value={form.time} onChange={onChange} />
          <label>Doctor</label>
          <select name="doctor" value={form.doctor} onChange={onChange}>
            {doctors.map(d => <option key={d} value={d}>{d}</option>)}
          </select>
          <label>Síntomas</label>
          <textarea name="symptoms" rows="4" value={form.symptoms} onChange={onChange} placeholder="Describe brevemente los síntomas..." />
          {error && <div className="badge warn">{error}</div>}
          <button className="btn primary" type="submit">Agendar</button>
        </form>
      </div>
    </div>
  )
}
