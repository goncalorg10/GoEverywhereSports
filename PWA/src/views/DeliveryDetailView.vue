<template>
  <div class="detail-view">

    <!-- Header -->
    <header class="detail-header">
      <button class="btn-back" @click="router.push('/deliveries')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">DETALHES DA ENTREGA</h1>
      <NotifBell />
    </header>

    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
    </div>

    <template v-else-if="order">

      <!-- Hero card -->
      <div class="hero-card">
        <div class="hero-top">
          <div>
            <span class="hero-order-num">ENCOMENDA #{{ order.orderNumber }}</span>
            <h2 class="hero-store">{{ order.store?.name ?? '—' }}</h2>
          </div>
          <div class="hero-chips">
            <span class="hero-status-chip" :style="{ background: STATUS_BG[order.orderStatus] ?? 'rgba(234,207,168,0.15)', color: STATUS_COLOR[order.orderStatus] ?? '#EACFA8' }">
              <span class="hero-dot" :style="{ background: STATUS_DOT[order.orderStatus] ?? '#EACFA8' }"></span>
              {{ STATUS_LABELS[order.orderStatus] ?? order.orderStatus }}
            </span>
            <span v-if="order.currentEta || order.etaMinutes" class="hero-eta-chip">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
              {{ order.currentEta ?? order.etaMinutes }} min
            </span>
          </div>
        </div>

      </div>

      <!-- Phase stepper -->
      <div class="stepper-card">
        <p class="stepper-card-label">FLUXO DE ESTADOS</p>
        <div class="hero-stepper">
          <div class="stepper-track">
            <div class="stepper-fill" :style="{ width: phaseProgress }"></div>
          </div>
          <div v-for="(ph, i) in phases" :key="i" class="stepper-step">
            <div class="stepper-dot" :class="{ 'stepper-dot--done': phaseIndex > i, 'stepper-dot--active': phaseIndex === i }">
              <svg v-if="phaseIndex > i" width="10" height="10" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <span class="stepper-label" :class="{ 'stepper-label--active': phaseIndex >= i }">{{ ph }}</span>
          </div>
        </div>
      </div>

      <!-- Map -->
      <div class="map-card">
        <div id="map-detail"></div>
        <div class="map-info-bar">
          <div class="map-stat" v-if="courierToStoreKm">
            <span class="map-stat-label">Estafeta → Loja</span>
            <span class="map-stat-val">{{ courierToStoreKm }} km · {{ courierToStoreMin }} min</span>
          </div>
          <div class="map-divider" v-if="courierToStoreKm && order.distanceKm"></div>
          <div class="map-stat" v-if="order.distanceKm">
            <span class="map-stat-label">Loja → Entrega</span>
            <span class="map-stat-val">{{ order.distanceKm }} km · {{ order.distanceMin ?? storeToDeliveryMin ?? '?' }} min</span>
          </div>
          <div class="map-divider" v-if="order.currentEta ?? order.etaMinutes"></div>
          <div class="map-stat" v-if="order.currentEta ?? order.etaMinutes">
            <span class="map-stat-label">ETA {{ order.currentEta != null ? 'Atual' : 'Estimado' }}</span>
            <span class="map-stat-val map-stat-val--eta">{{ order.currentEta ?? order.etaMinutes }} min</span>
          </div>
        </div>
      </div>

      <!-- Route card -->
      <div class="section-card">
        <p class="section-label">ROTA</p>

        <!-- Store row -->
        <div class="route-row">
          <div class="route-icon route-icon--store">
            <svg width="14" height="14" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="2 1.5 20 20" stroke-linecap="round" stroke-linejoin="round">
              <path d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/>
            </svg>
          </div>
          <div class="route-info">
            <span class="route-label">RECOLHA</span>
            <span class="route-val">{{ order.store?.name ?? '—' }}</span>
            <span class="route-sub">{{ order.store?.address ?? '—' }}</span>
          </div>
        </div>

        <div class="route-connector">
          <div class="connector-line"></div>
        </div>

        <!-- Destination row -->
        <div class="route-row">
          <div class="route-icon route-icon--dest">
            <svg width="14" height="14" fill="none" stroke="#2C1A0E" stroke-width="2" viewBox="0 0 24 24" stroke-linecap="round" stroke-linejoin="round">
              <path d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
            </svg>
          </div>
          <div class="route-info">
            <span class="route-label">ENTREGA</span>
            <span class="route-val">{{ order.user?.username ?? order.user?.email ?? '—' }}</span>
            <span class="route-sub">{{ destAddress }}</span>
          </div>
        </div>
      </div>

      <!-- Items card -->
      <div class="section-card">
        <div class="items-header">
          <p class="section-label">ARTIGOS</p>
          <span v-if="order.total != null" class="items-total">€{{ order.total.toFixed(2) }}</span>
        </div>
        <div class="items-list">
          <div class="item-row" v-for="(item, i) in order.items" :key="i">
            <span class="item-qty-badge">{{ item.quantity }}×</span>
            <span class="item-name">{{ item.product?.name ?? '—' }}</span>
          </div>
          <div v-if="!order.items?.length" class="item-row">
            <span class="item-name" style="opacity:0.4">Sem artigos</span>
          </div>
        </div>
      </div>

      <!-- Chat -->
      <ChatPanel :orderId="order.documentId" />

    </template>

    <!-- Action bar -->
    <div class="action-bar" v-if="order && !loading">
      <button v-if="order.orderStatus === 'atribuido'" class="btn-reject" :disabled="actionLoading" @click="doReject">
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        Rejeitar
      </button>
      <button class="btn-primary" :disabled="actionLoading" @click="doAction">
        {{ actionLoading ? 'A processar…' : actionLabel }}
        <svg v-if="!actionLoading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
        </svg>
      </button>
    </div>

  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { orderService, courierService } from '../services/api'
