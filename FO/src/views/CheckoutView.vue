<script setup>
import { ref, computed, onMounted, nextTick } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { cartItems, cartSubtotal, clearCart } from '@/stores/cart'
import { isLoggedIn, currentUser } from '@/stores/auth'
import { addressService, orderService, orderItemService, storeService } from '@/services/api'

const router = useRouter()

onMounted(async () => {
  if (cartItems.value.length === 0) {
    router.replace('/carrinho')
    return
  }

  // 1. Fetch store coordinates from Strapi
  const storeSlug = cartItems.value[0]?.storeId
  if (storeSlug) {
    try {
      const res = await storeService.getBySlug(storeSlug)
      const store = (res.data || [])[0]
      if (store) {
        storeDocumentId.value = store.documentId
        if (store.latitude && store.longitude) {
          storeCoords.value = [parseFloat(store.latitude), parseFloat(store.longitude)]
        }
      }
    } catch (e) {
      console.error('Erro ao carregar loja:', e)
    }
  }

  // 2. Init map with real store coordinates
  if (checkoutMapContainer.value && window.L) {
    initMap()
  }

  // 3. Load saved addresses (auto-fills form + triggers route)
  if (isLoggedIn.value) {
    await loadAddresses()
  }
})

// ── Saved addresses ───────────────────────────────────────
const savedAddresses = ref([])
const selectedSavedAddress = ref(null)

async function loadAddresses() {
  try {
    const res = await addressService.getMyAddresses()
    savedAddresses.value = res.data || []
    const def = savedAddresses.value.find(a => a.isDefault) || savedAddresses.value[0]
    if (def) selectSavedAddress(def)
  } catch {}
}

function selectSavedAddress(addr) {
  selectedSavedAddress.value = addr.documentId
  form.value.address = addr.address || ''
  form.value.postalCode = addr.postalCode || ''
  form.value.city = addr.city || ''
  nextTick(() => updateRoute())
}

const form = ref({
  address: '',
  postalCode: '',
  city: '',
})

const priorities = [
  { id: 'economica', label: 'ECONÓMICA', time: '48h', price: '€0 + €0.40/km', fixed: 0, perKm: 0.4, style: 'eco', avgSpeed: 15 },
  { id: 'standard', label: 'STANDARD', time: '24h', price: '€3.00 + €0.50/km', fixed: 3, perKm: 0.5, style: 'std', avgSpeed: 20 },
  { id: 'express', label: 'EXPRESS', time: '6h', price: '€10.00 + €0.65/km', fixed: 10, perKm: 0.65, style: 'exp', avgSpeed: 30 },
  { id: 'flash', label: 'FLASH', time: '2h', price: '€15.00 + €0.80/km', fixed: 15, perKm: 0.8, style: 'flash', avgSpeed: 35 },
  { id: 'ultra', label: 'ULTRA', time: '<60min', price: '€20.00 + €1/km', fixed: 20, perKm: 1, style: 'ultra', avgSpeed: 40 }
]
const selectedPriority = ref('ultra')
const distanceKm = ref(5.2)
const routeDurationMin = ref(0) // Real driving time from OSRM
const routeFound = ref(false)

const currentPriority = computed(() => priorities.find(p => p.id === selectedPriority.value) || priorities[0])
const deliveryCost = computed(() => currentPriority.value.fixed + currentPriority.value.perKm * distanceKm.value)
const totalCost = computed(() => cartSubtotal.value + deliveryCost.value)

// Estimated delivery time based on priority + preparation
const estimatedDeliveryMin = computed(() => {
  if (!routeFound.value) return 0
  const prepTime = 5 // minutes for order processing
  // Actual driving time scaled by priority speed factor
  const baseTime = routeDurationMin.value
  return Math.ceil(baseTime + prepTime)
})

// Estimated arrival time
const estimatedArrivalTime = computed(() => {
  if (!routeFound.value) return '--:--'
  const now = new Date()
  now.setMinutes(now.getMinutes() + estimatedDeliveryMin.value)
  return now.toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' })
})

const payment = ref('card')
const submitting = ref(false)
const formError = ref('')
const orderConfirmed = ref(false)

function fmt(n) { return '€' + n.toFixed(2).replace('.', ',') }

