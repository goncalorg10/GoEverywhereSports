import { reactive, computed, watch } from 'vue'

const CART_KEY = 'go_cart'

function loadFromStorage() {
  try {
    return JSON.parse(localStorage.getItem(CART_KEY) || '[]')
  } catch {
    return []
  }
}

const state = reactive({
  items: loadFromStorage()
})

watch(() => [...state.items], () => {
  localStorage.setItem(CART_KEY, JSON.stringify(state.items))
}, { deep: true })

export const cartItems = computed(() => state.items)

export const cartCount = computed(() =>
  state.items.reduce((sum, it) => sum + it.quantity, 0)
)

export const cartSubtotal = computed(() =>
  state.items.reduce((sum, it) => sum + it.price * it.quantity, 0)
)

function makeKey(item) {
  return `${item.storeId}::${item.productId}::${item.size || ''}::${item.color || ''}`
}

export function addToCart(item) {
  const key = makeKey(item)
  const existing = state.items.find(i => i.key === key)
  if (existing) {
    existing.quantity += item.quantity || 1
    return
  }
  state.items.push({
    key,
    storeId: item.storeId,
    storeName: item.storeName,
    productId: item.productId,
    name: item.name,
    image: item.image,
    price: item.price,
    size: item.size || null,
    variantId: item.variantId || null,
    color: item.color || null,
    quantity: item.quantity || 1
  })
}

export function removeFromCart(key) {
  const idx = state.items.findIndex(i => i.key === key)
  if (idx !== -1) state.items.splice(idx, 1)
}

export function updateQuantity(key, quantity) {
  const item = state.items.find(i => i.key === key)
  if (!item) return
  if (quantity <= 0) {
    removeFromCart(key)
    return
  }
  item.quantity = quantity
}

export function clearCart() {
  state.items.splice(0, state.items.length)
}
