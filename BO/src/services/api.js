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
  const text = await res.text()
  return text ? JSON.parse(text) : null
}

const ORDER_POPULATE = 'populate[0]=store&populate[1]=user&populate[2]=deliveryAddress&populate[3]=items'

export async function orderCount(extraFilters = '') {
  const res = await apiFetch(`/orders?pagination[pageSize]=1${extraFilters ? '&' + extraFilters : ''}`)
  return res.meta?.pagination?.total ?? 0
}

// ── Orders ────────────────────────────────────────────────
export const orderService = {
  getPending: () =>
    apiFetch(`/orders?filters[orderStatus][$eq]=pendente&${ORDER_POPULATE}&sort[0]=createdAt:asc`),

  getActive: () =>
    apiFetch(
      '/orders?filters[orderStatus][$in][0]=confirmado&filters[orderStatus][$in][1]=atribuido' +
      '&filters[orderStatus][$in][2]=em_recolha&filters[orderStatus][$in][3]=em_transito' +
      '&filters[orderStatus][$in][4]=no_destino' +
      '&populate[store]=true&populate[user]=true' +
      '&populate[courier][populate][0]=user' +
      '&populate[courier][populate][1]=avatar' +
      '&sort[0]=createdAt:asc'
    ),

  getHistory: () =>
    apiFetch(
      `/orders?filters[orderStatus][$in][0]=entregue&filters[orderStatus][$in][1]=trocado` +
      `&filters[orderStatus][$in][2]=cancelado&filters[orderStatus][$in][3]=rejeitado` +
      `&${ORDER_POPULATE}&sort[0]=updatedAt:desc&pagination[limit]=20`
    ),

  getOne: (documentId) =>
    apiFetch(`/orders/${documentId}?${ORDER_POPULATE}`),

  getOneDetailed: (documentId) =>
    apiFetch(
      `/orders/${documentId}` +
      '?populate[store]=true' +
      '&populate[user]=true' +
      '&populate[deliveryAddress]=true' +
      '&populate[items][populate][product][populate][0]=image' +
      '&populate[courier][populate][0]=user'
    ),

  getRecent: () =>
    apiFetch(`/orders?populate[0]=store&populate[1]=user&sort[0]=createdAt:desc&pagination[pageSize]=100`),

  getActiveDetailed: () =>
    apiFetch(
      '/orders?filters[orderStatus][$in][0]=em_recolha' +
      '&filters[orderStatus][$in][1]=em_transito' +
      '&filters[orderStatus][$in][2]=no_destino' +
      '&populate[store]=true' +
      '&populate[deliveryAddress]=true' +
      '&populate[courier][populate][0]=user'
    ),

  getWeekly: () => {
    const from = new Date()
    from.setDate(from.getDate() - 6)
    from.setHours(0, 0, 0, 0)
    return apiFetch(`/orders?filters[createdAt][$gte]=${from.toISOString()}&pagination[pageSize]=200&fields[0]=createdAt`)
  },

  updateStatus: (documentId, orderStatus) =>
    apiFetch(`/orders/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { orderStatus } })
    }),

  assignCourier: (orderDocumentId, courierDocumentId) =>
    apiFetch(`/orders/${orderDocumentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { orderStatus: 'atribuido', courier: courierDocumentId } })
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
  updateStatus: (documentId, courierStatus) =>
    apiFetch(`/courier-profiles/${documentId}`, {
      method: 'PUT',
      body: JSON.stringify({ data: { courierStatus } })
    }),
  getRoles: () => apiFetch('/users-permissions/roles'),
  createUser: (data) => apiFetch('/users', { method: 'POST', body: JSON.stringify(data) }),
  createProfile: (data) => apiFetch('/courier-profiles', { method: 'POST', body: JSON.stringify({ data }) }),
  updateProfile: (documentId, data) =>
    apiFetch(`/courier-profiles/${documentId}`, { method: 'PUT', body: JSON.stringify({ data }) }),
  updateUser: (userId, data) =>
    apiFetch(`/users/${userId}`, { method: 'PUT', body: JSON.stringify(data) }),
  deleteProfile: (documentId) =>
    apiFetch(`/courier-profiles/${documentId}`, { method: 'DELETE' })
}
