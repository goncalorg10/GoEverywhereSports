const API_URL = 'http://localhost:1337/api'

function getToken() {
  return localStorage.getItem('jwt')
}

async function apiFetch(endpoint, options = {}) {
  const token = getToken()

  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers
  }

  const res = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    throw new Error(error?.error?.message || `Erro ${res.status}`)
  }

  return res.json()
}

async function publicFetch(endpoint, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  const res = await fetch(`${API_URL}${endpoint}`, { ...options, headers })
  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    throw new Error(error?.error?.message || `Erro ${res.status}`)
  }
  return res.json()
}

// ── Auth ──────────────────────────────────────────────────
export const authService = {
  login: (identifier, password) =>
    publicFetch('/auth/local', {
      method: 'POST',
      body: JSON.stringify({ identifier, password })
    }),

  register: (username, email, password) =>
    publicFetch('/auth/local/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    }),

  getMe: () => apiFetch('/users/me'),
  updateMe: (id, data) => apiFetch(`/users/${id}`, { method: 'PUT', body: JSON.stringify(data) })
}

// ── Stores ────────────────────────────────────────────────
export const storeService = {
  getAll: () => apiFetch('/stores?populate[0]=logo'),
  getOne: (id) => apiFetch(`/stores/${id}?populate[0]=logo`),
  getBySlug: (slug) => apiFetch(`/stores?filters[slug][$eq]=${slug}&populate[0]=logo`),
  getMyStore: (userId) => apiFetch(`/stores?filters[partner][id][$eq]=${userId}&populate[0]=logo`)
}

// ── Products ──────────────────────────────────────────────
export const productService = {
  getByStore: (storeDocumentId) =>
    apiFetch(`/products?filters[store][documentId][$eq]=${storeDocumentId}&populate[0]=image&populate[1]=variants`),
  getOne: (id) =>
    apiFetch(`/products/${id}?populate[0]=image&populate[1]=variants`),
  create: (data) =>
    apiFetch('/products', { method: 'POST', body: JSON.stringify({ data }) }),
  update: (id, data) =>
    apiFetch(`/products/${id}`, { method: 'PUT', body: JSON.stringify({ data }) }),
  delete: (id) =>
    apiFetch(`/products/${id}`, { method: 'DELETE' })
}

// ── Product Variants ──────────────────────────────────────
export const variantService = {
  getByProduct: (productDocumentId) =>
    apiFetch(`/product-variants?filters[product][documentId][$eq]=${productDocumentId}`),
  create: (data) =>
    apiFetch('/product-variants', { method: 'POST', body: JSON.stringify({ data }) }),
  update: (id, data) =>
    apiFetch(`/product-variants/${id}`, { method: 'PUT', body: JSON.stringify({ data }) })
}

// ── Orders ────────────────────────────────────────────────
export const orderService = {
  getMyOrders: () => apiFetch(
    '/orders?sort[0]=createdAt:desc' +
    '&populate[store][fields][0]=name&populate[store][fields][1]=address&populate[store][fields][2]=latitude&populate[store][fields][3]=longitude' +
    '&populate[deliveryAddress][fields][0]=address&populate[deliveryAddress][fields][1]=city&populate[deliveryAddress][fields][2]=postalCode&populate[deliveryAddress][fields][3]=latitude&populate[deliveryAddress][fields][4]=longitude' +
    '&populate[courier][populate][0]=user' +
    '&populate[items][populate][product][fields][0]=name'
  ),
  getOne: (id) => apiFetch(`/orders/${id}?populate[courier][populate][0]=user`),
  getOneDetailed: (id) => apiFetch(
    `/orders/${id}?populate[store]=true&populate[deliveryAddress]=true` +
    `&populate[courier][populate][0]=user` +
    `&populate[items][populate][product][populate][0]=image`
  ),
  create: (data) => apiFetch('/orders', { method: 'POST', body: JSON.stringify({ data }) }),
  updateStatus: (id, orderStatus) =>
    apiFetch(`/orders/${id}`, { method: 'PUT', body: JSON.stringify({ data: { orderStatus } }) })
}

// ── Order Items ───────────────────────────────────────────
export const orderItemService = {
  create: (data) =>
    apiFetch('/order-items', { method: 'POST', body: JSON.stringify({ data }) })
}

// ── Stats ─────────────────────────────────────────────────
async function adminFetch(endpoint) {
  // tenta bo_jwt (admin) primeiro, cai para jwt (utilizador) como fallback
  const token = localStorage.getItem('bo_jwt') || localStorage.getItem('jwt') || ''
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: `Bearer ${token}` } : {}) }
  })
  if (!res.ok) throw new Error(`${res.status}`)
  return res.json()
}

export const statsService = {
  deliveryCount: () =>
    adminFetch('/orders?filters[orderStatus][$eq]=entregue&pagination[pageSize]=1'),
  storeCount: () =>
    publicFetch('/stores?pagination[pageSize]=1')
}

// ── Messages (chat) ───────────────────────────────────────
export const messageService = {
  getMessages: (orderId) =>
    apiFetch(`/messages?orderId=${orderId}`),
  sendMessage: (orderId, text) =>
    apiFetch('/messages', {
      method: 'POST',
      body: JSON.stringify({ data: { orderId, text } })
    })
}

// ── Addresses ─────────────────────────────────────────────
export const addressService = {
  getMyAddresses: () => apiFetch('/addresses'),
  create: (data) =>
    apiFetch('/addresses', { method: 'POST', body: JSON.stringify({ data }) }),
  update: (id, data) =>
    apiFetch(`/addresses/${id}`, { method: 'PUT', body: JSON.stringify({ data }) }),
  delete: (id) =>
    apiFetch(`/addresses/${id}`, { method: 'DELETE' })
}
