const API_URL = 'http://localhost:1337/api'

function getToken() {
  return localStorage.getItem('bo_jwt')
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

const ORDER_POPULATE = 'populate[0]=store&populate[1]=user&populate[2]=deliveryAddress&populate[3]=items'

// ── Orders ────────────────────────────────────────────────
export const orderService = {
  getPending: () =>
    apiFetch(`/orders?filters[orderStatus][$eq]=pendente&${ORDER_POPULATE}&sort[0]=createdAt:asc`),

  getActive: () =>
    apiFetch(
      `/orders?filters[orderStatus][$in][0]=confirmado&filters[orderStatus][$in][1]=atribuido` +
      `&filters[orderStatus][$in][2]=em_recolha&filters[orderStatus][$in][3]=em_transito` +
      `&${ORDER_POPULATE}&sort[0]=createdAt:asc`
    ),

  getHistory: () =>
    apiFetch(
      `/orders?filters[orderStatus][$in][0]=entregue&filters[orderStatus][$in][1]=cancelado` +
      `&filters[orderStatus][$in][2]=rejeitado&${ORDER_POPULATE}&sort[0]=updatedAt:desc&pagination[limit]=20`
    ),

  getOne: (documentId) =>
    apiFetch(`/orders/${documentId}?${ORDER_POPULATE}`),

  updateStatus: (documentId, orderStatus) =>
    apiFetch(`/orders/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { orderStatus } })
    })
}

// ── Stores ────────────────────────────────────────────────
export const storeService = {
  getAll: () => apiFetch('/stores?populate[0]=logo'),
  getOne: (documentId) => apiFetch(`/stores/${documentId}?populate[0]=logo`)
}

// ── Products ──────────────────────────────────────────────
export const productService = {
  getByStore: (storeDocumentId) =>
    apiFetch(`/products?filters[store][documentId][$eq]=${storeDocumentId}&populate[0]=image&populate[1]=variants`),
  getOne: (documentId) =>
    apiFetch(`/products/${documentId}?populate[0]=image&populate[1]=variants`),
  update: (documentId, data) =>
    apiFetch(`/products/${documentId}`, { method: 'PUT', body: JSON.stringify({ data }) }),
  delete: (documentId) =>
    apiFetch(`/products/${documentId}`, { method: 'DELETE' })
}

// ── Couriers ──────────────────────────────────────────────
export const courierService = {
  getAll: () => apiFetch('/courier-profiles?populate[0]=user&populate[1]=avatar'),
  getOne: (documentId) => apiFetch(`/courier-profiles/${documentId}?populate[0]=user&populate[1]=avatar`),
  updateStatus: (documentId, status) =>
    apiFetch(`/courier-profiles/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { status } })
    })
}
