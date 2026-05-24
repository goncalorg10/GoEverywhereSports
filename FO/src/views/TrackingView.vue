<script setup>
import { onMounted, onUnmounted, ref, computed, watch } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { orderService, productService } from '@/services/api'
import { isLoggedIn } from '@/stores/auth'
import { getCourierLocation } from '@/utils/courierLocations'
import ChatPanel from '@/components/ChatPanel.vue'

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
const activeOrders = computed(() => orders.value.filter(o => ACTIVE_STATUSES.includes(o.orderStatus)))

const currentStatusLabel = computed(() =>
  STATUS_LABELS[activeOrder.value?.orderStatus] || activeOrder.value?.orderStatus || '—'
)

const tlStep = computed(() => {
  const map = { pendente: 0, confirmado: 1, atribuido: 2, em_recolha: 3, em_transito: 4, no_destino: 5, entregue: 6, cancelado: -1, rejeitado: -1 }
  return map[activeOrder.value?.orderStatus] ?? 0
})

function fmt(n) { return '€' + (n || 0).toFixed(2).replace('.', ',') }
function formatDate(iso) {
  return iso ? new Date(iso).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' }) : '—'
}

const STATUS_LIGHT_COLORS = {
  pendente:    { bg: '#F1F5F9', color: '#475569', dot: '#94A3B8' },
  confirmado:  { bg: '#EFF6FF', color: '#1D4ED8', dot: '#3B82F6' },
  atribuido:   { bg: '#EEF2FF', color: '#4338CA', dot: '#818CF8' },
  em_recolha:  { bg: '#FFFBEB', color: '#92400E', dot: '#F59E0B' },
  em_transito: { bg: '#FFF7ED', color: '#9A3412', dot: '#F97316' },
  no_destino:  { bg: '#F0FDFA', color: '#0F766E', dot: '#14B8A6' },
  entregue:    { bg: '#F0FDF4', color: '#166534', dot: '#22C55E' },
  trocado:     { bg: '#FAF5FF', color: '#6B21A8', dot: '#A855F7' },
  cancelado:   { bg: '#FEF2F2', color: '#991B1B', dot: '#EF4444' },
  rejeitado:   { bg: '#FFF1F2', color: '#9F1239', dot: '#F43F5E' },
}
const STATUS_DARK_COLORS = {
  pendente:    { bg: 'rgba(148,163,184,0.15)', color: '#94A3B8' },
  confirmado:  { bg: 'rgba(59,130,246,0.2)',   color: '#93C5FD' },
  atribuido:   { bg: 'rgba(129,140,248,0.2)',  color: '#A5B4FC' },
  em_recolha:  { bg: 'rgba(245,158,11,0.2)',   color: '#FCD34D' },
  em_transito: { bg: 'rgba(249,115,22,0.2)',   color: '#FDBA74' },
  no_destino:  { bg: 'rgba(20,184,166,0.2)',   color: '#5EEAD4' },
  entregue:    { bg: 'rgba(34,197,94,0.2)',    color: '#86EFAC' },
  trocado:     { bg: 'rgba(168,85,247,0.2)',   color: '#D8B4FE' },
  cancelado:   { bg: 'rgba(239,68,68,0.2)',    color: '#FCA5A5' },
  rejeitado:   { bg: 'rgba(244,63,94,0.2)',    color: '#FDA4AF' },
}
const FALLBACK_DARK = { bg: 'rgba(148,163,184,0.15)', color: '#94A3B8' }
const FALLBACK_LIGHT = { bg: '#F1F5F9', color: '#475569', dot: '#94A3B8' }

function heroChipStyle(status) {
  const c = STATUS_DARK_COLORS[status] ?? FALLBACK_DARK
  return { background: c.bg, color: c.color }
}
function pkChipStyle(status) {
  const c = STATUS_LIGHT_COLORS[status] ?? FALLBACK_LIGHT
  return { background: c.bg, color: c.color }
}
function pkDotColor(status) {
  return (STATUS_DARK_COLORS[status] ?? FALLBACK_DARK).color
}