async function confirmOrder() {
  if (!form.value.address.trim()) {
    formError.value = 'Preenche a morada de entrega.'
    return
  }
  formError.value = ''
  submitting.value = true
  try {
    const orderNumber = 'ORD-' + Date.now().toString(36).toUpperCase()

    const orderData = {
      orderNumber,
      priority: selectedPriority.value,
      subtotal: parseFloat(cartSubtotal.value.toFixed(2)),
      deliveryCost: parseFloat(deliveryCost.value.toFixed(2)),
      total: parseFloat(totalCost.value.toFixed(2)),
      distanceKm: distanceKm.value,
      etaMinutes: routeFound.value ? estimatedDeliveryMin.value : null,
      ...(storeDocumentId.value ? { store: storeDocumentId.value } : {}),
      ...(selectedSavedAddress.value ? { deliveryAddress: selectedSavedAddress.value } : {})
    }

    const orderRes = await orderService.create(orderData)
    const orderDocumentId = orderRes.data?.documentId

    if (orderDocumentId) {
      await Promise.all(cartItems.value.map(item =>
        orderItemService.create({
          order: orderDocumentId,
          product: item.productId,
          quantity: item.quantity,
          unitPrice: item.price
        })
      ))
    }

    clearCart()
    orderConfirmed.value = true
    const target = orderDocumentId ? `/tracking?order=${orderDocumentId}` : '/tracking'
    setTimeout(() => router.push(target), 2500)
  } catch (e) {
    formError.value = e.message || 'Erro ao criar encomenda.'
  } finally {
    submitting.value = false
  }
}

// ------ MAPA ------
const checkoutMapContainer = ref(null)
const isLoadingRoute = ref(false)
const routeError = ref('')
const storeCoords = ref([38.7236, -9.1393]) // fallback: centro de Lisboa
const storeDocumentId = ref(null)

let checkoutMap = null
let currentRouteLayer = null
let destMarker = null

function initMap() {
  checkoutMap = window.L.map(checkoutMapContainer.value, {
    zoomControl: false,
    attributionControl: false
  }).setView(storeCoords.value, 13)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
    maxZoom: 19,
  }).addTo(checkoutMap)

  const storeIcon = window.L.divIcon({
    className: 'map-marker-custom',
    html: '<div class="marker-store"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg></div>',
    iconSize: [36, 36], iconAnchor: [18, 18]
  })
  window.L.marker(storeCoords.value, { icon: storeIcon }).addTo(checkoutMap)
}

async function updateRoute() {
  if (!checkoutMap) return;
  isLoadingRoute.value = true
  routeError.value = ''
  routeFound.value = false

  try {
    const query = `${form.value.address}, ${form.value.postalCode} ${form.value.city}, Portugal`
    const geoResponse = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(query)}&format=json&limit=1`)
    const geoData = await geoResponse.json()

    if (geoData && geoData.length > 0) {
      const destLat = parseFloat(geoData[0].lat)
      const destLon = parseFloat(geoData[0].lon)

      const osrmUrl = `https://router.project-osrm.org/route/v1/driving/${storeCoords.value[1]},${storeCoords.value[0]};${destLon},${destLat}?overview=full&geometries=geojson`
      const routeResponse = await fetch(osrmUrl)
      const routeData = await routeResponse.json()

      if (routeData.routes && routeData.routes.length > 0) {
        const route = routeData.routes[0]
        const coords = route.geometry.coordinates

        distanceKm.value = parseFloat((route.distance / 1000).toFixed(1))
        routeDurationMin.value = Math.ceil(route.duration / 60)
        routeFound.value = true

        const latLngs = coords.map(c => [c[1], c[0]])

        if (currentRouteLayer) checkoutMap.removeLayer(currentRouteLayer)
        if (destMarker) checkoutMap.removeLayer(destMarker)

        const destIcon = window.L.divIcon({
          className: 'map-marker-custom',
          html: '<div class="marker-delivery"><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1614" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg></div>',
          iconSize: [36, 36], iconAnchor: [18, 18]
        });
        destMarker = window.L.marker([destLat, destLon], { icon: destIcon }).addTo(checkoutMap)

        currentRouteLayer = window.L.polyline(latLngs, {
          color: '#1a1614',
          weight: 4, lineCap: 'round', opacity: 0.9
        }).addTo(checkoutMap)

        checkoutMap.fitBounds(window.L.latLngBounds(latLngs), { padding: [50, 50] })
      }
    } else {
      routeError.value = 'Endereço não encontrado para cálculo da rota.'
    }
  } catch (err) {
    console.error(err)
    routeError.value = 'Erro ao contactar o servidor.'
  } finally {
    isLoadingRoute.value = false
  }
}

