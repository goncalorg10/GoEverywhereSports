<template>
  <div class="detalhe">
    <header class="page-header">
      <h1 class="page-title">Encomendas</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <div v-if="loading" class="not-found"><p>A carregar…</p></div>

    <div v-else-if="!order" class="not-found">
      <p>Encomenda não encontrada.</p>
      <router-link to="/encomendas">← Voltar</router-link>
    </div>

    <div v-else class="content">

      <div class="main-wrap">
      <!-- ── Top section ── -->
      <section class="top-section">
        <div class="top-header">
          <div class="top-header-left">
            <router-link to="/encomendas" class="back-link">
              <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M15 19l-7-7 7-7"/></svg>
            </router-link>
            <h2 class="top-title">
              Encomenda <span class="order-num">#{{ order.orderNumber }}</span>
              <span v-if="order.isExchange" class="exchange-badge">TROCA</span>
            </h2>
          </div>
          <div class="eta-badge">
            <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/></svg>
            <span class="eta-text">ETA<br><span class="eta-value">{{ displayEta }}</span></span>
          </div>
        </div>

        <!-- Map -->
        <div class="map-wrap">
          <div id="map-detalhe" class="map-el"></div>
          <div class="stats-overlay">
            <div class="stat-row">
              <span class="stat-label">Tempo Inicial</span>
              <span class="stat-val">{{ order.etaMinutes != null ? `${order.etaMinutes} min` : '—' }}</span>
            </div>
            <div class="stat-row">
              <span class="stat-label">Distância</span>
              <span class="stat-val">{{ displayDistanceKm }}</span>
            </div>
            <div class="stat-row">
              <span class="stat-label">Tempo Restante</span>
              <span class="stat-val">{{ order.currentEta != null ? `${order.currentEta} min` : '—' }}</span>
            </div>
            <div class="stat-live">
              <div class="live-dot"></div>
              <span>{{ statusLabel }}</span>
            </div>
          </div>
        </div>

        <!-- Stepper -->
        <div class="stepper-wrap">
          <div class="stepper">
            <div class="stepper-line-bg"></div>
            <div class="stepper-line-fill" :style="{ width: `${Math.max(0, (orderStep - 1) / 3) * 100}%` }"></div>
            <div v-for="(step, i) in steps" :key="i" class="step">
              <div :class="['step-circle', orderStep > i+1 ? 'step-circle--done' : orderStep === i+1 ? 'step-circle--active' : 'step-circle--pending']">
                <component :is="'svg'" v-if="step.icon === 'check' || orderStep > i+1" width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.5" d="M5 13l4 4L19 7"/></component>
                <span v-else-if="step.icon === 'store'" v-html="storeIcon"></span>
                <span v-else-if="step.icon === 'bike'"  v-html="bikeIcon"></span>
                <span v-else-if="step.icon === 'home'"  v-html="homeIcon"></span>
              </div>
              <span :class="['step-label', orderStep >= i+1 ? 'step-label--active' : '']">{{ step.label }}</span>
            </div>
          </div>
        </div>

        <!-- Footer strip -->
        <div class="top-footer">
          <div class="footer-item">
            <span class="meta-label">Prioridade</span>
            <span class="meta-val">{{ PRIORITY_LABELS[order.priority] ?? order.priority ?? '—' }}</span>
          </div>
          <div class="footer-item footer-item--courier">
            <div class="courier-avatar">{{ courierInitials }}</div>
            <div>
              <span class="meta-label">Estafeta</span>
              <span class="meta-val">
                {{ courierName }}
                <template v-if="order.courier?.rating"> · {{ order.courier.rating }} <span class="star">★</span></template>
              </span>
            </div>
          </div>
          <div class="status-chip" :style="statusChipStyle(order.orderStatus)">
            <div class="chip-dot" :style="{ background: statusDotColor(order.orderStatus) }"></div>
            <span>{{ statusLabel }}</span>
          </div>
        </div>
      </section>

      <!-- ── Bottom card ── -->
      <div class="bottom-card">
        <div class="bottom-grid">

          <!-- Left: info sections -->
          <div class="col-left">

            <div class="inner-section">
              <div class="inner-hd">
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
                <span>Cliente</span>
              </div>
              <div class="field-group">
                <span class="field-label">Nome</span>
                <span class="field-val">{{ order.user?.username ?? order.user?.email ?? '—' }}</span>
              </div>
              <div class="field-group">
                <span class="field-label">Email</span>
                <span class="field-val field-muted">{{ order.user?.email ?? '—' }}</span>
              </div>
              <div class="field-group">
                <span class="field-label">Data do Pedido</span>
                <span class="field-val">{{ formatDate(order.createdAt) }}</span>
              </div>
            </div>

            <div class="inner-section inner-section--grow">
              <div class="inner-hd">
                <svg width="13" height="13" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
                <span>Percurso</span>
              </div>
              <div class="route-list">
                <div class="route-point">
                  <div class="rp-dot rp-dot--origin"><div class="rp-dot-inner"></div></div>
                  <div class="rp-body">
                    <span class="field-label">Recolha</span>
                    <span class="field-val">{{ order.store?.name ?? '—' }}</span>
                    <span class="field-muted-sm">{{ order.store?.address ?? '—' }}</span>
                  </div>
                </div>
                <div class="route-connector"></div>
                <div class="route-point">
                  <div class="rp-dot rp-dot--dest"><div class="rp-dot-inner"></div></div>
                  <div class="rp-body">
                    <span class="field-label">Entrega</span>
                    <span class="field-val">Destino</span>
                    <span class="field-muted-sm">{{ destAddress }}</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          <!-- Right: order summary -->
          <div class="col-right">

            <div class="inner-section summary-hd-row">
              <h2 class="summary-title">Resumo do Pedido</h2>
              <span class="summary-date">{{ formatDate(order.createdAt) }}</span>
            </div>

            <!-- Items -->
            <div class="summary-items">
              <template v-if="order.items?.length">
                <div v-for="item in order.items" :key="item.id" class="summary-item">
                  <div class="summary-item-img">
                    <img v-if="item.product?.image?.url" :src="imgUrl(item.product.image.url)" :alt="item.product?.name" />
                    <svg v-else width="28" height="28" fill="none" stroke="#9ca3af" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                  </div>
                  <div class="summary-item-body">
                    <span class="summary-item-name">{{ item.product?.name ?? item.productName ?? 'Artigo' }}</span>
                    <div class="summary-item-tags">
                      <span v-if="item.size" class="tag-size">{{ item.size }}</span>
                      <span v-if="item.quantity > 1" class="tag-qty">× {{ item.quantity }}</span>
                      <span class="tag-store">{{ order.store?.name }}</span>
                    </div>
                  </div>
                  <span class="summary-item-price">{{ item.unitPrice != null ? `€${Number(item.unitPrice).toFixed(2)}` : '' }}</span>
                </div>
              </template>
              <div v-else class="summary-item">
                <div class="summary-item-img">
                  <svg width="28" height="28" fill="none" stroke="#9ca3af" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"/></svg>
                </div>
                <div class="summary-item-body">
                  <span class="summary-item-name">Artigo desportivo</span>
                  <span class="tag-store">{{ order.store?.name }}</span>
                </div>
                <span class="summary-item-price">{{ order.subtotal != null ? `€${Number(order.subtotal).toFixed(2)}` : '—' }}</span>
              </div>
            </div>

            <!-- Pricing breakdown -->
            <div class="inner-section summary-pricing">
              <div class="pricing-row">
                <span class="pricing-label">Subtotal produto</span>
                <span class="pricing-val">{{ order.subtotal != null ? `€${Number(order.subtotal).toFixed(2)}` : '—' }}</span>
              </div>
              <div class="pricing-delivery">
                <div class="pricing-delivery-hd">
                  <span class="pricing-label">Entrega</span>
                  <span class="pricing-type-chip">{{ PRIORITY_LABELS[order.priority] ?? order.priority }}</span>
                </div>
                <div class="pricing-row pricing-row--sub">
                  <span>Distância</span>
                  <span>{{ displayDistanceKm }}</span>
                </div>
                <div class="pricing-row pricing-row--sub">
                  <span>Custo</span>
                  <span>{{ order.deliveryCost != null ? `€${Number(order.deliveryCost).toFixed(2)}` : '—' }}</span>
                </div>
              </div>
            </div>

            <!-- Grand total -->
            <div class="summary-grand">
              <span class="grand-label">Total</span>
              <span class="grand-val">{{ order.total != null ? `€${Number(order.total).toFixed(2)}` : '—' }}</span>
            </div>

          </div>
        </div>
      </div>
      </div> <!-- /main-wrap -->
    </div>
  </div>
