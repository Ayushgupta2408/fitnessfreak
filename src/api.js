const BASE = import.meta.env.VITE_API_URL || '/api'

export async function post(path, body) {
  let res
  try {
    res = await fetch(BASE + path, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      credentials: 'include', // backend should set an httpOnly cookie
      body: JSON.stringify(body)
    })
  } catch {
    throw new Error('Cannot reach the server. Please try again later.')
  }
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.message || 'The service is not available yet.')
  return data
}