import { getCourierLocation } from '../utils/courierLocations'
import ChatPanel from '../components/ChatPanel.vue'
import NotifBell from '../components/NotifBell.vue'

const route  = useRoute()
const router = useRouter()

const STATUS_LABELS = {
  atribuido:   'Atribuída',
  em_recolha:  'Em Recolha',
  em_transito: 'Em Trânsito',
  no_destino:  'No Destino',
  entregue:    'Entregue'
}

const STATUS_BG = {
  atribuido:   'rgba(129,140,248,0.18)',
  em_recolha:  'rgba(245,158,11,0.18)',
  em_transito: 'rgba(249,115,22,0.18)',
  no_destino:  'rgba(20,184,166,0.18)',
}
const STATUS_COLOR = {
  atribuido:   '#c7d2fe',
  em_recolha:  '#fde68a',
  em_transito: '#fed7aa',
  no_destino:  '#99f6e4',
}
const STATUS_DOT = {
  atribuido:   '#818CF8',
  em_recolha:  '#F59E0B',
  em_transito: '#F97316',
  no_destino:  '#14B8A6',
}

const STATUS_TRANSITIONS = {
  atribuido:   'em_recolha',
  em_recolha:  'em_transito',
  em_transito: 'no_destino'
}

const order             = ref(null)
const loading           = ref(true)
const actionLoading     = ref(false)
const courierToStoreKm  = ref(null)
const courierToStoreMin = ref(null)
const storeToDeliveryMin = ref(null)

let map              = null
let courierMarker    = null
let simInterval      = null
let simWaypoints     = []
let simIndex         = 0
let etaInterval      = null
let courierDocumentId = null
let savedStoreCoords = null
let savedDestCoords  = null

const destAddress = computed(() => {
  const a = order.value?.deliveryAddress
  if (!a) return '—'
  return [a.address, a.city, a.postalCode].filter(Boolean).join(', ')
})

const phases = ['Atribuído', 'Recolha', 'Trânsito', 'Entregue']
const phaseIndex = computed(() => {
  const s = order.value?.orderStatus
  if (s === 'atribuido')   return 0
  if (s === 'em_recolha')  return 1
  if (s === 'em_transito') return 2
  if (s === 'no_destino')  return 2
  if (s === 'entregue')    return 3
  return 0
})
const phaseProgress = computed(() => `${(phaseIndex.value / (phases.length - 1)) * 100}%`)