</template>

<script setup>
import { onMounted, onUnmounted, computed, ref } from 'vue'
import { useRoute } from 'vue-router'
import { orderService } from '../services/api'
import { getCourierLocation } from '../utils/courierLocations'
import { STATUS_LABELS, statusChipStyle, statusDotColor } from '../utils/orderStatus'

const STRAPI = 'http://localhost:1337'
function imgUrl(url) {
  if (!url) return ''
  return url.startsWith('http') ? url : `${STRAPI}${url}`
}
function formatDate(d) {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('pt-PT', { day: '2-digit', month: 'short', year: 'numeric' })
}

const route  = useRoute()
const order  = ref(null)
const loading = ref(true)
let map              = null
let courierMarkerRef = null
let pollingInterval  = null
let routeWaypoints   = []
let currentIdx       = 0
let targetIdx        = 0
let foregroundPoly   = null
let bgPoly           = null
let staticPoly       = null
let animInterval     = null
let savedStoreCoords = null
let savedDestCoords  = null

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
    courierMarkerRef?.setLatLng([lat, lng])
    if (foregroundPoly) {
      const rem = routeWaypoints.slice(currentIdx)
      if (rem.length >= 2) foregroundPoly.setLatLngs(rem)
      else { foregroundPoly.remove(); foregroundPoly = null }
    }
  }, 150)
}

