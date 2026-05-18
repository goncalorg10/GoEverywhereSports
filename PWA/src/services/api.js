const API_URL = 'http://localhost:1337/api'
const STRAPI_URL = 'http://localhost:1337'

export function getToken() {
  return localStorage.getItem('pwa_jwt')
}

export function mediaUrl(path) {
  if (!path) return null
  return path.startsWith('http') ? path : `${STRAPI_URL}${path}`
}

async function apiFetch(endpoint, options = {}) {
  const token = getToken()
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  }
  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers })
  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    throw new Error(error?.error?.message || `Erro ${res.status}`)
  }
  return res.json()
}

// ── Auth ──────────────────────────────────────────────────
export const authService = {
  login: async (identifier, password) => {
    // Sem token no header — utilizador ainda não está autenticado
    const res = await fetch(`${API_URL}/auth/local`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifier, password })
    })
    if (!res.ok) {
      const error = await res.json().catch(() => ({}))
      throw new Error(error?.error?.message || `Erro ${res.status}`)
    }
    return res.json()
  },

  me: () => apiFetch('/users/me?populate[role]=true')
}

// ── Courier Profile ────────────────────────────────────────
export const courierService = {
  getMyProfile: () =>
    apiFetch(`/courier-profiles?populate[user][fields][0]=id&populate[user][fields][1]=username&populate[user][fields][2]=email&populate[avatar][fields][0]=url&populate[avatar][fields][1]=formats`),

  updateProfile: (documentId, data) =>
    apiFetch(`/courier-profiles/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data })
    }),

  updateLocation: (documentId, latitude, longitude) =>
    apiFetch(`/courier-profiles/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { latitude, longitude } })
    }),

  updateStatus: (documentId, courierStatus) =>
    apiFetch(`/courier-profiles/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { courierStatus } })
    })
}

// ── Orders ────────────────────────────────────────────────
const ORDER_ACTIVE_STATUSES = ['atribuido', 'em_recolha', 'em_transito']

export const orderService = {
  getActive: () =>
    apiFetch(
      '/orders?' +
      ORDER_ACTIVE_STATUSES.map((s, i) => `filters[orderStatus][$in][${i}]=${s}`).join('&')
    ),

  getHistory: () =>
    apiFetch(
      '/orders?filters[orderStatus][$in][0]=entregue' +
      '&sort[0]=updatedAt:desc&pagination[pageSize]=30'
    ),

  getOne: (documentId) =>
    apiFetch(`/orders/${documentId}`),

  updateStatus: (documentId, orderStatus, extra = {}) =>
    apiFetch(`/orders/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { orderStatus, ...extra } })
    }),

  rejectOrder: (documentId) =>
    apiFetch(`/orders/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { orderStatus: 'confirmado' } })
    })
}