const actionLabel = computed(() => {
  const s = order.value?.orderStatus
  if (s === 'atribuido')   return 'Iniciar Recolha'
  if (s === 'em_recolha')  return 'Confirmar Recolha'
  if (s === 'em_transito') return 'Chegou ao Destino'
  if (s === 'no_destino')  return 'Confirmar Entrega'
  return '—'
})

// ── Simulação ─────────────────────────────────────────────
function stopSimulation() {
  if (simInterval) { clearInterval(simInterval); simInterval = null }
}

function stopEtaUpdater() {
  if (etaInterval) { clearInterval(etaInterval); etaInterval = null }
}

function startEtaUpdater(destination, fixedAddon = 0) {
  stopEtaUpdater()
  async function calcAndUpdate() {
    if (!courierMarker || !destination || !order.value) return
    const pos = courierMarker.getLatLng()
    const r = await fetchRoute({ lat: pos.lat, lng: pos.lng }, destination).catch(() => null)
    if (!r?.durationMin) return
    const eta = r.durationMin + fixedAddon
    order.value = { ...order.value, currentEta: eta }
    orderService.updateCurrentEta(order.value.documentId, eta).catch(e => console.error('[currentEta]', e.message))
  }
  calcAndUpdate()
  etaInterval = setInterval(calcAndUpdate, 15000)
}

async function startSimulation(from, to) {
  stopSimulation()
  if (!from || !to || !courierDocumentId) return
  const r = await fetchRoute(from, to)
  simWaypoints = r.coords
  simIndex = 0
  simInterval = setInterval(() => {
    simIndex = Math.min(simIndex + 3, simWaypoints.length - 1)
    const [lat, lng] = simWaypoints[simIndex]
    if (courierMarker) courierMarker.setLatLng([lat, lng])
    courierService.updateLocation(courierDocumentId, lat, lng)
      .catch(err => console.error('[Sim] Strapi update failed:', err))
    if (simIndex >= simWaypoints.length - 1) stopSimulation()
  }, 2000)
}

// ── Acções ────────────────────────────────────────────────
async function doAction() {
  if (!order.value) return

  if (order.value.orderStatus === 'no_destino') {
    router.push(`/confirm-delivery/${order.value.documentId}`)
    return
  }

  const nextStatus = STATUS_TRANSITIONS[order.value.orderStatus]
  if (!nextStatus) return

  actionLoading.value = true
  try {
    const extra = {}
    if (nextStatus === 'em_recolha') {
      const storeToDelivery = order.value.distanceMin ?? storeToDeliveryMin.value ?? 0
      extra.etaMinutes = (courierToStoreMin.value || 0) + 2 + storeToDelivery
      if (courierToStoreKm.value != null && order.value.distanceKm != null) {
        extra.totalDistanceKm = parseFloat((parseFloat(courierToStoreKm.value) + order.value.distanceKm).toFixed(1))
      }
    }
    await orderService.updateStatus(order.value.documentId, nextStatus, extra)
    order.value = { ...order.value, orderStatus: nextStatus }

    if (nextStatus === 'em_recolha' && courierDocumentId) {
      courierService.updateStatus(courierDocumentId, 'ocupado').catch(e => console.error('[courier status]', e))
    }

    if (nextStatus === 'em_recolha') {
      const currentPos = courierMarker
        ? { lat: courierMarker.getLatLng().lat, lng: courierMarker.getLatLng().lng }
        : null
      startSimulation(currentPos, savedStoreCoords)
      startEtaUpdater(savedStoreCoords, 2 + (order.value.distanceMin ?? storeToDeliveryMin.value ?? 0))
    } else if (nextStatus === 'em_transito') {
      startSimulation(savedStoreCoords, savedDestCoords)
      startEtaUpdater(savedDestCoords, 0)
    } else if (nextStatus === 'no_destino') {
      stopSimulation()
      stopEtaUpdater()
      orderService.updateCurrentEta(order.value.documentId, 0).catch(() => {})
      router.push(`/confirm-delivery/${order.value.documentId}`)
      return
    }
  } catch (e) {
    console.error('Erro ao atualizar estado:', e)
  } finally {
    actionLoading.value = false
  }
}

