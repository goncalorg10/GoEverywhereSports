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

// ── Auth ──────────────────────────────────────────────────
export const authService = {
  login: (identifier, password) =>
    apiFetch('/auth/local', {
      method: 'POST',
      body: JSON.stringify({ identifier, password })
    }),

  register: (username, email, password) =>
    apiFetch('/auth/local/register', {
      method: 'POST',
      body: JSON.stringify({ username, email, password })
    }),

  getMe: () => apiFetch('/users/me')
}

// ── Stores ────────────────────────────────────────────────
export const storeService = {
  getAll: () => apiFetch('/stores?populate[0]=logo'),
  getOne: (id) => apiFetch(`/stores/${id}?populate[0]=logo`),
  getBySlug: (slug) => apiFetch(`/stores?filters[slug][$eq]=${slug}&populate[0]=logo`)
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
  getMyOrders: () =>
    apiFetch('/orders?populate=store,courier,deliveryAddress,items&sort=createdAt:desc'),
  getOne: (id) =>
    apiFetch(`/orders/${id}?populate=store,courier,deliveryAddress,items`),
  create: (data) =>
    apiFetch('/orders', { method: 'POST', body: JSON.stringify({ data }) }),
  updateStatus: (id, status) =>
    apiFetch(`/orders/${id}`, { method: 'PUT', body: JSON.stringify({ data: { status } }) })
}

// ── Addresses ─────────────────────────────────────────────
export const addressService = {
  getMyAddresses: () => apiFetch('/addresses?filters[user][id][$eq]=me'),
  create: (data) =>
    apiFetch('/addresses', { method: 'POST', body: JSON.stringify({ data }) }),
  update: (id, data) =>
    apiFetch(`/addresses/${id}`, { method: 'PUT', body: JSON.stringify({ data }) }),
  delete: (id) =>
    apiFetch(`/addresses/${id}`, { method: 'DELETE' })
}