function initRouteAnim(waypoints) {
  routeWaypoints = waypoints; currentIdx = 0; targetIdx = 0
  bgPoly = window.L.polyline(waypoints, { color: '#1C1510', weight: 4, opacity: 0.18 }).addTo(map)
  foregroundPoly = window.L.polyline(waypoints, { color: '#1C1510', weight: 4, opacity: 0.9 }).addTo(map)
}

async function reinitForStatus(updated) {
  if (animInterval) { clearInterval(animInterval); animInterval = null }
  routeWaypoints = []; currentIdx = 0; targetIdx = 0
  ;[bgPoly, foregroundPoly, staticPoly].forEach(l => { if (l) try { map.removeLayer(l) } catch {} })
  bgPoly = null; foregroundPoly = null; staticPoly = null
  order.value = { ...order.value, orderStatus: updated.orderStatus,
    ...(updated.currentEta != null ? { currentEta: updated.currentEta } : {}) }
  const cPos = courierMarkerRef?.getLatLng()
  if (!cPos || !savedStoreCoords || !savedDestCoords) return
  const cc = { lat: cPos.lat, lng: cPos.lng }
  if (updated.orderStatus === 'em_transito') {
    const [c1, c2] = await Promise.all([fetchRoute(savedStoreCoords, cc), fetchRoute(cc, savedDestCoords)])
    if (c2.length > 0) c2[c2.length - 1] = [parseFloat(savedDestCoords.lat), parseFloat(savedDestCoords.lng)]
    staticPoly = window.L.polyline(c1, { color: '#9C7F59', weight: 4, opacity: 0.45 }).addTo(map)
    initRouteAnim(c2)
  } else if (updated.orderStatus === 'em_recolha') {
    const [c1, c2] = await Promise.all([fetchRoute(cc, savedStoreCoords), fetchRoute(savedStoreCoords, savedDestCoords)])
    if (c1.length > 0) c1[c1.length - 1] = [parseFloat(savedStoreCoords.lat), parseFloat(savedStoreCoords.lng)]
    staticPoly = window.L.polyline(c2, { color: '#9C7F59', weight: 4, opacity: 0.45 }).addTo(map)
    initRouteAnim(c1)
  } else if (updated.orderStatus === 'no_destino' || updated.orderStatus === 'entregue') {
    if (courierMarkerRef && savedDestCoords) {
      courierMarkerRef.setLatLng([parseFloat(savedDestCoords.lat), parseFloat(savedDestCoords.lng)])
    }
  }
}

