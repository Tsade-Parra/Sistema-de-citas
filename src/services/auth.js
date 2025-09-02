const STORAGE_KEY = 'citas_user'

// Usuarios “de prueba”
const mockUsers = [
  { id: '1', username: 'admin', password: 'admin123', name: 'Admin', role: 'admin' },
  { id: '2', username: 'brenda', password: 'brenda123', name: 'Brenda Parra', role: 'patient' }
]

export function login(username, password) {
  const found = mockUsers.find(u => u.username === username && u.password === password)
  if (!found) return null
  localStorage.setItem(STORAGE_KEY, JSON.stringify(found))
  return found
}

export function logout() {
  localStorage.removeItem(STORAGE_KEY)
}

export function getCurrentUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}
