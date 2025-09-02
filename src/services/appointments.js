const KEY = 'appointments'

function readAll() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || []
  } catch {
    return []
  }
}

function writeAll(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export function listAll() {
  return readAll().sort((a, b) => (a.dateTime > b.dateTime ? 1 : -1))
}

export function listByPatientName(name) {
  return listAll().filter(a => a.patientName === name)
}

export function create({ patientName, doctor, date, time, symptoms }) {
  const id = crypto.randomUUID ? crypto.randomUUID() : String(Date.now())
  const dateTime = `${date}T${time}`
  const appt = {
    id,
    patientName,
    doctor,
    date,
    time,
    dateTime,
    symptoms,
    status: 'scheduled' // scheduled | attended | canceled
  }
  const all = readAll()
  all.push(appt)
  writeAll(all)
  return appt
}

export function setStatus(id, status) {
  const all = readAll()
  const idx = all.findIndex(a => a.id === id)
  if (idx >= 0) {
    all[idx].status = status
    writeAll(all)
    return all[idx]
  }
  return null
}

export function remove(id) {
  const all = readAll().filter(a => a.id !== id)
  writeAll(all)
}

export function seedIfEmpty() {
  const current = readAll()
  if (current.length > 0) return
  const sample = [
    {
      id: 's1',
      patientName: 'Brenda Parra',
      doctor: 'Dra. García',
      date: '2025-09-03',
      time: '10:30',
      dateTime: '2025-09-03T10:30',
      symptoms: 'Molestia en muela',
      status: 'scheduled'
    },
    {
      id: 's2',
      patientName: 'Ana Torres',
      doctor: 'Dr. López',
      date: '2025-09-05',
      time: '12:00',
      dateTime: '2025-09-05T12:00',
      symptoms: 'Limpieza',
      status: 'attended'
    }
  ]
  writeAll(sample)
}