</script>

<template>
  <div class="checkout-view container">
    <div class="checkout-header animate-fade-up stagger-1">
      <h1 class="checkout-title">CHECKOUT</h1>
      <p class="checkout-sub">Finaliza a tua encomenda e recebe onde estiveres.</p>
    </div>

    <div class="checkout-layout">
      <!-- Left -->
      <div class="checkout-left animate-fade-up stagger-2">
        <!-- Morada -->
        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Morada de entrega
          </h2>

          <!-- Saved addresses picker -->
          <div v-if="savedAddresses.length > 0" class="saved-addresses">
            <p class="saved-label">MORADAS GUARDADAS</p>
            <div class="saved-list">
              <button
                v-for="addr in savedAddresses"
                :key="addr.documentId"
                class="saved-addr-btn"
                :class="{ active: selectedSavedAddress === addr.documentId }"
                @click="selectSavedAddress(addr)"
              >
                <span class="sad-tag">{{ addr.label || 'MORADA' }}</span>
                <span class="sad-val">{{ addr.address }}{{ addr.city ? ', ' + addr.city : '' }}</span>
              </button>
            </div>
          </div>

          <div class="form-grid">
            <div class="form-group full">
              <label class="field-label">MORADA <span class="field-hint">(pressione Enter ou saia do campo para recalcular)</span></label>
              <input v-model="form.address" @blur="updateRoute" @keydown.enter.prevent="updateRoute" type="text" class="form-input" placeholder="Rua e número" />
            </div>

            <div class="form-group">
              <label class="field-label">CÓDIGO POSTAL</label>
              <input v-model="form.postalCode" @blur="updateRoute" @keydown.enter.prevent="updateRoute" type="text" class="form-input" placeholder="0000-000" />
            </div>

            <div class="form-group">
              <label class="field-label">CIDADE</label>
              <input v-model="form.city" @blur="updateRoute" @keydown.enter.prevent="updateRoute" type="text" class="form-input" placeholder="Lisboa" />
            </div>
          </div>
        </section>

        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/><line x1="8" y1="2" x2="8" y2="18"/><line x1="16" y1="6" x2="16" y2="22"/></svg>
            Rota de entrega
          </h2>
          <div style="position: relative;">
            <div ref="checkoutMapContainer" class="checkout-map"></div>
            
            <div v-if="isLoadingRoute" class="map-overlay">
              <span>Recalculando Rota...</span>
            </div>
          </div>
          <p v-if="routeError" class="route-error">{{ routeError }}</p>

          <!-- Route Stats -->
          <div v-if="routeFound && !routeError" class="route-stats">
            <div class="route-stat-item">
              <div class="route-stat-icon-wrap">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>
              </div>
              <div>
                <span class="route-stat-label">DISTÂNCIA</span>
                <span class="route-stat-value">{{ distanceKm.toFixed(1) }} km</span>
              </div>
            </div>
            <div class="route-stat-item">
              <div class="route-stat-icon-wrap">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              </div>
              <div>
                <span class="route-stat-label">TEMPO DE CONDUÇÃO</span>
                <span class="route-stat-value">{{ routeDurationMin }} min</span>
              </div>
            </div>
            <div class="route-stat-item">
              <div class="route-stat-icon-wrap">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
              </div>
              <div>
                <span class="route-stat-label">ENTREGA ESTIMADA</span>
                <span class="route-stat-value accent">~{{ estimatedDeliveryMin }} min</span>
              </div>
            </div>
            <div class="route-stat-item">
              <div class="route-stat-icon-wrap">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <div>
                <span class="route-stat-label">CHEGADA ÀS</span>
                <span class="route-stat-value accent">{{ estimatedArrivalTime }}</span>
              </div>
            </div>
          </div>
        </section>

        <!-- Prioridades -->
        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
            Prioridade de entrega
          </h2>

          <div class="priority-grid">
            <button
              v-for="p in priorities"
              :key="p.id"
              class="priority-card"
              :class="[p.style, { active: selectedPriority === p.id }]"
              @click="selectedPriority = p.id"
            >
              <span class="p-label">{{ p.label }}</span>
              <span class="p-time">{{ p.time }}</span>
              <span class="p-price">{{ p.price }}</span>
            </button>
          </div>

          <div v-if="selectedPriority === 'ultra'" class="info-alert">
            <strong>A prioridade Ultra está disponível apenas num raio de 10km.</strong> (Distância atual: {{ distanceKm.toFixed(1) }}km)
          </div>
        </section>

        <!-- Pagamento -->
        <section class="checkout-section">
          <h2 class="section-title">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>
            Pagamento
          </h2>

          <div class="payment-methods">
            <label class="pay-method" :class="{ active: payment === 'card' }">
              <input v-model="payment" type="radio" value="card" name="pay" />
              <span class="pay-title">Cartão de Crédito / Débito</span>
              <span class="pay-icons">
                <span class="pay-icon">VISA</span>
                <span class="pay-icon">MC</span>
              </span>
            </label>
            <label class="pay-method" :class="{ active: payment === 'mbway' }">
              <input v-model="payment" type="radio" value="mbway" name="pay" />
              <span class="pay-title">MB Way</span>
              <span class="pay-icons">
                <span class="pay-icon mbway">MBW</span>
              </span>
            </label>
            <label class="pay-method" :class="{ active: payment === 'paypal' }">
              <input v-model="payment" type="radio" value="paypal" name="pay" />
              <span class="pay-title">PayPal</span>
              <span class="pay-icons">
                <span class="pay-icon paypal">PP</span>
              </span>
            </label>
          </div>
        </section>
      </div>

      <!-- Right Summary -->
      <aside class="checkout-right animate-fade-up stagger-3">
        <div class="summary-card">
          <h2 class="summary-title">Resumo do pedido</h2>

          <div class="summary-items">
            <div v-for="item in cartItems" :key="item.key" class="s-item">
              <img :src="item.image" :alt="item.name" class="s-img" />
              <div class="s-details">
                <h4 class="s-name">{{ item.name }}</h4>
                <p class="s-store">Loja: {{ item.storeName }} · Qt: {{ item.quantity }}</p>
                <p class="s-price">{{ fmt(item.price * item.quantity) }}</p>
              </div>
            </div>
          </div>

          <div class="divider"></div>

          <div class="s-row">
            <span>Subtotal produtos</span>
            <span class="bold">{{ fmt(cartSubtotal) }}</span>
          </div>

          <div class="shipping-details">
            <p class="ship-head">DETALHE DA ENTREGA ({{ currentPriority.label }})</p>
            <div class="s-row tiny">
              <span>Distância:</span>
              <span>{{ distanceKm.toFixed(1) }} km</span>
            </div>
            <div class="s-row tiny" v-if="routeFound">
              <span>Tempo de condução:</span>
              <span>{{ routeDurationMin }} min</span>
            </div>
            <div class="s-row tiny" v-if="routeFound">
              <span>Entrega estimada:</span>
              <span class="bold">~{{ estimatedDeliveryMin }} min ({{ estimatedArrivalTime }})</span>
            </div>
            <div class="s-row-separator"></div>
            <div class="s-row tiny">
              <span>Taxa fixa:</span>
              <span>{{ fmt(currentPriority.fixed) }}</span>
            </div>
            <div class="s-row tiny">
              <span>{{ distanceKm.toFixed(1) }} × {{ fmt(currentPriority.perKm) }}/km</span>
              <span>{{ fmt(currentPriority.perKm * distanceKm) }}</span>
            </div>
            <div class="s-row tiny strong border-top">
              <span>TOTAL ENTREGA</span>
              <span>{{ fmt(deliveryCost) }}</span>
            </div>
          </div>

          <div class="divider"></div>

          <div class="total-line">
            <span class="total-head">TOTAL</span>
            <div class="total-right">
              <p class="total-note">IVA INCLUÍDO</p>
              <h2 class="total-amount">{{ fmt(totalCost) }}</h2>
            </div>
          </div>

          <p v-if="formError" class="form-error-msg">{{ formError }}</p>

          <button class="btn-confirm" @click="confirmOrder" :disabled="submitting">
            <span v-if="!submitting">Confirmar encomenda →</span>
            <span v-else>A processar…</span>
          </button>

          <p class="confirm-note">
            Ao confirmar concordas com os Termos e Condições.<br/>
            PAGAMENTO 100% SEGURO
          </p>
        </div>
      </aside>
    </div>
    <!-- Success overlay -->
    <Transition name="success">
      <div v-if="orderConfirmed" class="success-overlay">
        <div class="success-card">
          <div class="success-icon">
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
          </div>
          <h2 class="success-title">Encomenda confirmada!</h2>
          <p class="success-sub">A redirecionar para o tracking…</p>
          <div class="success-loader"></div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped>
