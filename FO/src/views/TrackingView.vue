<script setup>
import { onMounted, onUnmounted, ref, computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { orderService } from '@/services/api'
import { isLoggedIn } from '@/stores/auth'
import { getCourierLocation } from '@/utils/courierLocations'

const route = useRoute()
const router = useRouter()

// ── State ─────────────────────────────────────────────────
const orders = ref([])
const activeOrder = ref(null)
const loading = ref(true)
const mapContainer = ref(null)

// ── Computed ──────────────────────────────────────────────
const inPicker = computed(() => !activeOrder.value)

const STATUS_LABELS = {
  pendente: 'AGUARDA CONFIRMAÇÃO',
  confirmado: 'PEDIDO CONFIRMADO',
  atribuido: 'ESTAFETA ATRIBUÍDO',
  em_recolha: 'RECOLHA NA LOJA',
  em_transito: 'EM TRÂNSITO',
  no_destino: 'NO DESTINO',
  entregue: 'ENTREGUE',
  trocado: 'TROCADO',
  cancelado: 'CANCELADO',
  rejeitado: 'REJEITADO'
}

const ACTIVE_STATUSES = ['pendente', 'confirmado', 'atribuido', 'em_recolha', 'em_transito', 'no_destino']

const currentStatusLabel = computed(() =>
  STATUS_LABELS[activeOrder.value?.orderStatus] || activeOrder.value?.orderStatus || '—'
)

const tlStep = computed(() => {
  const map = { pendente: 0, confirmado: 0, atribuido: 1, em_recolha: 1, em_transito: 2, no_destino: 2, entregue: 3, cancelado: -1, rejeitado: -1 }
  return map[activeOrder.value?.orderStatus] ?? 0
})

function fmt(n) { return '€' + (n || 0).toFixed(2).replace('.', ',') }
function formatDate(iso) {
  return iso ? new Date(iso).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
}

// ── Load orders ───────────────────────────────────────────
onMounted(async () => {
  if (!isLoggedIn.value) { router.replace('/login'); return }
  try {
    const res = await orderService.getMyOrders()
    orders.value = res.data || []
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }

  const orderId = route.query.order
  if (orderId) {
    const found = orders.value.find(o => o.documentId === orderId)
    if (found) selectOrder(found)
  }
})

// ── Select order ──────────────────────────────────────────
function selectOrder(order) {
  activeOrder.value = order
  router.replace({ query: { order: order.documentId } })
}

function backToPicker() {
  activeOrder.value = null
  router.replace({ query: {} })
  if (mapInstance) { mapInstance.remove(); mapInstance = null }
}

// ── Map ───────────────────────────────────────────────────
let mapInstance     = null
let courierMarker   = null
let pollingInterval = null
let routeWaypoints  = []
let currentIdx      = 0
let targetIdx       = 0
let foregroundPoly  = null
let animInterval    = null

function nearestForwardWaypoint(fromIdx, lat, lng) {
  let best = fromIdx, bestDist = Infinity
  for (let i = fromIdx; i < routeWaypoints.length; i++) {
    const d = (routeWaypoints[i][0] - lat) ** 2 + (routeWaypoints[i][1] - lng) ** 2
    if (d < bestDist) { bestDist = d; best = i }
  }
  return best
}

function startRouteAnimation() {
  if (animInterval) return
  animInterval = setInterval(() => {
    if (currentIdx >= targetIdx || currentIdx >= routeWaypoints.length - 1) {
      clearInterval(animInterval); animInterval = null; return
    }
    currentIdx++
    const [lat, lng] = routeWaypoints[currentIdx]
    courierMarker?.setLatLng([lat, lng])
    if (foregroundPoly) {
      const rem = routeWaypoints.slice(currentIdx)
      if (rem.length >= 2) foregroundPoly.setLatLngs(rem)
      else { foregroundPoly.remove(); foregroundPoly = null }
    }
  }, 150)
}

function initRouteAnim(waypoints, map) {
  routeWaypoints = waypoints; currentIdx = 0; targetIdx = 0
  window.L.polyline(waypoints, { color: '#1a1614', weight: 4, opacity: 0.18 }).addTo(map)
  foregroundPoly = window.L.polyline(waypoints, { color: '#1a1614', weight: 4, opacity: 0.9 }).addTo(map)
}

function updateCourierMarker(order) {
  const lat = parseFloat(order?.courier?.latitude)
  const lng = parseFloat(order?.courier?.longitude)
  if (!lat || !lng) return
  if (routeWaypoints.length) {
    const newTarget = nearestForwardWaypoint(currentIdx, lat, lng)
    if (newTarget > targetIdx) { targetIdx = newTarget; startRouteAnimation() }
  } else if (courierMarker) {
    courierMarker.setLatLng([lat, lng])
  }
}

watch(activeOrder, async (order, prev) => {
  if (pollingInterval) { clearInterval(pollingInterval); pollingInterval = null }
  if (animInterval) { clearInterval(animInterval); animInterval = null }
  routeWaypoints = []; currentIdx = 0; targetIdx = 0; foregroundPoly = null
  courierMarker = null
  if (!order) return
  await new Promise(r => setTimeout(r, 50))
  if (!mapContainer.value || !window.L) return
  if (mapInstance) { mapInstance.remove(); mapInstance = null }
  await initMap(order)
  // Polling para sincronizar posição do courier e detectar mudanças de estado
  if (['confirmado', 'atribuido', 'em_recolha', 'em_transito', 'no_destino'].includes(order.orderStatus)) {
    pollingInterval = setInterval(async () => {
      try {
        const res = await orderService.getOne(activeOrder.value?.documentId)
        const updated = res.data ?? res
        if (updated.orderStatus && updated.orderStatus !== activeOrder.value?.orderStatus) {
          // Substituir para disparar o watch e reinicializar o mapa com a nova rota
          activeOrder.value = {
            ...activeOrder.value,
            orderStatus:     updated.orderStatus,
            courier:         updated.courier         ?? activeOrder.value.courier,
            currentEta:      updated.currentEta      ?? activeOrder.value.currentEta,
            etaMinutes:      updated.etaMinutes      ?? activeOrder.value.etaMinutes,
            totalDistanceKm: updated.totalDistanceKm ?? activeOrder.value.totalDistanceKm,
          }
          return
        }
        updateCourierMarker(updated)
        if (updated.currentEta != null) {
          activeOrder.value.currentEta = updated.currentEta
        }
      } catch {}
    }, 2000)
  }
})

async function fetchRoute(from, to) {
  try {
    const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${from[1]},${from[0]};${to[1]},${to[0]}?overview=full&geometries=geojson`)
    const data = await res.json()
    return data.routes[0].geometry.coordinates.map(c => [c[1], c[0]])
  } catch { return [from, to] }
}

async function initMap(order) {
  if (!mapContainer.value || !window.L) return

  let storeCoords = null
  let deliveryCoords = null
  let courierCoords = null

  if (order.store?.latitude && order.store?.longitude)
    storeCoords = [parseFloat(order.store.latitude), parseFloat(order.store.longitude)]

  if (order.deliveryAddress) {
    const addr = order.deliveryAddress
    if (addr.latitude && addr.longitude) {
      deliveryCoords = [parseFloat(addr.latitude), parseFloat(addr.longitude)]
    } else {
      const q = [addr.address, addr.postalCode, addr.city, 'Portugal'].filter(Boolean).join(', ')
      try {
        const geo = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(q)}&format=json&limit=1`)
        const geoData = await geo.json()
        if (geoData?.[0]) deliveryCoords = [parseFloat(geoData[0].lat), parseFloat(geoData[0].lon)]
      } catch {}
    }
  }

  if (order.courier) {
    if (order.courier.latitude && order.courier.longitude) {
      courierCoords = [parseFloat(order.courier.latitude), parseFloat(order.courier.longitude)]
    } else if (order.courier.user) {
      const pos = getCourierLocation(order.courier.user)
      courierCoords = [pos.lat, pos.lng]
    }
  }

  if (!storeCoords) storeCoords = [38.7236, -9.1393]
  if (!deliveryCoords) deliveryCoords = [storeCoords[0] + 0.008, storeCoords[1] - 0.007]

  const center = courierCoords ?? storeCoords
  mapInstance = window.L.map(mapContainer.value, { zoomControl: false, attributionControl: false })
    .setView(center, 13)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', { maxZoom: 19 }).addTo(mapInstance)

  const mkIcon = (bg, border, svgHtml) => window.L.divIcon({
    className: '',
    html: `<div style="width:40px;height:40px;background:${bg};border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 18px rgba(0,0,0,0.3);border:2.5px solid ${border};">${svgHtml}</div>`,
    iconSize: [40, 40], iconAnchor: [20, 20]
  })

  // Courier marker
  if (courierCoords) {
    const courierName = order.courier.user?.username ?? 'Estafeta'
    courierMarker = window.L.marker(courierCoords, {
      icon: mkIcon('#059669', '#fff', `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.5"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg>`)
    }).addTo(mapInstance)
      .bindTooltip(`<div style="background:#059669;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">${courierName}</div>`,
        { permanent: true, direction: 'top', offset: [0, -22], className: 'leaflet-tooltip-clean' })
  }

  // Store marker
  window.L.marker(storeCoords, {
    icon: mkIcon('#1a1614', '#fff', `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2.5"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`)
  }).addTo(mapInstance)
    .bindTooltip(`<div style="background:#1a1614;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">${order.store?.name ?? 'Loja'}</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 12], className: 'leaflet-tooltip-clean' })

  // Delivery marker
  window.L.marker(deliveryCoords, {
    icon: mkIcon('#fff', '#1a1614', `<svg width="17" height="17" viewBox="0 0 24 24" fill="#1a1614" stroke="none"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>`)
  }).addTo(mapInstance)
    .bindTooltip(`<div style="background:#1a1614;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">Destino</div>`,
      { permanent: true, direction: 'top', offset: [0, -12], className: 'leaflet-tooltip-clean' })

  const status = order.orderStatus


  let fitCoords = []
  if (courierCoords && (status === 'atribuido' || status === 'em_recolha')) {
    const [coords, coords2] = await Promise.all([fetchRoute(courierCoords, storeCoords), fetchRoute(storeCoords, deliveryCoords)])
    if (coords.length > 0) coords[coords.length - 1] = storeCoords
    window.L.polyline(coords2, { color: '#1a1614', weight: 4, opacity: 0.35 }).addTo(mapInstance)
    initRouteAnim(coords, mapInstance)
    fitCoords = [...coords, ...coords2]
  } else if (courierCoords && status === 'em_transito') {
    const coords = await fetchRoute(courierCoords, deliveryCoords)
    if (coords.length > 0) coords[coords.length - 1] = deliveryCoords
    initRouteAnim(coords, mapInstance)
    fitCoords = coords
  } else {
    const coords = await fetchRoute(storeCoords, deliveryCoords)
    window.L.polyline(coords, { color: '#1a1614', weight: 4, opacity: 0.8 }).addTo(mapInstance)
    fitCoords = coords
  }
  if (fitCoords.length >= 2) {
    try { mapInstance.fitBounds(window.L.polyline(fitCoords).getBounds(), { padding: [60, 60] }) } catch {}
  }
}

onUnmounted(() => {
  if (pollingInterval) clearInterval(pollingInterval)
  if (animInterval) clearInterval(animInterval)
  if (mapInstance) mapInstance.remove()
})
</script>

<template>
  <div class="tracking-page">

    <!-- Hero -->
    <div class="tracking-hero">
      <div class="container hero-inner">
        <div class="hero-top-row">
          <img src="/images/logos/goeverywhere.png" alt="GoEverywhere" class="hero-logo" />
          <div v-if="activeOrder" class="hero-badges">
            <span class="order-badge">#{{ activeOrder.orderNumber }}</span>
            <span class="status-chip" :class="activeOrder.orderStatus">
              <span class="dot"></span>{{ currentStatusLabel }}
            </span>
          </div>
        </div>
        <h1 class="hero-title">Acompanhamento</h1>
        <p v-if="activeOrder" class="hero-sub">
          {{ activeOrder.store?.name || '—' }} —
          Entrega {{ activeOrder.priority ? activeOrder.priority.charAt(0).toUpperCase() + activeOrder.priority.slice(1) : '' }}
        </p>
        <p v-else class="hero-sub">Seleciona uma encomenda para acompanhar.</p>
      </div>
    </div>

    <!-- Order Picker -->
    <div v-if="!activeOrder" class="tracking-body container">
      <div v-if="loading" class="picker-empty">A carregar encomendas…</div>

      <div v-else-if="orders.length === 0" class="picker-empty">
        <p>Ainda não tens encomendas.</p>
        <RouterLink to="/lojas" class="btn-explore">Explorar lojas →</RouterLink>
      </div>

      <div v-else class="picker-grid">
        <button
          v-for="order in orders"
          :key="order.documentId"
          class="picker-card"
          :class="{ active: ACTIVE_STATUSES.includes(order.orderStatus) }"
          @click="selectOrder(order)"
        >
          <div class="pk-top">
            <span class="pk-number">#{{ order.orderNumber }}</span>
            <span class="pk-status" :class="order.orderStatus">{{ STATUS_LABELS[order.orderStatus] || order.orderStatus }}</span>
          </div>
          <p class="pk-store">{{ order.store?.name || '—' }}</p>
          <div class="pk-bottom">
            <span class="pk-date">{{ formatDate(order.createdAt) }}</span>
            <span class="pk-total">{{ fmt(order.total) }}</span>
          </div>
        </button>
      </div>
    </div>

    <!-- Tracking detail -->
    <div v-else class="tracking-body container">
      <button class="back-btn" @click="backToPicker">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Outras encomendas
      </button>

      <!-- Metrics -->
      <div class="metric-strip">
        <div class="metric">
          <span class="metric-label">Tempo Inicial</span>
          <span class="metric-value">{{ activeOrder.etaMinutes || '—' }}<small v-if="activeOrder.etaMinutes">min</small></span>
        </div>
        <div class="metric-sep"></div>
        <div class="metric">
          <span class="metric-label">Distância Total</span>
          <span class="metric-value">{{ (activeOrder.totalDistanceKm ?? activeOrder.distanceKm)?.toFixed(1) || '—' }}<small v-if="activeOrder.totalDistanceKm ?? activeOrder.distanceKm">km</small></span>
        </div>
        <div class="metric-sep"></div>
        <div class="metric highlight">
          <span class="metric-label">Tempo Restante</span>
          <span class="metric-value">{{ (activeOrder.currentEta ?? activeOrder.etaMinutes) || '—' }}<small v-if="activeOrder.currentEta ?? activeOrder.etaMinutes">min</small></span>
        </div>
        <div class="metric-sep"></div>
        <div class="metric">
          <span class="metric-label">Prioridade</span>
          <span class="metric-value speed-val">{{ activeOrder.priority?.toUpperCase() || '—' }}</span>
        </div>
        <div class="metric-sep"></div>
        <div class="metric">
          <span class="metric-label">Total</span>
          <span class="metric-value speed-val">{{ fmt(activeOrder.total) }}</span>
        </div>
      </div>

      <!-- Map -->
      <div class="map-card">
        <div class="map-wrapper">
          <div ref="mapContainer" class="map-canvas"></div>
          <div class="floating-eta" v-if="activeOrder.currentEta ?? activeOrder.etaMinutes">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            <span class="eta-number">{{ activeOrder.currentEta ?? activeOrder.etaMinutes }}</span>
            <span class="eta-unit">min</span>
          </div>
        </div>
      </div>

      <!-- Bottom row -->
      <div class="bottom-row">
        <!-- Timeline -->
        <div class="timeline-card">
          <h3 class="card-label">ESTADO DA ENTREGA</h3>
          <div class="timeline">
            <div class="tl-step" :class="{ done: tlStep >= 0 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>1</span>
              </div>
              <div class="tl-content"><p class="tl-title">Pedido confirmado</p><p class="tl-time">{{ formatDate(activeOrder.createdAt) }}</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 1 }"></div>

            <div class="tl-step" :class="{ done: tlStep >= 2, active: tlStep === 1 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 2" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>2</span>
              </div>
              <div class="tl-content"><p class="tl-title">Recolha na loja</p><p class="tl-time">{{ tlStep >= 1 ? '—' : '—' }}</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 2, active: tlStep === 2 }"></div>

            <div class="tl-step" :class="{ done: tlStep >= 3, active: tlStep === 2 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 3" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>3</span>
              </div>
              <div class="tl-content"><p class="tl-title">Em trânsito</p><p class="tl-time">{{ tlStep === 2 ? ((activeOrder.currentEta ?? activeOrder.etaMinutes) + ' min') : '—' }}</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 3 }"></div>

            <div class="tl-step" :class="{ done: tlStep >= 3 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 3" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>4</span>
              </div>
              <div class="tl-content"><p class="tl-title" :class="{ muted: tlStep < 3 }">Entregue</p><p class="tl-time" :class="{ muted: tlStep < 3 }">{{ tlStep >= 3 ? '✓' : '—' }}</p></div>
            </div>
          </div>
        </div>

        <!-- Morada de entrega -->
        <div class="courier-card">
          <h3 class="card-label">MORADA DE ENTREGA</h3>
          <div v-if="activeOrder.deliveryAddress" class="addr-block">
            <p class="addr-label">{{ activeOrder.deliveryAddress.label || 'MORADA' }}</p>
            <p class="addr-street">{{ activeOrder.deliveryAddress.address }}</p>
            <p class="addr-city" v-if="activeOrder.deliveryAddress.postalCode || activeOrder.deliveryAddress.city">
              {{ [activeOrder.deliveryAddress.postalCode, activeOrder.deliveryAddress.city].filter(Boolean).join(' · ') }}
            </p>
          </div>
          <p v-else class="addr-missing">Sem morada registada.</p>
          <RouterLink to="/tracking/contactar" class="btn-contact">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
            Contactar suporte
          </RouterLink>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tracking-page { min-height: 100vh; padding-bottom: 5rem; }

/* Hero */
.tracking-hero { background: #1a1614; padding: 2.5rem 0 3rem; margin-bottom: -1.5rem; }
.hero-inner { display: flex; flex-direction: column; gap: 1rem; }
.hero-top-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.hero-logo { height: 36px; width: auto; object-fit: contain; filter: brightness(0) invert(1); opacity: 0.9; }
.hero-badges { display: flex; align-items: center; gap: 0.6rem; }
.order-badge { font-size: 0.65rem; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.35); }
.hero-title { font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #fff; }
.hero-sub { font-size: 0.9rem; color: rgba(255,255,255,0.4); font-weight: 500; }

/* Status chip */
.status-chip { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.6rem; font-weight: 800; letter-spacing: 1.2px; padding: 0.35rem 0.85rem; border-radius: 100px; background: rgba(255,255,255,0.12); color: rgba(255,255,255,0.75); text-transform: uppercase; }
.status-chip.em_transito { background: #c94a0c; color: #fff; }
.status-chip.entregue { background: #1e6b3a; color: #fff; }
.dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; animation: blink 1.5s infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:.25} }

/* Body */
.tracking-body { padding-top: 3rem; position: relative; z-index: 2; }

/* Back button */
.back-btn { display: inline-flex; align-items: center; gap: 0.5rem; background: none; border: none; font-family: inherit; font-size: 0.75rem; font-weight: 800; letter-spacing: 1px; cursor: pointer; opacity: 0.55; transition: opacity 0.15s; margin-bottom: 1.5rem; padding: 0; }
.back-btn:hover { opacity: 1; }

/* Picker */
.picker-empty { text-align: center; padding: 3rem 1rem; opacity: 0.5; font-size: 0.95rem; display: flex; flex-direction: column; align-items: center; gap: 1rem; }
.btn-explore { display: inline-block; padding: 0.85rem 1.75rem; border-radius: var(--radius-full); background: #fff; color: var(--color-text); font-weight: 800; font-size: 0.85rem; text-decoration: none; }

.picker-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 1rem; }
.picker-card { background: var(--color-white); border-radius: var(--radius-lg); padding: 1.5rem; text-align: left; border: 2px solid transparent; cursor: pointer; font-family: inherit; transition: border-color 0.15s, transform 0.15s, box-shadow 0.15s; box-shadow: 0 4px 16px rgba(0,0,0,0.04); }
.picker-card:hover { border-color: rgba(26,22,20,0.2); transform: translateY(-2px); box-shadow: 0 8px 24px rgba(0,0,0,0.08); }
.picker-card.active { border-color: var(--color-text); }
.pk-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.6rem; }
.pk-number { font-size: 0.65rem; font-weight: 800; letter-spacing: 1.5px; opacity: 0.4; }
.pk-status { font-size: 0.6rem; font-weight: 800; letter-spacing: 1px; padding: 0.25rem 0.6rem; border-radius: 99px; background: rgba(26,22,20,0.08); }
.pk-status.em_transito, .pk-status.em_recolha { background: #fde4d0; color: #c94a0c; }
.pk-status.entregue { background: #c9ebd8; color: #1a6b3a; }
.pk-store { font-size: 1rem; font-weight: 900; margin-bottom: 1rem; }
.pk-bottom { display: flex; justify-content: space-between; align-items: center; }
.pk-date { font-size: 0.7rem; opacity: 0.45; font-weight: 600; }
.pk-total { font-size: 1rem; font-weight: 900; }

/* Metrics */
.metric-strip { display: flex; align-items: stretch; background: #fff; border-radius: 20px; overflow: hidden; margin-bottom: 1.25rem; box-shadow: 0 4px 24px rgba(0,0,0,0.07); }
.metric { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; padding: 1.35rem 0.75rem; text-align: center; }
.metric-sep { width: 1px; background: rgba(0,0,0,0.07); margin: 0.75rem 0; }
.metric-label { font-size: 0.5rem; font-weight: 700; letter-spacing: 1.5px; text-transform: uppercase; opacity: 0.4; margin-bottom: 0.3rem; }
.metric-value { font-size: 1.6rem; font-weight: 900; letter-spacing: -0.03em; line-height: 1; }
.metric-value small { font-size: 0.65rem; font-weight: 700; opacity: 0.45; margin-left: 2px; }
.speed-val { font-size: 1rem; letter-spacing: -0.01em; }
.metric.highlight { background: #1a1614; color: #fff; flex: 1.2; border-radius: 16px; margin: -2px; z-index: 2; box-shadow: 0 0 0 2px #fff inset; }
.metric.highlight .metric-label { color: rgba(255,255,255,0.5); opacity: 1; }

/* Map */
.map-card { background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.07); margin-bottom: 1.25rem; }
.map-wrapper { position: relative; height: 400px; }
.map-canvas { width: 100%; height: 100%; background: #f0ede8; }
.floating-eta { position: absolute; top: 1.25rem; right: 1.25rem; background: #1a1614; color: #fff; padding: 0.55rem 1rem; border-radius: 100px; display: flex; align-items: center; gap: 5px; z-index: 400; box-shadow: 0 6px 20px rgba(0,0,0,0.2); }
.eta-number { font-size: 1.2rem; font-weight: 900; }
.eta-unit { font-size: 0.6rem; font-weight: 700; opacity: 0.55; }

/* Bottom row */
.bottom-row { display: grid; grid-template-columns: 1fr 320px; gap: 1.25rem; }
.card-label { font-size: 0.55rem; font-weight: 800; letter-spacing: 2px; opacity: 0.35; margin-bottom: 1.5rem; }

/* Timeline */
.timeline-card { background: #fff; border-radius: 20px; padding: 2rem; box-shadow: 0 4px 24px rgba(0,0,0,0.07); }
.timeline { display: flex; align-items: flex-start; justify-content: space-between; }
.tl-step { display: flex; flex-direction: column; align-items: center; flex: 1; text-align: center; position: relative; z-index: 2; }
.tl-dot { width: 2.75rem; height: 2.75rem; border-radius: 50%; background: #f0ede8; display: flex; align-items: center; justify-content: center; font-size: 0.75rem; font-weight: 800; color: rgba(0,0,0,0.3); margin-bottom: 0.6rem; transition: all 0.4s ease; }
.tl-step.done .tl-dot { background: #1a1614; color: #fff; }
.tl-step.active .tl-dot { background: #c94a0c; color: #fff; box-shadow: 0 0 0 6px rgba(201,74,12,0.14); }
.tl-title { font-size: 0.65rem; font-weight: 700; letter-spacing: 0.3px; margin-bottom: 0.15rem; }
.tl-time { font-size: 0.6rem; font-weight: 600; opacity: 0.35; }
.tl-title.muted, .tl-time.muted { opacity: 0.28; }
.tl-line { flex: 1; height: 2px; background: #eae6e1; margin: 0 -12px; position: relative; top: 1.375rem; z-index: 1; transition: background 0.5s; }
.tl-line.done { background: #1a1614; }
.tl-line.active { background: linear-gradient(90deg, #c94a0c 50%, #eae6e1 50%); }

/* Delivery address card */
.courier-card { background: #fff; border-radius: 20px; padding: 2rem; box-shadow: 0 4px 24px rgba(0,0,0,0.07); display: flex; flex-direction: column; }
.addr-block { flex: 1; margin-bottom: 1.5rem; }
.addr-label { font-size: 0.65rem; font-weight: 800; letter-spacing: 1.5px; opacity: 0.45; margin-bottom: 0.35rem; }
.addr-street { font-size: 1rem; font-weight: 700; line-height: 1.4; }
.addr-city { font-size: 0.8rem; opacity: 0.5; margin-top: 0.2rem; }
.addr-missing { flex: 1; font-size: 0.85rem; opacity: 0.45; }
.btn-contact { display: flex; align-items: center; justify-content: center; gap: 0.5rem; background: #1a1614; color: #fff; text-decoration: none; padding: 0.85rem 1rem; border-radius: 100px; font-size: 0.75rem; font-weight: 800; letter-spacing: 0.3px; transition: transform 0.15s, box-shadow 0.15s; margin-top: auto; }
.btn-contact:hover { transform: translateY(-2px); box-shadow: 0 8px 20px rgba(26,22,20,0.2); }

@media (max-width: 1024px) { .bottom-row { grid-template-columns: 1fr; } }
@media (max-width: 900px) {
  .metric-strip { flex-wrap: wrap; }
  .metric { min-width: 45%; }
  .metric-sep { display: none; }
  .metric.highlight { margin: 0; border-radius: 12px; flex: 1 0 45%; }
  .map-wrapper { height: 300px; }
}
@media (max-width: 600px) {
  .hero-title { font-size: 2rem; }
  .picker-grid { grid-template-columns: 1fr; }
  .timeline-card { padding: 1.5rem; }
  .timeline { flex-direction: column; gap: 0.75rem; align-items: flex-start; }
  .tl-step { flex-direction: row; width: 100%; text-align: left; gap: 0.75rem; }
  .tl-dot { margin-bottom: 0; flex-shrink: 0; }
  .tl-line { display: none; }
}
</style>