const PRIORITY_LABELS = { economica: 'Económica', standard: 'Standard', express: 'Express', flash: 'Flash', ultra: 'Ultra' }
const statusLabel = computed(() => STATUS_LABELS[order.value?.orderStatus] ?? order.value?.orderStatus ?? '—')

const orderStep = computed(() => {
  const s = order.value?.orderStatus
  if (s === 'confirmado' || s === 'atribuido' || s === 'pendente') return 1
  if (s === 'em_recolha') return 2
  if (s === 'em_transito') return 3
  if (s === 'no_destino') return 3
  if (s === 'entregue') return 4
  return 0
})

const courierName    = computed(() => order.value?.courier?.user?.username ?? order.value?.courier?.user?.email ?? 'Sem estafeta')
const courierInitials = computed(() => courierName.value.split(' ').filter(Boolean).map(w => w[0]).slice(0, 2).join('').toUpperCase() || '?')
const destAddress    = computed(() => {
  const a = order.value?.deliveryAddress
  if (!a) return '—'
  return [a.address, a.city, a.postalCode].filter(Boolean).join(', ')
})
const displayDistanceKm = computed(() => {
  const km = order.value?.totalDistanceKm ?? order.value?.distanceKm
  return km != null ? `${km} km` : '—'
})
const displayEta = computed(() => {
  const v = order.value?.currentEta ?? order.value?.etaMinutes
  return v != null ? `${v} min` : '—'
})

const storeIcon = `<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg>`
const bikeIcon  = `<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/></svg>`
const homeIcon  = `<svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`

const steps = [
  { label: 'Pedido Confirmado', icon: 'check' },
  { label: 'Recolha Na Loja',   icon: 'store' },
  { label: 'A Caminho',         icon: 'bike'  },
  { label: 'Entregue',          icon: 'home'  },
]

async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`)
    const data = await res.json()
    return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng])
  } catch { return [[from.lat, from.lng], [to.lat, to.lng]] }
}

const geocodeCache = {}
async function geocode(addr) {
  if (!addr) return null
  if (geocodeCache[addr]) return geocodeCache[addr]
  try {
    const res  = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1&countrycodes=pt`, { headers: { 'Accept-Language': 'pt' } })
    const data = await res.json()
    if (data[0]) { const c = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }; geocodeCache[addr] = c; return c }
  } catch {}
  return null
}

async function getCoords(entity) {
  if (entity?.latitude && entity?.longitude) return { lat: parseFloat(entity.latitude), lng: parseFloat(entity.longitude) }
  const addr = [entity?.address, entity?.city, entity?.postalCode].filter(Boolean).join(', ')
  return addr ? await geocode(addr) : null
}