async function doReject() {
  if (!order.value || order.value.orderStatus !== 'atribuido') return
  actionLoading.value = true
  try {
    await orderService.rejectOrder(order.value.documentId)
    router.push('/deliveries')
  } catch (e) {
    console.error('Erro ao rejeitar:', e)
  } finally {
    actionLoading.value = false
  }
}

// ── Utilitários ───────────────────────────────────────────
async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`)
    const data = await res.json()
    const r = data.routes[0]
    return {
      coords: r.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distanceKm: (r.distance / 1000).toFixed(1),
      durationMin: Math.ceil(r.duration / 60)
    }
  } catch { return { coords: [[from.lat, from.lng], [to.lat, to.lng]], distanceKm: null, durationMin: null } }
}

const _geocodeCache = {}
async function geocode(addr) {
  if (!addr) return null
  if (_geocodeCache[addr]) return _geocodeCache[addr]
  try {
    const res  = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1&countrycodes=pt`, { headers: { 'Accept-Language': 'pt' } })
    const data = await res.json()
    if (data[0]) { const c = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }; _geocodeCache[addr] = c; return c }
  } catch {}
  return null
}

async function getCoords(entity) {
  if (entity?.latitude && entity?.longitude) return { lat: parseFloat(entity.latitude), lng: parseFloat(entity.longitude) }
  const addr = [entity?.address, entity?.city, entity?.postalCode].filter(Boolean).join(', ')
  return addr ? await geocode(addr) : null
}

async function fetchCourierProfile() {
  try {
    const res = await courierService.getMyProfile()
    const profile = (res.data ?? [])[0]
    if (profile) {
      courierDocumentId = profile.documentId
      if (profile.latitude && profile.longitude)
        return { lat: parseFloat(profile.latitude), lng: parseFloat(profile.longitude) }
    }
  } catch {}
  try {
    const p = JSON.parse(localStorage.getItem('pwa_courier_profile') || '{}')
    if (p.documentId) courierDocumentId = p.documentId
    if (p.latitude && p.longitude) return { lat: parseFloat(p.latitude), lng: parseFloat(p.longitude) }
    if (p.user) return getCourierLocation(p.user)
  } catch {}
  return null
}

