const API_BASE = 'http://localhost:5001'
const LS_SESSION = 'ecobazarx_session_v1'

export async function apiFetch(path, options = {}) {
  const url = `${API_BASE}${path}`
  const finalOptions = { ...options }
  const headers = { ...(options.headers || {}) }

  if (!headers['Content-Type'] && !(options.body instanceof FormData)) {
    headers['Content-Type'] = 'application/json'
  }

  try {
    const raw = localStorage.getItem(LS_SESSION)
    if (raw) {
      const session = JSON.parse(raw)
      if (session?.token) {
        headers.Authorization = `Bearer ${session.token}`
      }
    }
  } catch {}

  finalOptions.headers = headers

  const response = await fetch(url, finalOptions)

  if (response.status === 401) {
    localStorage.removeItem(LS_SESSION)
    window.dispatchEvent(new CustomEvent('ecobazarx:unauthorized'))
  }

  return response
}