.checkout-view {
  padding-top: 2rem;
  padding-bottom: 5rem;
}

.checkout-header { margin-bottom: 2.5rem; }

.checkout-title {
  font-size: clamp(1.75rem, 3vw, 2.5rem);
  font-weight: 900;
  letter-spacing: -0.02em;
  text-transform: uppercase;
}

.checkout-sub {
  font-size: 0.95rem;
  opacity: 0.65;
  margin-top: 0.5rem;
}

.checkout-layout {
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 2.5rem;
  align-items: start;
}

.checkout-section {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 2rem;
  margin-bottom: 1.25rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.03);
}

.section-title {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  font-size: 1.05rem;
  font-weight: 800;
  margin-bottom: 1.5rem;
}

/* Forms */
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem 1.25rem;
  margin-bottom: 1rem;
}
.full { grid-column: 1 / -1; }

.field-label {
  display: block;
  font-size: 0.7rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  margin-bottom: 0.5rem;
  opacity: 0.7;
}

.form-input {
  width: 100%;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  border: 1px solid var(--color-gray-light);
  background-color: #fdfaf6;
  font-family: inherit;
  font-size: 0.9rem;
  outline: none;
  transition: border-color 0.2s;
}
.form-input:focus { border-color: var(--color-text); }

.field-hint {
  font-size: 0.6rem;
  opacity: 0.5;
  font-weight: normal;
  text-transform: none;
  letter-spacing: 0;
}