// ── Mount ─────────────────────────────────────────────────
onMounted(async () => {
  try {
    const res = await orderService.getOne(route.params.id)
    order.value = res.data ?? res ?? null
  } catch (e) {
    console.error('Erro ao carregar entrega:', e)
  } finally {
    loading.value = false
  }

  if (!order.value || !window.L) return
  const o = order.value

  const [courierCoords, storeCoords, destCoords] = await Promise.all([
    fetchCourierProfile(),
    o.store          ? getCoords(o.store)          : Promise.resolve(null),
    o.deliveryAddress ? getCoords(o.deliveryAddress) : Promise.resolve(null)
  ])

  // Guarda para reutilizar em doAction
  savedStoreCoords = storeCoords
  savedDestCoords  = destCoords

  if (!storeCoords && !destCoords) return
  const center = courierCoords ?? storeCoords ?? destCoords
  if (!center?.lat || !center?.lng) return

  map = window.L.map('map-detail', {
    zoomControl: true, dragging: true, touchZoom: true,
    scrollWheelZoom: true, doubleClickZoom: true, tap: true
  }).setView([center.lat, center.lng], 13)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  // Marcador do estafeta (guardado em courierMarker para simulação)
  if (courierCoords) {
    courierMarker = window.L.marker([courierCoords.lat, courierCoords.lng], {
      icon: window.L.divIcon({
        className: '',
        html: `<div style="width:36px;height:36px;background:#2C1A0E;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(44,26,14,0.4);border:3px solid #fff;"><svg width="16" height="16" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5"/></svg></div>`,
        iconSize: [36, 36], iconAnchor: [18, 18]
      })
    }).addTo(map).bindTooltip(
      `<div style="background:#EACFA8;color:#2C1A0E;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">A tua posição</div>`,
      { permanent: true, direction: 'top', offset: [0, -14], className: 'leaflet-tooltip-clean' }
    )
  }

  if (storeCoords) {
    window.L.marker([storeCoords.lat, storeCoords.lng], {
      icon: window.L.divIcon({
        className: '',
        html: `<div style="width:34px;height:34px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2.5px solid #2C1A0E;"><svg width="14" height="14" fill="none" stroke="#2C1A0E" stroke-width="2" viewBox="2 1.5 20 20"><path stroke-linecap="round" stroke-linejoin="round" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 7H4l1-7z"/></svg></div>`,
        iconSize: [34, 34], iconAnchor: [17, 17]
      })
    }).addTo(map).bindTooltip(
      `<div style="background:#2C1A0E;color:#EACFA8;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">${o.store?.name ?? 'Loja'}</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 12], className: 'leaflet-tooltip-clean' }
    )
  }

  if (destCoords) {
    window.L.marker([destCoords.lat, destCoords.lng], {
      icon: window.L.divIcon({
        className: '',
        html: `<div style="width:34px;height:34px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2.5px solid #2C1A0E;"><svg width="14" height="14" fill="none" stroke="#2C1A0E" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></div>`,
        iconSize: [34, 34], iconAnchor: [17, 17]
      })
    }).addTo(map).bindTooltip(
      `<div style="background:#2C1A0E;color:#EACFA8;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">Destino</div>`,
      { permanent: true, direction: 'top', offset: [0, -12], className: 'leaflet-tooltip-clean' }
    )
  }

  const allPolylines = []
  if (courierCoords && storeCoords) {
    const r = await fetchRoute(courierCoords, storeCoords)
    courierToStoreKm.value  = r.distanceKm
    courierToStoreMin.value = r.durationMin
    allPolylines.push(window.L.polyline(r.coords, { color: '#2C1A0E', weight: 4, opacity: 0.5, dashArray: '8 6' }).addTo(map))
  }
  if (storeCoords && destCoords) {
    const r = await fetchRoute(storeCoords, destCoords)
    storeToDeliveryMin.value = r.durationMin
    allPolylines.push(window.L.polyline(r.coords, { color: '#2C1A0E', weight: 4, opacity: 0.75 }).addTo(map))
  }

  // Se a encomenda já está em curso, restaurar os troços originais a partir dos valores guardados
  // em vez de usar a posição atual do estafeta (que já avançou)
  if (['em_recolha', 'em_transito'].includes(o.orderStatus)) {
    if (o.totalDistanceKm != null && o.distanceKm != null) {
      courierToStoreKm.value = (o.totalDistanceKm - o.distanceKm).toFixed(1)
    }
    const origDistMin = o.distanceMin ?? storeToDeliveryMin.value ?? 0
    if (o.etaMinutes != null) {
      courierToStoreMin.value = Math.max(0, o.etaMinutes - 2 - origDistMin)
    }
  }

  if (allPolylines.length) {
    try { map.fitBounds(window.L.featureGroup(allPolylines).getBounds(), { padding: [50, 50] }) } catch {}
  } else {
    map.setView([center.lat, center.lng], 14)
  }

  // Se já está em recolha ou trânsito ao abrir a página, retoma simulação
  if (o.orderStatus === 'em_recolha' && courierCoords && storeCoords) {
    startSimulation(courierCoords, storeCoords)
    startEtaUpdater(storeCoords, 2 + (o.distanceMin ?? storeToDeliveryMin.value ?? 0))
  } else if (o.orderStatus === 'em_transito' && (courierCoords || storeCoords) && destCoords) {
    startSimulation(courierCoords ?? storeCoords, destCoords)
    startEtaUpdater(destCoords, 0)
  }
})

onBeforeUnmount(() => {
  stopSimulation()
  stopEtaUpdater()
  if (map) { map.remove(); map = null }
})
</script>

<style scoped>
.detail-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--cor-fundo);
  padding-bottom: 160px;
}

/* ── Header ─────────────────────────────────────────────── */
.detail-header {
  position: sticky;
  top: 0;
  background: var(--cor-fundo);
  padding: 52px 24px 16px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 50;
}

.btn-back {
  width: 44px; height: 44px; padding: 0;
  background: #fff; border: none; border-radius: 50%;
  display: flex; align-items: center; justify-content: center;
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  flex-shrink: 0;
}

.header-title {
  font-size: 14px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  letter-spacing: 0.5px;
}

/* ── Loading ────────────────────────────────────────────── */
.loading-state {
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px;
}
.spinner {
  width: 28px; height: 28px;
  border: 3px solid #E0DDD6;
  border-top-color: #2C1A0E;
  border-radius: 50%;
  animation: spin 0.7s linear infinite;
}
@keyframes spin { to { transform: rotate(360deg); } }

/* ── Hero card ──────────────────────────────────────────── */
.hero-card {
  margin: 0 20px 16px;
  background: #2C1A0E;
  border-radius: 24px;
  padding: 22px 22px 20px;
}

.hero-top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  margin-bottom: 20px;
}

.hero-order-num {
  display: block;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 1.4px;
  color: rgba(234,207,168,0.4);
  margin-bottom: 6px;
}

.hero-store {
  font-size: 22px;
  font-weight: 900;
  color: #EACFA8;
  letter-spacing: -0.4px;
  line-height: 1.15;
}

.hero-chips {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 7px;
  flex-shrink: 0;
}

.hero-status-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.5px;
  padding: 5px 10px;
  border-radius: 99px;
  white-space: nowrap;
}

.hero-dot {
  width: 5px; height: 5px;
  border-radius: 50%;
  flex-shrink: 0;
}

.hero-eta-chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 800;
  background: rgba(234,207,168,0.12);
  color: #EACFA8;
  padding: 5px 10px;
  border-radius: 99px;
  border: 1px solid rgba(234,207,168,0.2);
  white-space: nowrap;
}

/* ── Phase stepper card (light background) ──────────────── */
.stepper-card {
  margin: 0 20px 14px;
  background: #fff;
  border-radius: 22px;
  padding: 18px 22px 22px;
  box-shadow: 0 2px 14px rgba(0,0,0,0.04);
}

.stepper-card-label {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #A39B91;
  margin-bottom: 18px;
}

.hero-stepper {
  position: relative;
  z-index: 0;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
}

.stepper-track {
  position: absolute;
  top: 14px;
  left: 14px;
  right: 14px;
  height: 2px;
  background: #EDE8E2;
  border-radius: 99px;
  z-index: -1;
}

.stepper-fill {
  height: 100%;
  background: #2C1A0E;
  border-radius: 99px;
  transition: width 0.5s ease;
}

.stepper-step {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 1;
}

.stepper-dot {
  width: 28px; height: 28px;
  border-radius: 50%;
  background: #F5F2EE;
  border: 1.5px solid #D8D2CB;
  display: flex; align-items: center; justify-content: center;
  color: #9ca3af;
  transition: background 0.3s, border-color 0.3s, box-shadow 0.3s;
  box-shadow: 0 0 0 4px #fff;
}
.stepper-dot--done {
  background: #2C1A0E;
  border-color: #2C1A0E;
  color: #EACFA8;
  box-shadow: 0 0 0 4px #fff;
}
.stepper-dot--active {
  background: #2C1A0E;
  border-color: #2C1A0E;
  color: #EACFA8;
  box-shadow: 0 0 0 4px rgba(44,26,14,0.12);
}

.stepper-label {
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.4px;
  color: #C0B9B0;
  white-space: nowrap;
  transition: color 0.3s;
}
.stepper-label--active { color: #2C1A0E; }

/* ── Section cards ──────────────────────────────────────── */
.section-card {
  margin: 0 20px 14px;
  background: #fff;
  border-radius: 22px;
  padding: 18px;
  box-shadow: 0 2px 14px rgba(0,0,0,0.04);
}

.section-label {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 1.2px;
  color: #A39B91;
  margin-bottom: 14px;
}

/* ── Route rows ─────────────────────────────────────────── */
.route-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.route-icon {
  width: 38px; height: 38px;
  border-radius: 12px;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0;
}
.route-icon--store { background: #2C1A0E; }
.route-icon--dest  { background: #F0EDE8; }

.route-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.route-label {
  font-size: 9px;
  font-weight: 800;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.route-val {
  font-size: 14px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  line-height: 1.3;
}

.route-sub {
  font-size: 12px;
  color: #8C867E;
  line-height: 1.4;
}

.route-connector {
  display: flex;
  align-items: center;
  padding: 6px 0 6px 18px;
}
.connector-line {
  width: 2px;
  height: 20px;
  background: repeating-linear-gradient(180deg, #C8C3BB 0, #C8C3BB 4px, transparent 4px, transparent 8px);
  border-radius: 99px;
  margin-left: 18px;
}

/* ── Items ──────────────────────────────────────────────── */
.items-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 14px;
}
.items-header .section-label { margin-bottom: 0; }

.items-total {
  font-size: 16px;
  font-weight: 900;
  color: var(--cor-texto-principal);
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.item-row {
  display: flex;
  align-items: center;
  gap: 10px;
}

.item-qty-badge {
  background: #2C1A0E;
  color: #EACFA8;
  font-size: 10px;
  font-weight: 800;
  padding: 3px 8px;
  border-radius: 6px;
  flex-shrink: 0;
}

.item-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--cor-texto-principal);
}

/* ── Map ────────────────────────────────────────────────── */
.map-card {
  margin: 0 20px 14px;
  border-radius: 22px;
  overflow: hidden;
  box-shadow: 0 2px 14px rgba(0,0,0,0.06);
  background: #C8D8E4;
  z-index: 1;
  position: relative;
}

#map-detail { height: 220px; width: 100%; }

.map-info-bar {
  display: flex;
  align-items: stretch;
  background: #fff;
  padding: 14px 18px;
  gap: 0;
  border-top: 1px solid #F0EDE8;
}

.map-stat {
  display: flex;
  flex-direction: column;
  gap: 3px;
  flex: 1;
}

.map-stat-label {
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.map-stat-val {
  font-size: 12px;
  font-weight: 800;
  color: #2C1A0E;
}

.map-stat-val--eta {
  color: #2C1A0E;
  font-size: 14px;
}

.map-divider {
  width: 1px;
  background: #EDE8E2;
  margin: 0 14px;
  flex-shrink: 0;
}

/* ── Action bar ─────────────────────────────────────────── */
.action-bar {
  position: fixed;
  bottom: 82px; left: 0;
  width: 100%; max-width: 430px;
  background: #fff;
  padding: 16px 20px;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  box-shadow: 0 -4px 24px rgba(0,0,0,0.07);
  display: flex;
  gap: 10px;
  z-index: 90;
}
@media (min-width: 431px) {
  .action-bar { left: 50%; transform: translateX(-50%); }
}

.btn-primary {
  flex: 1;
  background: #2C1A0E;
  color: #EACFA8;
  border: none;
  border-radius: 50px;
  font-size: 14px;
  font-weight: 800;
  padding: 16px 20px;
  cursor: pointer;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background 0.2s;
}
.btn-primary:hover:not(:disabled) { background: #1a0f08; }
.btn-primary:disabled { opacity: 0.45; cursor: not-allowed; }

.btn-reject {
  display: flex;
  align-items: center;
  gap: 6px;
  background: #FEE2E2;
  color: #B91C1C;
  border: none;
  border-radius: 50px;
  font-size: 13px;
  font-weight: 800;
  padding: 16px 18px;
  cursor: pointer;
  font-family: inherit;
  flex-shrink: 0;
  transition: background 0.18s;
}
.btn-reject:hover:not(:disabled) { background: #FECACA; }
.btn-reject:disabled { opacity: 0.45; cursor: not-allowed; }
</style>