const STRAPI_URL = 'http://localhost:1337'
function strapiUrl(url) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${STRAPI_URL}${url}`
}

// ── Load orders ───────────────────────────────────────────
onMounted(async () => {
  if (!isLoggedIn.value) { router.replace('/login'); return }
  try {
    const res = await orderService.getMyOrders()
    orders.value = res.data || []

    // Fetch product images directly (deep nested populate is blocked for customer role)
    const productIds = new Set()
    orders.value
      .filter(o => ACTIVE_STATUSES.includes(o.orderStatus))
      .forEach(o => o.items?.forEach(item => { if (item.product?.documentId) productIds.add(item.product.documentId) }))

    if (productIds.size > 0) {
      const productMap = {}
      await Promise.all([...productIds].map(async id => {
        try {
          const r = await productService.getOne(id)
          const p = r.data ?? r
          if (p?.documentId) productMap[p.documentId] = p
        } catch {}
      }))
      orders.value = orders.value.map(o => ({
        ...o,
        items: o.items?.map(item => ({
          ...item,
          product: item.product ? { ...item.product, image: productMap[item.product.documentId]?.image ?? null } : item.product
        }))
      }))
    }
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
  if (['pendente', 'confirmado', 'atribuido', 'em_recolha', 'em_transito', 'no_destino'].includes(order.orderStatus)) {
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
      icon: mkIcon('#1a1614', '#fff', `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#EACFA8" stroke-width="2"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/></svg>`)
    }).addTo(mapInstance)
      .bindTooltip(`<div style="background:#EACFA8;color:#1a1614;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">${courierName}</div>`,
        { permanent: true, direction: 'top', offset: [0, -22], className: 'leaflet-tooltip-clean' })
  }

  // Store marker
  window.L.marker(storeCoords, {
    icon: mkIcon('#fff', '#1a1614', `<svg width="16" height="16" viewBox="2 1.5 20 20" fill="none" stroke="#1a1614" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg>`)
  }).addTo(mapInstance)
    .bindTooltip(`<div style="background:#1a1614;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">${order.store?.name ?? 'Loja'}</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 12], className: 'leaflet-tooltip-clean' })

  // Delivery marker
  window.L.marker(deliveryCoords, {
    icon: mkIcon('#fff', '#1a1614', `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#1a1614" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`)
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
  <div :class="['tracking-page', { 'picker-mode': inPicker }]">

    <!-- Hero -->
    <div class="tracking-hero">
      <div class="container hero-inner">
        <div class="hero-top-row">
          <div v-if="activeOrder" class="hero-badges">
            <span class="order-badge">#{{ activeOrder.orderNumber }}</span>
            <span class="status-chip" :style="heroChipStyle(activeOrder.orderStatus)">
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
    <div v-if="!activeOrder" class="picker-section">
      <div class="container">
        <div v-if="loading" class="picker-empty">A carregar encomendas…</div>

        <div v-else-if="activeOrders.length === 0" class="picker-empty">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <p>Nenhuma encomenda em curso.</p>
          <RouterLink to="/orders" class="btn-explore">Ver histórico →</RouterLink>
        </div>

        <div v-else class="picker-grid">
          <button
            v-for="order in activeOrders"
            :key="order.documentId"
            class="picker-card"
            @click="selectOrder(order)"
          >
            <!-- Number + chip -->
            <div class="pk-top">
              <span class="pk-number">ENCOMENDA #{{ order.orderNumber }}</span>
              <span class="pk-chip" :style="heroChipStyle(order.orderStatus)">
                <span class="pk-dot" :style="{ background: pkDotColor(order.orderStatus) }"></span>
                {{ STATUS_LABELS[order.orderStatus] || order.orderStatus }}
              </span>
            </div>

            <!-- Store -->
            <h3 class="pk-store">{{ order.store?.name || '—' }}</h3>

            <!-- Products -->
            <div class="pk-items">
              <template v-if="order.items?.length">
                <div v-for="(item, i) in order.items.slice(0, 2)" :key="i" class="pk-item">
                  <div class="pk-item-img">
                    <img v-if="item.product?.image?.url" :src="strapiUrl(item.product.image.url)" :alt="item.product?.name" />
                    <svg v-else width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.4"><path d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                  </div>
                  <div class="pk-item-info">
                    <span class="pk-item-name">{{ item.product?.name || 'Produto' }}</span>
                    <span class="pk-item-qty">×{{ item.quantity }}</span>
                  </div>
                </div>
                <p v-if="order.items.length > 2" class="pk-more-label">+{{ order.items.length - 2 }} mais artigos</p>
              </template>
            </div>

            <!-- Footer -->
            <div class="pk-footer">
              <span class="pk-date">{{ formatDate(order.createdAt) }}</span>
              <div class="pk-footer-end">
                <span class="pk-total">{{ fmt(order.total) }}</span>
                <span class="pk-arrow">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>
                </span>
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>

    <!-- Tracking detail -->
    <div v-else class="tracking-body container">
      <button class="back-btn" @click="backToPicker">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>
        Outras encomendas
      </button>

      <!-- Métricas + Chat -->
      <div :class="['top-section', { 'top-section--chat': activeOrder.courier }]">
        <div class="metrics-grid">
          <div class="mc">
            <span class="mc-label">Tempo Inicial</span>
            <span class="mc-value">{{ activeOrder.etaMinutes || '—' }}<small v-if="activeOrder.etaMinutes"> min</small></span>
          </div>
          <div class="mc">
            <span class="mc-label">Distância</span>
            <span class="mc-value">{{ (activeOrder.totalDistanceKm ?? activeOrder.distanceKm)?.toFixed(1) || '—' }}<small v-if="activeOrder.totalDistanceKm ?? activeOrder.distanceKm"> km</small></span>
          </div>
          <div class="mc mc--highlight">
            <span class="mc-label">Tempo Restante</span>
            <span class="mc-value">{{ (activeOrder.currentEta ?? activeOrder.etaMinutes) || '—' }}<small v-if="activeOrder.currentEta ?? activeOrder.etaMinutes"> min</small></span>
          </div>
          <div class="mc">
            <span class="mc-label">Prioridade</span>
            <span class="mc-value mc-value--sm">{{ activeOrder.priority?.toUpperCase() || '—' }}</span>
          </div>
          <div class="mc">
            <span class="mc-label">Total</span>
            <span class="mc-value mc-value--sm">{{ fmt(activeOrder.total) }}</span>
          </div>
        </div>

        <div v-if="activeOrder.courier" class="chat-float-anchor">
          <ChatPanel :orderId="activeOrder.documentId" />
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

      <!-- Bottom row: timeline | address+chat -->
      <div class="bottom-row">
        <!-- Timeline -->
        <div class="timeline-card">
          <h3 class="card-label">ESTADO DA ENTREGA</h3>
          <div class="timeline">
            <!-- 1. Encomenda realizada (pendente) — sempre concluído -->
            <div class="tl-step" :class="{ done: tlStep >= 0 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 0" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>1</span>
              </div>
              <div class="tl-content"><p class="tl-title">Encomenda realizada</p><p class="tl-time">{{ formatDate(activeOrder.createdAt) }}</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 1 }"></div>

            <!-- 2. Encomenda confirmada (confirmado) — aceite no BO -->
            <div class="tl-step" :class="{ done: tlStep >= 2, active: tlStep === 1 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 2" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>2</span>
              </div>
              <div class="tl-content"><p class="tl-title">Encomenda confirmada</p><p class="tl-time">—</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 2, active: tlStep === 2 }"></div>

            <!-- 3. Estafeta atribuído (atribuido) -->
            <div class="tl-step" :class="{ done: tlStep >= 3, active: tlStep === 2 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 3" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>3</span>
              </div>
              <div class="tl-content"><p class="tl-title">Estafeta atribuído</p><p class="tl-time">—</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 3, active: tlStep === 3 }"></div>

            <!-- 4. Recolha na loja (em_recolha) -->
            <div class="tl-step" :class="{ done: tlStep >= 4, active: tlStep === 3 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 4" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>4</span>
              </div>
              <div class="tl-content"><p class="tl-title">Recolha na loja</p><p class="tl-time">—</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 4, active: tlStep === 4 }"></div>

            <!-- 5. Em trânsito (em_transito) -->
            <div class="tl-step" :class="{ done: tlStep >= 5, active: tlStep === 4 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 5" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>5</span>
              </div>
              <div class="tl-content"><p class="tl-title">Em trânsito</p><p class="tl-time">{{ tlStep === 4 ? ((activeOrder.currentEta ?? activeOrder.etaMinutes) + ' min') : '—' }}</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 5, active: tlStep === 5 }"></div>

            <!-- 6. No destino (no_destino) -->
            <div class="tl-step" :class="{ done: tlStep >= 6, active: tlStep === 5 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 6" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>6</span>
              </div>
              <div class="tl-content"><p class="tl-title" :class="{ muted: tlStep < 5 }">No destino</p><p class="tl-time" :class="{ muted: tlStep < 5 }">{{ tlStep === 5 ? 'Chegou' : '—' }}</p></div>
            </div>

            <div class="tl-line" :class="{ done: tlStep >= 6 }"></div>

            <!-- 7. Entregue -->
            <div class="tl-step" :class="{ done: tlStep >= 6 }">
              <div class="tl-dot">
                <svg v-if="tlStep >= 6" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><polyline points="20 6 9 17 4 12"/></svg>
                <span v-else>7</span>
              </div>
              <div class="tl-content"><p class="tl-title" :class="{ muted: tlStep < 6 }">Entregue</p><p class="tl-time" :class="{ muted: tlStep < 6 }">{{ tlStep >= 6 ? '✓' : '—' }}</p></div>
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
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.tracking-page { min-height: 100vh; padding-bottom: 5rem; }
.tracking-page.picker-mode { background: #1a1614; padding-bottom: 0; margin-bottom: -4rem; }

/* Hero */
.tracking-hero { background: #1a1614; padding: 2.5rem 0 3rem; margin-bottom: 0; }
.hero-inner { display: flex; flex-direction: column; gap: 1rem; }
.hero-top-row { display: flex; align-items: center; justify-content: space-between; gap: 1rem; }
.hero-logo { height: 36px; width: auto; object-fit: contain; filter: brightness(0) invert(1); opacity: 0.9; }
.hero-badges { display: flex; align-items: center; gap: 0.6rem; }
.order-badge { font-size: 0.65rem; font-weight: 700; letter-spacing: 1.5px; color: rgba(255,255,255,0.35); }
.hero-title { font-size: clamp(2.5rem, 5vw, 4rem); font-weight: 900; letter-spacing: -0.04em; line-height: 1; color: #fff; }
.hero-sub { font-size: 0.9rem; color: rgba(255,255,255,0.4); font-weight: 500; }

/* Status chip (on dark hero bg) */
.status-chip { display: inline-flex; align-items: center; gap: 0.35rem; font-size: 0.6rem; font-weight: 800; letter-spacing: 1.2px; padding: 0.35rem 0.85rem; border-radius: 100px; text-transform: uppercase; }
.dot { width: 5px; height: 5px; border-radius: 50%; background: currentColor; animation: blink 1.5s infinite; }
@keyframes blink { 0%,100%{opacity:1} 50%{opacity:.25} }

/* Body (tracking detail) */
.tracking-body { padding-top: 3rem; position: relative; z-index: 2; }

/* Back button */
.back-btn { display: inline-flex; align-items: center; gap: 0.5rem; background: none; border: none; font-family: inherit; font-size: 0.75rem; font-weight: 800; letter-spacing: 1px; cursor: pointer; color: var(--color-text); opacity: 0.5; transition: opacity 0.15s; margin-bottom: 1.5rem; padding: 0; }
.back-btn:hover { opacity: 1; }

/* ── Picker section (dark, continuation of hero) ─────── */
.picker-section {
  background: #1a1614;
  padding: 2rem 0 5rem;
}

.picker-empty {
  text-align: center;
  padding: 4rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  font-size: 0.95rem;
  color: rgba(255,255,255,0.35);
}
.btn-explore {
  display: inline-block;
  padding: 0.85rem 1.75rem;
  border-radius: var(--radius-full);
  background: rgba(255,255,255,0.1);
  border: 1px solid rgba(255,255,255,0.15);
  color: #fff;
  font-weight: 800;
  font-size: 0.85rem;
  text-decoration: none;
  transition: background 0.15s;
}
.btn-explore:hover { background: rgba(255,255,255,0.17); }

.picker-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 1rem;
}

/* Glass card on dark background */
.picker-card {
  position: relative;
  display: flex;
  flex-direction: column;
  background: rgba(255,255,255,0.11);
  backdrop-filter: blur(24px);
  -webkit-backdrop-filter: blur(24px);
  border: 1px solid rgba(255,255,255,0.16);
  border-radius: 20px;
  padding: 2rem;
  min-height: 290px;
  text-align: left;
  cursor: pointer;
  font-family: inherit;
  color: rgba(255,255,255,0.9);
  overflow: hidden;
  transition: background 0.2s, transform 0.2s, box-shadow 0.2s, border-color 0.2s;
  box-shadow: 0 4px 24px rgba(0,0,0,0.25), inset 0 1px 0 rgba(255,255,255,0.14);
}
.picker-card:hover {
  background: rgba(255,255,255,0.17);
  transform: translateY(-3px);
  box-shadow: 0 14px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.22);
  border-color: rgba(255,255,255,0.24);
}

/* Top row */
.pk-top { display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.75rem; }
.pk-number { font-size: 0.52rem; font-weight: 800; letter-spacing: 2px; color: rgba(255,255,255,0.28); }

/* Status chip */
.pk-chip {
  display: inline-flex; align-items: center; gap: 0.35rem;
  font-size: 0.5rem; font-weight: 800; letter-spacing: 0.8px;
  padding: 0.28rem 0.65rem; border-radius: 99px; text-transform: uppercase;
}
.pk-dot { width: 4px; height: 4px; border-radius: 50%; flex-shrink: 0; }

/* Store name */
.pk-store {
  font-size: 1.1rem; font-weight: 900; color: #fff;
  margin-bottom: 0.875rem; line-height: 1.2;
}

/* Products */
.pk-items {
  display: flex; flex-direction: column; gap: 0.5rem;
  margin-bottom: auto; padding-bottom: 1.25rem;
}
.pk-item {
  display: flex; align-items: center; gap: 0.625rem;
}
.pk-item-img {
  width: 56px; height: 56px; border-radius: 10px; overflow: hidden; flex-shrink: 0;
  background: rgba(255,255,255,0.08);
  border: 1px solid rgba(255,255,255,0.08);
  display: flex; align-items: center; justify-content: center;
}
.pk-item-img img { width: 100%; height: 100%; object-fit: cover; }
.pk-item-info { display: flex; align-items: center; justify-content: space-between; flex: 1; min-width: 0; gap: 0.5rem; }
.pk-item-name { font-size: 0.78rem; font-weight: 700; color: rgba(255,255,255,0.72); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pk-item-qty { font-size: 0.65rem; font-weight: 700; color: rgba(255,255,255,0.3); flex-shrink: 0; }
.pk-more-label { font-size: 0.6rem; color: rgba(255,255,255,0.28); font-weight: 700; padding-left: calc(56px + 0.625rem); }

/* Footer */
.pk-footer { display: flex; justify-content: space-between; align-items: center; margin-top: auto; }
.pk-footer-end { display: flex; align-items: center; gap: 0.55rem; }
.pk-date  { font-size: 0.65rem; color: rgba(255,255,255,0.3); font-weight: 600; }
.pk-total { font-size: 1.15rem; font-weight: 900; color: #fff; letter-spacing: -0.02em; }
.pk-arrow { color: rgba(255,255,255,0.22); display: flex; align-items: center; transition: color 0.2s, transform 0.2s; }
.picker-card:hover .pk-arrow { color: rgba(255,255,255,0.65); transform: translateX(3px); }

/* Top section: métricas + chat lado a lado */
.top-section { margin-bottom: 1.25rem; }
.top-section--chat {
  display: grid;
  grid-template-columns: 1fr 280px;
  gap: 0.75rem;
  align-items: stretch;
}

/* Métricas */
.metrics-grid {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 0.75rem;
}
.mc {
  background: #fff;
  border-radius: 18px;
  padding: 1.1rem 0.75rem 1rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 0.3rem;
  box-shadow: 0 4px 16px rgba(0,0,0,0.05);
}
.mc--highlight {
  background: #1a1614;
  color: #fff;
  box-shadow: 0 8px 28px rgba(26,22,20,0.22);
}
.mc-label {
  font-size: 0.48rem;
  font-weight: 700;
  letter-spacing: 1.4px;
  text-transform: uppercase;
  opacity: 0.38;
}
.mc--highlight .mc-label { opacity: 0.55; }
.mc-value {
  font-size: 1.55rem;
  font-weight: 900;
  letter-spacing: -0.03em;
  line-height: 1;
}
.mc-value small { font-size: 0.55rem; font-weight: 700; opacity: 0.45; margin-left: 1px; }
.mc-value--sm { font-size: 0.9rem; letter-spacing: 0.3px; }

/* Chat flutuante — mesma altura que as métricas, body flutua sobre o mapa */
.chat-float-anchor {
  position: relative;
  z-index: 500;
  height: 100%;
}
.chat-float-anchor :deep(.chat-panel) {
  margin-top: 0;
  height: 100%;
  border-radius: 18px;
  border-color: rgba(0,0,0,0.07);
  box-shadow: 0 4px 16px rgba(0,0,0,0.05);
  overflow: visible;
}
.chat-float-anchor :deep(.chat-toggle) {
  padding: 0.9rem 1.1rem;
  border-radius: 18px;
  height: 100%;
  box-sizing: border-box;
}
/* Quando aberto: toggle perde raio inferior, body ganha raio inferior */
.chat-float-anchor :deep(.chat-panel--open .chat-toggle) {
  border-radius: 18px 18px 0 0;
}
.chat-float-anchor :deep(.chat-body) {
  position: absolute;
  top: 100%;
  left: 0;
  right: 0;
  background: #fff;
  border: 1px solid rgba(0,0,0,0.08);
  border-top: none;
  border-radius: 0 0 18px 18px;
  box-shadow: 0 16px 40px rgba(0,0,0,0.14);
  z-index: 1;
}
.chat-float-anchor :deep(.msgs) { height: 220px; }

/* Map */
.map-card { background: #fff; border-radius: 20px; overflow: hidden; box-shadow: 0 4px 24px rgba(0,0,0,0.07); margin-bottom: 1.25rem; }
.map-wrapper { position: relative; height: 400px; }
.map-canvas { width: 100%; height: 100%; background: #f0ede8; }
.floating-eta { position: absolute; top: 1.25rem; right: 1.25rem; background: #1a1614; color: #fff; padding: 0.55rem 1rem; border-radius: 100px; display: flex; align-items: center; gap: 5px; z-index: 400; box-shadow: 0 6px 20px rgba(0,0,0,0.2); }
.eta-number { font-size: 1.2rem; font-weight: 900; }
.eta-unit { font-size: 0.6rem; font-weight: 700; opacity: 0.55; }

/* Bottom row */
.bottom-row { display: grid; grid-template-columns: 1fr 260px; gap: 1.25rem; align-items: stretch; }
.card-label { font-size: 0.5rem; font-weight: 800; letter-spacing: 2px; opacity: 0.3; margin-bottom: 1rem; }

/* Timeline */
.timeline-card { background: #fff; border-radius: 20px; padding: 1.5rem 1.75rem; box-shadow: 0 4px 16px rgba(0,0,0,0.05); }
.timeline { display: flex; align-items: flex-start; justify-content: space-between; }
.tl-step { display: flex; flex-direction: column; align-items: center; flex: 1; text-align: center; position: relative; z-index: 2; }
.tl-dot { position: relative; overflow: visible; width: 2rem; height: 2rem; border-radius: 50%; background: #f0ede8; display: flex; align-items: center; justify-content: center; font-size: 0.6rem; font-weight: 800; color: rgba(0,0,0,0.3); margin-bottom: 0.45rem; transition: background 0.4s ease, color 0.4s ease; }
.tl-step.done .tl-dot { background: #1a1614; color: #fff; }
.tl-step.active .tl-dot { background: #1a1614; color: #fff; }
.tl-step.active .tl-dot::before {
  content: '';
  position: absolute;
  inset: 0;
  border-radius: 50%;
  background: inherit;
  animation: tl-pulse 1.8s ease-out infinite;
  z-index: -1;
}
@keyframes tl-pulse {
  0%   { transform: scale(1);   opacity: 0.7; }
  100% { transform: scale(2.4); opacity: 0; }
}
.tl-title { font-size: 0.55rem; font-weight: 700; letter-spacing: 0.2px; margin-bottom: 0.1rem; }
.tl-time { font-size: 0.5rem; font-weight: 600; opacity: 0.3; }
.tl-title.muted, .tl-time.muted { opacity: 0.22; }
.tl-line { flex: 1; height: 2px; background: #eae6e1; margin: 0 -8px; position: relative; top: 1rem; z-index: 1; transition: background 0.5s; }
.tl-line.done { background: #1a1614; }
.tl-line.active { background: linear-gradient(90deg, #c94a0c 50%, #eae6e1 50%); }

/* Delivery address card — mesma altura que a timeline */
.courier-card { background: #fff; border-radius: 20px; padding: 1.5rem; box-shadow: 0 4px 16px rgba(0,0,0,0.05); }
.addr-block { margin-bottom: 0; }
.addr-label { font-size: 0.55rem; font-weight: 800; letter-spacing: 1.5px; opacity: 0.4; margin-bottom: 0.3rem; }
.addr-street { font-size: 0.9rem; font-weight: 700; line-height: 1.4; }
.addr-city { font-size: 0.75rem; opacity: 0.5; margin-top: 0.15rem; }
.addr-missing { font-size: 0.8rem; opacity: 0.4; }

@media (max-width: 1024px) { .bottom-row { grid-template-columns: 1fr; } }
@media (max-width: 900px) {
  .metrics-grid { grid-template-columns: repeat(3, 1fr); }
  .map-wrapper { height: 300px; }
}
@media (max-width: 600px) {
  .metrics-grid { grid-template-columns: repeat(2, 1fr); }
  .hero-title { font-size: 2rem; }
  .picker-grid { grid-template-columns: 1fr; }
  .timeline-card { padding: 1.25rem; }
  .timeline { flex-direction: column; gap: 0.6rem; align-items: flex-start; }
  .tl-step { flex-direction: row; width: 100%; text-align: left; gap: 0.65rem; }
  .tl-dot { margin-bottom: 0; flex-shrink: 0; }
  .tl-line { display: none; }
}
</style>