/* Saved addresses */
.saved-addresses { margin-bottom: 1.25rem; }
.saved-label {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.55;
  margin-bottom: 0.6rem;
}
.saved-list {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}
.saved-addr-btn {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.75rem 1rem;
  border-radius: var(--radius-md);
  border: 1.5px solid var(--color-gray-light);
  background: #fdfaf6;
  cursor: pointer;
  font-family: inherit;
  text-align: left;
  transition: border-color 0.15s, background 0.15s;
  width: 100%;
}
.saved-addr-btn:hover { border-color: rgba(26,22,20,0.3); }
.saved-addr-btn.active {
  border-color: var(--color-text);
  background: var(--color-surface);
}
.sad-tag {
  font-size: 0.65rem;
  font-weight: 900;
  letter-spacing: 1px;
  background: var(--color-text);
  color: var(--color-white);
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  flex-shrink: 0;
}
.saved-addr-btn.active .sad-tag {
  background: var(--color-text);
}
.sad-val {
  font-size: 0.85rem;
  font-weight: 600;
  opacity: 0.8;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.form-error-msg {
  font-size: 0.8rem;
  color: #c94040;
  font-weight: 600;
  margin-bottom: 0.75rem;
  text-align: center;
}

/* Map */
:deep(.marker-store) {
  width: 36px; height: 36px;
  background: #1a1614;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 14px rgba(0,0,0,0.25);
}
:deep(.marker-delivery) {
  width: 36px; height: 36px;
  background: #fff;
  border: 2px solid #1a1614;
  border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  box-shadow: 0 4px 12px rgba(0,0,0,0.12);
}

.checkout-map {
  width: 100%;
  height: 280px;
  border-radius: var(--radius-md);
  background-color: #e8e2dc;
  z-index: 1;
}

.map-overlay {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.7);
  backdrop-filter: blur(2px);
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.85rem;
  font-weight: 800;
  letter-spacing: 1px;
  z-index: 10;
  border-radius: var(--radius-md);
  text-transform: uppercase;
}