onMounted(async () => {
  try {
    const res = await orderService.getOneDetailed(route.params.id)
    order.value = res.data ?? res ?? null
  } catch (e) {
    console.error('Erro ao carregar encomenda:', e)
  } finally {
    loading.value = false
  }

  if (!order.value) return
  const o = order.value

  const storeCoords   = o.store          ? await getCoords(o.store)          : null
  const destCoords    = o.deliveryAddress ? await getCoords(o.deliveryAddress) : null
  const courierCoords = (o.courier?.latitude && o.courier?.longitude)
    ? { lat: parseFloat(o.courier.latitude), lng: parseFloat(o.courier.longitude) }
    : (o.courier?.user ? getCourierLocation(o.courier.user) : null)

  if (!storeCoords && !destCoords) return
  savedStoreCoords = storeCoords
  savedDestCoords  = destCoords

  const center = storeCoords && destCoords
    ? [(storeCoords.lat + destCoords.lat) / 2, (storeCoords.lng + destCoords.lng) / 2]
    : storeCoords ? [storeCoords.lat, storeCoords.lng] : [destCoords.lat, destCoords.lng]

  map = window.L.map('map-detalhe', { zoomControl: false }).setView(center, 13)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  const mkIcon = (bg, size, svgPath) => window.L.divIcon({
    className: '',
    html: `<div style="width:${size}px;height:${size}px;background:${bg};border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.25);border:3px solid #1C1510;">${svgPath}</div>`,
    iconSize: [size, size], iconAnchor: [size / 2, size / 2]
  })

  if (storeCoords) {
    window.L.marker([storeCoords.lat, storeCoords.lng], { icon: mkIcon('#fff', 36, `<svg width="16" height="16" fill="none" stroke="#1C1510" stroke-width="2" viewBox="2 1.5 20 20"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg>`) })
      .addTo(map)
      .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">${o.store.name}</div>`,
        { permanent: true, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' })
  }

  if (courierCoords) {
    courierMarkerRef = window.L.marker([courierCoords.lat, courierCoords.lng], { icon: mkIcon('#1C1510', 44, `<svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/></svg>`) })
      .addTo(map)
      .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">${courierName.value} · ${statusLabel.value}</div>`,
        { permanent: true, direction: 'top', offset: [0, -26], className: 'leaflet-tooltip-clean' })
  }

  if (destCoords) {
    window.L.marker([destCoords.lat, destCoords.lng], { icon: mkIcon('#fff', 36, `<svg width="16" height="16" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>`) })
      .addTo(map)
      .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">Destino</div>`,
        { permanent: true, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' })
  }

  if (storeCoords && destCoords && courierCoords) {
    if (o.orderStatus === 'em_transito') {
      const [c1, c2] = await Promise.all([fetchRoute(storeCoords, courierCoords), fetchRoute(courierCoords, destCoords)])
      if (c2.length > 0) c2[c2.length - 1] = [destCoords.lat, destCoords.lng]
      staticPoly = window.L.polyline(c1, { color: '#9C7F59', weight: 4, opacity: 0.45 }).addTo(map)
      if (courierMarkerRef) initRouteAnim(c2)
    } else if (o.orderStatus === 'em_recolha') {
      const [c1, c2] = await Promise.all([fetchRoute(courierCoords, storeCoords), fetchRoute(storeCoords, destCoords)])
      if (c1.length > 0) c1[c1.length - 1] = [storeCoords.lat, storeCoords.lng]
      staticPoly = window.L.polyline(c2, { color: '#9C7F59', weight: 4, opacity: 0.45 }).addTo(map)
      if (courierMarkerRef) initRouteAnim(c1)
    } else {
      window.L.polyline(await fetchRoute(storeCoords, destCoords), { color: '#1C1510', weight: 4, opacity: 0.7 }).addTo(map)
    }
  } else if (storeCoords && destCoords) {
    window.L.polyline(await fetchRoute(storeCoords, destCoords), { color: '#1C1510', weight: 4, opacity: 0.7 }).addTo(map)
  }

  // Poll every 2s — forward-only snap, smooth on-route animation
  if (['atribuido', 'em_recolha', 'em_transito', 'no_destino'].includes(o.orderStatus)) {
    pollingInterval = setInterval(async () => {
      try {
        const res = await orderService.getOneDetailed(route.params.id)
        const updated = res.data ?? res
        if (updated.orderStatus && updated.orderStatus !== order.value?.orderStatus) {
          await reinitForStatus(updated)
          return
        }
        if (updated.currentEta != null) {
          order.value = { ...order.value, currentEta: updated.currentEta }
        }
        const lat = parseFloat(updated?.courier?.latitude)
        const lng = parseFloat(updated?.courier?.longitude)
        if (!lat || !lng) return
        if (routeWaypoints.length) {
          const newTarget = nearestForwardWaypoint(currentIdx, lat, lng)
          if (newTarget > targetIdx) { targetIdx = newTarget; startRouteAnimation() }
        } else if (courierMarkerRef) {
          courierMarkerRef.setLatLng([lat, lng])
        }
      } catch {}
    }, 2000)
  }
})
onUnmounted(() => {
  if (animInterval) clearInterval(animInterval)
  if (pollingInterval) clearInterval(pollingInterval)
  if (map) { map.remove(); map = null }
})
</script>

<style scoped>
/* ── Base ─────────────────────────────────────────────── */
.detalhe     { display:flex; flex-direction:column; gap:1.5rem; padding-bottom:2.5rem; }
.page-header { display:flex; align-items:center; justify-content:space-between; }
.page-title  { font-size:2rem; font-weight:800; color:#111; letter-spacing:-0.02em; }
.header-logo { height:2.5rem; width:auto; object-fit:contain; }
.not-found   { display:flex; flex-direction:column; align-items:center; justify-content:center; padding:5rem 0; color:#9ca3af; gap:1rem; }
.not-found a { font-size:0.875rem; font-weight:700; color:#2D241C; text-decoration:none; }

/* ── Main wrap ────────────────────────────────────────── */
.main-wrap {
  display: flex;
  flex-direction: column;
  border-radius: 1.5rem;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
}

/* ── Top section ──────────────────────────────────────── */
.top-section { background:#D8D0C5; border-radius: 0; overflow:hidden; }

.top-header      { padding:1.25rem 2rem; display:flex; align-items:center; justify-content:space-between; }
.top-header-left { display:flex; align-items:center; gap:0.75rem; }
.back-link {
  display:flex; align-items:center; justify-content:center;
  width:2rem; height:2rem; border-radius:50%;
  background:rgba(0,0,0,0.08); color:#2D241C;
  text-decoration:none; transition:background 0.15s;
  flex-shrink:0;
}
.back-link:hover { background:rgba(0,0,0,0.16); }
.top-title   { font-size:1.125rem; font-weight:700; text-transform:uppercase; letter-spacing:0.08em; color:#2D241C; display:flex; align-items:center; gap:0.5rem; flex-wrap:wrap; }
.order-num   { color:#5C3D1E; }
.exchange-badge { display:inline-block; background:#7C3AED; color:#fff; font-size:0.5rem; font-weight:800; padding:2px 8px; border-radius:99px; letter-spacing:0.08em; vertical-align:middle; text-transform:uppercase; }
.eta-badge   { background:#2D241C; color:#fff; padding:0.5rem 1.25rem; border-radius:9999px; display:flex; align-items:center; gap:0.5rem; }
.eta-text    { font-size:0.5rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; line-height:1.5; }
.eta-value   { font-size:0.875rem; font-weight:900; text-transform:none; letter-spacing:0; }

.map-wrap { height:320px; position:relative; overflow:hidden; }
.map-el   { width:100%; height:100%; position:relative; z-index:0; }
.stats-overlay {
  position:absolute; top:1.25rem; left:1.25rem;
  background:rgba(255,255,255,0.96); backdrop-filter:blur(6px);
  padding:1.25rem 1.5rem; border-radius:1rem;
  box-shadow:0 4px 16px rgba(0,0,0,0.1); z-index:40;
  width:15rem; display:flex; flex-direction:column; gap:0.875rem;
}
.stat-row { display:flex; justify-content:space-between; align-items:center; padding-bottom:0.75rem; border-bottom:1px solid #f3f4f6; }
.stat-row:last-of-type { border-bottom:none; padding-bottom:0; }
.stat-label { font-size:0.5rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#6b7280; }
.stat-val   { font-size:0.875rem; font-weight:900; color:#111; }
.stat-live  { display:flex; align-items:center; gap:0.5rem; font-size:0.5625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.06em; color:#2D241C; }
.live-dot   { width:0.5rem; height:0.5rem; border-radius:50%; background:#2D241C; animation:pulse 2s infinite; flex-shrink:0; }
@keyframes pulse { 0%,100%{opacity:1}50%{opacity:0.4} }

.stepper-wrap { background:#fff; padding:1.75rem 2.5rem; border-bottom:1px solid rgba(243,244,246,0.8); }
.stepper { display:flex; align-items:flex-start; justify-content:space-between; position:relative; width:100%; max-width:56rem; margin:0 auto; }
.stepper-line-bg   { position:absolute; top:1.25rem; left:0; width:100%; height:3px; background:#e5e7eb; z-index:0; }
.stepper-line-fill { position:absolute; top:1.25rem; left:0; height:3px; background:#2D241C; z-index:0; transition:width 1s; }
.step        { display:flex; flex-direction:column; align-items:center; gap:0.625rem; z-index:10; }
.step-circle { width:2.5rem; height:2.5rem; border-radius:50%; display:flex; align-items:center; justify-content:center; box-shadow:0 2px 6px rgba(0,0,0,0.1); }
.step-circle--done    { background:#2D241C; color:#fff; }
.step-circle--active  { background:#2D241C; color:#EACFA8; outline:4px solid rgba(234,207,168,0.4); box-shadow:0 4px 12px rgba(0,0,0,0.2); }
.step-circle--pending { background:#e5e7eb; color:#9ca3af; }
.step-label  { font-size:0.5rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; text-align:center; width:6rem; line-height:1.4; color:#9ca3af; }
.step-label--active { color:#1f2937; }

.top-footer      { padding:1.25rem 2rem; display:flex; align-items:center; justify-content:space-between; }
.footer-item     { display:flex; flex-direction:column; gap:0.15rem; }
.footer-item--courier { flex-direction:row; align-items:center; gap:0.75rem; }
.meta-label      { font-size:0.5rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#6b7280; display:block; }
.meta-val        { font-size:0.875rem; font-weight:900; color:#111; display:block; }
.star            { color:#2D241C; font-size:0.75rem; }
.courier-avatar  { width:2.25rem; height:2.25rem; border-radius:50%; background:#2D241C; display:flex; align-items:center; justify-content:center; color:#EACFA8; font-weight:900; font-size:0.8125rem; border:2px solid rgba(255,255,255,0.4); flex-shrink:0; }
.status-chip     { display:flex; align-items:center; gap:0.5rem; padding:0.375rem 0.875rem; border-radius:9999px; font-size:0.5rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; }
.chip-dot        { width:0.5rem; height:0.5rem; border-radius:50%; flex-shrink:0; }

/* ── Bottom card ──────────────────────────────────────── */
.bottom-card {
  background: #fff;
  border-radius: 0;
  border-top: 1px solid rgba(0,0,0,0.06);
  overflow: hidden;
}
.bottom-grid {
  display: grid;
  grid-template-columns: 5fr 7fr;
}
.col-left {
  display: flex;
  flex-direction: column;
  border-right: 1px solid #f3f4f6;
}
.col-right { display: flex; flex-direction: column; }

/* Shared inner section */
.inner-section {
  padding: 1.5rem 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}
.inner-section--grow { flex: 1; }

.inner-hd {
  display: flex; align-items: center; gap: 0.5rem;
  color: #9B7250; font-size: 0.5625rem; font-weight: 900;
  text-transform: uppercase; letter-spacing: 0.12em;
  padding-bottom: 0.875rem;
}

.field-group    { display:flex; flex-direction:column; gap:0.2rem; }
.field-label    { font-size:0.5rem; font-weight:800; text-transform:uppercase; letter-spacing:0.1em; color:#9ca3af; }
.field-val      { font-size:0.875rem; font-weight:700; color:#111; }
.field-muted    { color:#6b7280; font-weight:500; }
.field-muted-sm { font-size:0.75rem; color:#9ca3af; font-weight:500; margin-top:0.1rem; }

.route-list      { display:flex; flex-direction:column; }
.route-point     { display:flex; align-items:flex-start; gap:0.875rem; }
.rp-dot {
  width:1.75rem; height:1.75rem; border-radius:50%;
  display:flex; align-items:center; justify-content:center;
  flex-shrink:0; border:2px solid #fff; box-shadow:0 1px 4px rgba(0,0,0,0.08);
}
.rp-dot-inner    { width:0.625rem; height:0.625rem; border-radius:50%; }
.rp-dot--origin  { background:#D8F0DD; }
.rp-dot--origin .rp-dot-inner { background:#22C55E; }
.rp-dot--dest    { background:#FEDDDD; }
.rp-dot--dest .rp-dot-inner   { background:#EF4444; }
.rp-body         { display:flex; flex-direction:column; gap:0.1rem; padding-bottom:0.25rem; }
.route-connector { width:2px; height:1.25rem; background:#f3f4f6; margin-left:calc(0.875rem - 1px); border-radius:1px; }

/* Summary header row */
.summary-hd-row {
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  gap: 0;
}
.summary-title { font-size:1.125rem; font-weight:800; color:#111; }
.summary-date  { font-size:0.625rem; font-weight:700; color:#9ca3af; }

/* Items */
.summary-item {
  display:flex; align-items:center; gap:1.25rem;
  padding:1.25rem 2rem;
  transition:background 0.1s;
}
.summary-item:hover { background:#FDFCFB; }

.summary-item-img {
  width:5rem; height:5rem; border-radius:0.875rem; overflow:hidden;
  background:linear-gradient(135deg,#EAEAE8,#D5D5D1);
  display:flex; align-items:center; justify-content:center; flex-shrink:0;
}
.summary-item-img img { width:100%; height:100%; object-fit:cover; }

.summary-item-body  { flex:1; min-width:0; display:flex; flex-direction:column; gap:0.4rem; }
.summary-item-name  { font-size:0.9375rem; font-weight:800; color:#111; text-transform:uppercase; letter-spacing:0.02em; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; }
.summary-item-tags  { display:flex; flex-wrap:wrap; gap:0.375rem; align-items:center; }
.tag-size  { background:#F5F3EF; color:#9B7250; font-size:0.5625rem; font-weight:800; padding:0.2rem 0.625rem; border-radius:99px; border:1px solid #E8DDD0; text-transform:uppercase; }
.tag-qty   { background:#EEF2FF; color:#4338CA; font-size:0.5625rem; font-weight:800; padding:0.2rem 0.625rem; border-radius:99px; }
.tag-store { font-size:0.625rem; font-weight:600; color:#9ca3af; }
.summary-item-price { font-size:1.125rem; font-weight:900; color:#111; white-space:nowrap; }

/* Pricing */
.pricing-row           { display:flex; justify-content:space-between; align-items:center; font-size:0.875rem; color:#4b5563; }
.pricing-row--sub      { font-size:0.8125rem; color:#9ca3af; padding-left:0.75rem; }
.pricing-label         { font-weight:600; color:#1f2937; }
.pricing-val           { font-weight:900; color:#111; }
.pricing-delivery      { display:flex; flex-direction:column; gap:0.375rem; padding-top:0.25rem; }
.pricing-delivery-hd   { display:flex; align-items:center; justify-content:space-between; }
.pricing-type-chip     { font-size:0.5625rem; font-weight:800; text-transform:uppercase; letter-spacing:0.08em; background:#F5F3EF; color:#9B7250; padding:0.2rem 0.625rem; border-radius:99px; border:1px solid #E8DDD0; }

/* Grand total */
.summary-grand { padding:1.5rem 2rem; display:flex; align-items:flex-end; justify-content:space-between; margin-top:auto; }
.grand-label   { font-size:0.5625rem; font-weight:900; text-transform:uppercase; letter-spacing:0.15em; color:#6b7280; }
.grand-val     { font-size:2.5rem; font-weight:900; letter-spacing:-0.04em; color:#111; line-height:1; }
</style>