.route-error {
  margin-top: 0.5rem;
  font-size: 0.8rem;
  color: #d93d3d;
  font-weight: 700;
}

/* Route Stats */
.route-stats {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 0.75rem;
  margin-top: 1rem;
}
.route-stat-item {
  display: flex;
  align-items: center;
  gap: 0.6rem;
  background: #faf7f4;
  padding: 0.85rem;
  border-radius: var(--radius-md);
}
.route-stat-icon-wrap {
  width: 32px; height: 32px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(0,0,0,0.04);
  border-radius: 8px;
  flex-shrink: 0;
}
.route-stat-label {
  display: block;
  font-size: 0.55rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.45;
  margin-bottom: 0.1rem;
}
.route-stat-value {
  display: block;
  font-size: 0.95rem;
  font-weight: 900;
}
.route-stat-value.accent {
  color: #1a1614;
}

.s-row-separator {
  height: 1px;
  background: rgba(0,0,0,0.06);
  margin: 0.4rem 0;
}

/* Priorities */
.priority-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.6rem;
}
.priority-card {
  border: none;
  cursor: pointer;
  border-radius: var(--radius-md);
  padding: 1.25rem 0.75rem;
  min-height: 140px;
  display: flex;
  flex-direction: column;
  text-align: left;
  gap: 0.5rem;
  transition: transform 0.2s, box-shadow 0.2s;
  font-family: inherit;
}
.priority-card.active {
  transform: translateY(-4px);
  box-shadow: 0 10px 24px rgba(0,0,0,0.15);
  outline: 2px solid var(--color-text);
  outline-offset: -2px;
}
.priority-card.eco { background-color: #dcd7d2; }
.priority-card.std { background-color: #bba898; }
.priority-card.exp { background-color: #8c7e75; color: white; }
.priority-card.flash { background-color: #4a3e38; color: white; }
.priority-card.ultra { background-color: #1a1614; color: white; }

.p-label {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1.5px;
  opacity: 0.7;
}
.p-time {
  font-size: 1.5rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
}
.p-price {
  font-size: 0.7rem;
  opacity: 0.7;
  margin-top: auto;
}

.info-alert {
  background-color: var(--color-surface);
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  font-size: 0.8rem;
  margin-top: 1rem;
  opacity: 0.85;
}

/* Payment */
.payment-methods {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.pay-method {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  padding: 0.85rem 1rem;
  border: 2px solid var(--color-gray-light);
  border-radius: var(--radius-md);
  cursor: pointer;
  background-color: #fdfaf6;
  transition: border-color 0.2s;
}
.pay-method.active { border-color: var(--color-text); }
.pay-title { flex: 1; font-size: 0.9rem; font-weight: 700; }
.pay-icons { display: flex; gap: 0.3rem; }
.pay-icon {
  padding: 0.2rem 0.5rem;
  border-radius: 4px;
  font-size: 0.65rem;
  font-weight: 900;
  background-color: var(--color-text);
  color: var(--color-white);
}
.pay-icon.mbway { background-color: #e4e4e4; color: #333; }
.pay-icon.paypal { background-color: #003087; }

/* Summary */
.summary-card {
  background-color: var(--color-white);
  border-radius: var(--radius-lg);
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0,0,0,0.05);
  position: sticky;
  top: 100px;
}

.summary-title {
  font-size: 1.1rem;
  font-weight: 800;
  margin-bottom: 1.25rem;
}

.summary-items {
  display: flex;
  flex-direction: column;
  gap: 1rem;
  margin-bottom: 1.25rem;
}

.s-item {
  display: flex;
  gap: 0.85rem;
  align-items: center;
}
.s-img {
  width: 56px;
  height: 56px;
  border-radius: var(--radius-md);
  object-fit: cover;
  background-color: #f8f4f0;
  flex-shrink: 0;
}
.s-details { flex: 1; min-width: 0; }
.s-name { font-size: 0.85rem; font-weight: 800; margin-bottom: 0.15rem; line-height: 1.25; }
.s-store { font-size: 0.7rem; opacity: 0.55; margin-bottom: 0.25rem; }
.s-price { font-size: 0.85rem; font-weight: 800; }

.divider {
  border-top: 1px solid var(--color-gray-light);
  margin: 1.25rem 0;
}

.s-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.85rem;
  margin-bottom: 0.5rem;
  opacity: 0.85;
}
.s-row.tiny { font-size: 0.75rem; opacity: 0.65; }
.s-row.strong { opacity: 1; font-weight: 800; }
.s-row.border-top {
  border-top: 1px solid var(--color-gray-light);
  padding-top: 0.5rem;
  margin-top: 0.25rem;
}
.bold { font-weight: 800; }

.shipping-details {
  background-color: #fdfaf6;
  padding: 0.85rem 1rem;
  border-radius: var(--radius-md);
  margin: 1rem 0;
}
.ship-head {
  font-size: 0.65rem;
  font-weight: 800;
  letter-spacing: 1px;
  opacity: 0.65;
  margin-bottom: 0.5rem;
}

.total-line {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 1.25rem;
}
.total-head { font-size: 0.95rem; font-weight: 900; letter-spacing: 0.5px; }
.total-right { text-align: right; }
.total-note { font-size: 0.65rem; opacity: 0.5; font-weight: 700; letter-spacing: 1px; }
.total-amount { font-size: 1.75rem; font-weight: 900; letter-spacing: -0.02em; line-height: 1; }

.btn-confirm {
  width: 100%;
  padding: 1.1rem;
  border-radius: var(--radius-full);
  background-color: var(--color-text);
  color: var(--color-white);
  font-family: inherit;
  font-size: 0.95rem;
  font-weight: 800;
  border: none;
  cursor: pointer;
  transition: transform 0.15s, box-shadow 0.15s;
}
.btn-confirm:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(26,22,20,0.25);
}

.confirm-note {
  text-align: center;
  font-size: 0.7rem;
  opacity: 0.55;
  line-height: 1.4;
  margin-top: 1rem;
}

/* Success overlay */
.success-overlay {
  position: fixed;
  inset: 0;
  background: rgba(26, 22, 20, 0.75);
  backdrop-filter: blur(6px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 9999;
}
.success-card {
  background: #fff;
  border-radius: 28px;
  padding: 3rem 3.5rem;
  text-align: center;
  box-shadow: 0 30px 60px rgba(0,0,0,0.25);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}
.success-icon {
  width: 72px; height: 72px;
  background: var(--color-text);
  color: #fff;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 0.5rem;
}
.success-title {
  font-size: 1.6rem;
  font-weight: 900;
  letter-spacing: -0.03em;
}
.success-sub { font-size: 0.9rem; opacity: 0.55; }
.success-loader {
  width: 120px; height: 3px;
  background: #eee;
  border-radius: 99px;
  overflow: hidden;
  margin-top: 0.5rem;
}
.success-loader::after {
  content: '';
  display: block;
  height: 100%;
  background: var(--color-text);
  border-radius: 99px;
  animation: load-bar 2.5s linear forwards;
}
@keyframes load-bar { from { width: 0 } to { width: 100% } }

.success-enter-active { transition: opacity 0.3s, transform 0.3s; }
.success-leave-active { transition: opacity 0.2s; }
.success-enter-from { opacity: 0; transform: scale(0.95); }
.success-leave-to { opacity: 0; }

@media (max-width: 960px) {
  .checkout-layout { grid-template-columns: 1fr; }
  .summary-card { position: static; }
  .priority-grid { grid-template-columns: repeat(3, 1fr); }
  .route-stats { grid-template-columns: repeat(2, 1fr); }
}
@media (max-width: 600px) {
  .form-grid { grid-template-columns: 1fr; }
  .priority-grid { grid-template-columns: 1fr 1fr; }
  .checkout-section { padding: 1.25rem; }
  .route-stats { grid-template-columns: 1fr 1fr; }
  .route-stat-item { padding: 0.65rem; }
  .route-stat-value { font-size: 0.85rem; }
}
</style>
