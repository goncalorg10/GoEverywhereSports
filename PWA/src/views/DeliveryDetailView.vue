<template>
  <div class="detail-view">

    <header class="detail-header">
      <button class="btn-back" @click="router.push('/deliveries')">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path d="M9 22V12h6v10"/>
        </svg>
      </button>
      <h1 class="header-title">Detalhes da Entrega</h1>
      <div style="width:44px"></div>
    </header>

    <main class="main-content">

      <div v-if="loading" class="empty-state"><p>A carregar…</p></div>

      <template v-else-if="order">

        <!-- Top row: order num + status -->
        <div class="top-row">
          <span class="order-num">#{{ order.orderNumber }}</span>
          <span class="status-pill" :class="`status-pill--${order.orderStatus}`">
            <span class="status-dot"></span>
            {{ STATUS_LABELS[order.orderStatus] ?? order.orderStatus }}
          </span>
        </div>

        <!-- Phase stepper -->
        <div class="phase-stepper">
          <div class="phase-track">
            <div class="phase-track-fill" :style="{ width: phaseProgress }"></div>
          </div>
          <div v-for="(ph, i) in phases" :key="i" class="phase-step">
            <div class="phase-dot" :class="{ 'phase-dot--done': phaseIndex > i, 'phase-dot--active': phaseIndex === i }">
              <svg v-if="phaseIndex > i" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5"><polyline points="20 6 9 17 4 12"/></svg>
            </div>
            <span class="phase-label" :class="{ 'phase-label--active': phaseIndex >= i }">{{ ph }}</span>
          </div>
        </div>

        <!-- Info card -->
        <div class="info-card">

          <!-- Store -->
          <div class="info-row">
            <div class="icon-wrap">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
                <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/>
              </svg>
            </div>
            <div class="row-text">
              <span class="row-label">Loja</span>
              <span class="row-val">{{ order.store?.name ?? '—' }}</span>
              <span class="row-sub">{{ order.store?.address ?? '—' }}</span>
            </div>
          </div>

          <div class="divider"></div>

          <!-- Destination -->
          <div class="info-row">
            <div class="icon-wrap icon-wrap--dest">
              <svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 01-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0116 0"/>
                <circle cx="12" cy="10" r="3"/>
              </svg>
            </div>
            <div class="row-text">
              <span class="row-label">Destino</span>
              <span class="row-val">{{ destAddress }}</span>
              <span class="row-sub" v-if="order.user">{{ order.user.username ?? order.user.email }}</span>
            </div>
          </div>

          <div class="divider"></div>

          <!-- Items -->
          <div class="items-section">
            <span class="row-label">Artigos</span>
            <div class="items-list">
              <div class="item-row" v-for="(item, i) in order.items" :key="i">
                <span class="item-qty">{{ item.quantity }}×</span>
                <span class="item-name">{{ item.product?.name ?? '—' }}</span>
              </div>
              <div v-if="!order.items?.length" class="item-row">
                <span class="item-name item-name--empty">Sem artigos</span>
              </div>
            </div>
            <div v-if="order.total != null" class="order-total">
              <span class="total-label">Total</span>
              <span class="total-val">€{{ order.total.toFixed(2) }}</span>
            </div>
          </div>
        </div>

        <!-- Map -->
        <div class="map-area">
          <div id="map-detail"></div>
          <div class="map-info-bar">
            <div class="map-info-item" v-if="courierToStoreKm">
              <span class="map-info-label">Estafeta → Loja</span>
              <span class="map-info-val">{{ courierToStoreKm }} km · {{ courierToStoreMin }} min</span>
            </div>
            <div class="map-info-divider" v-if="courierToStoreKm && order.distanceKm"></div>
            <div class="map-info-item" v-if="order.distanceKm">
              <span class="map-info-label">Loja → Entrega</span>
              <span class="map-info-val">{{ order.distanceKm }} km · {{ order.distanceMin ?? storeToDeliveryMin ?? '?' }} min</span>
            </div>
            <div class="map-info-divider" v-if="order.currentEta ?? order.etaMinutes"></div>
            <div class="map-info-item" v-if="order.currentEta ?? order.etaMinutes">
              <span class="map-info-label">ETA {{ order.currentEta != null ? 'Atual' : 'Estimado' }}</span>
              <span class="map-info-val">{{ order.currentEta ?? order.etaMinutes }} min</span>
            </div>
          </div>
        </div>

      </template>
    </main>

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

    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'
import { orderService, courierService } from '../services/api'
import { getCourierLocation } from '../utils/courierLocations'

const route  = useRoute()
const router = useRouter()

const STATUS_LABELS = {
  atribuido:   'Atribuída',
  em_recolha:  'Em Recolha',
  em_transito: 'Em Trânsito',
  no_destino:  'No Destino',
  entregue:    'Entregue'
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
      router.push(`/confirm-delivery/${order.value.documentId}`)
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
    scrollWheelZoom: false, doubleClickZoom: true, tap: true
  }).setView([center.lat, center.lng], 13)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  // Marcador do estafeta (guardado em courierMarker para simulação)
  if (courierCoords) {
    courierMarker = window.L.marker([courierCoords.lat, courierCoords.lng], {
      icon: window.L.divIcon({
        className: '',
        html: `<div style="width:36px;height:36px;background:#059669;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 12px rgba(5,150,105,0.5);border:3px solid #fff;"><svg width="16" height="16" fill="none" stroke="#fff" stroke-width="2.5" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 20c0-4 3.6-7 8-7s8 3 8 7"/></svg></div>`,
        iconSize: [36, 36], iconAnchor: [18, 18]
      })
    }).addTo(map).bindTooltip(
      `<div style="background:#059669;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">A tua posição</div>`,
      { permanent: true, direction: 'top', offset: [0, -14], className: 'leaflet-tooltip-clean' }
    )
  }

  if (storeCoords) {
    window.L.marker([storeCoords.lat, storeCoords.lng], {
      icon: window.L.divIcon({
        className: '',
        html: `<div style="width:34px;height:34px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2.5px solid #2C1A0E;"><svg width="14" height="14" fill="none" stroke="#2C1A0E" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg></div>`,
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
        html: `<div style="width:34px;height:34px;background:#2C1A0E;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.3);border:2.5px solid #fff;"><svg width="14" height="14" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg></div>`,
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
    allPolylines.push(window.L.polyline(r.coords, { color: '#059669', weight: 4, opacity: 0.8, dashArray: '8 6' }).addTo(map))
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
  width: 44px;
  height: 44px;
  padding: 0;
  background: #fff;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  cursor: pointer;
  box-shadow: 0 2px 8px rgba(0,0,0,0.06);
  flex-shrink: 0;
}

.header-title {
  font-size: 16px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

/* ── Main ───────────────────────────────────────────────── */
.main-content { padding: 8px 24px 0; }

/* ── Empty ──────────────────────────────────────────────── */
.empty-state {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 60px 24px;
  color: var(--cor-texto-secundario);
  font-size: 14px;
  font-weight: 600;
}

/* ── Top row ────────────────────────────────────────────── */
.top-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.order-num {
  font-size: 13px;
  font-weight: 800;
  color: var(--cor-texto-secundario);
  letter-spacing: 0.5px;
}

.status-pill {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  font-weight: 800;
  padding: 6px 12px;
  border-radius: 99px;
  background: #F0EDE8;
  color: var(--cor-texto-secundario);
}

.status-pill--em_recolha,
.status-pill--em_transito {
  background: var(--cor-primaria);
  color: #EACFA8;
}

.status-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: currentColor;
  flex-shrink: 0;
}

/* ── Info card ──────────────────────────────────────────── */
.info-card {
  background: #fff;
  border-radius: 20px;
  padding: 20px;
  margin-bottom: 16px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}

.info-row {
  display: flex;
  align-items: flex-start;
  gap: 14px;
}

.icon-wrap {
  width: 42px;
  height: 42px;
  background: #F0EDE8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--cor-texto-principal);
}

.icon-wrap--dest {
  background: var(--cor-primaria);
  color: #EACFA8;
}

.row-text {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 2px;
  padding-top: 2px;
}

.row-label {
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.row-val {
  font-size: 14px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  line-height: 1.3;
}

.row-sub {
  font-size: 12px;
  color: var(--cor-texto-secundario);
  line-height: 1.4;
}

.divider {
  height: 1px;
  background: rgba(26,18,8,0.06);
  margin: 16px 0;
}

/* ── Items ──────────────────────────────────────────────── */
.items-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.items-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.item-row {
  display: flex;
  align-items: center;
  gap: 8px;
}

.item-qty {
  font-size: 12px;
  font-weight: 800;
  color: var(--cor-texto-secundario);
  min-width: 24px;
}

.item-name {
  font-size: 13px;
  font-weight: 700;
  color: var(--cor-texto-principal);
}

.item-name--empty { color: var(--cor-texto-secundario); }

.order-total {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 4px;
  padding-top: 12px;
  border-top: 1px solid rgba(26,18,8,0.06);
}

.total-label {
  font-size: 11px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.total-val {
  font-size: 16px;
  font-weight: 900;
  color: var(--cor-texto-principal);
}

/* ── Map ────────────────────────────────────────────────── */
.map-area {
  position: relative;
  border-radius: 20px;
  overflow: hidden;
  background: #C8D8E4;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  z-index: 1;
  margin-bottom: 16px;
}

#map-detail { height: 240px; width: 100%; }

.map-info-bar {
  display: flex;
  align-items: stretch;
  background: #fff;
  border-top: 1px solid rgba(26,18,8,0.06);
  padding: 12px 16px;
  gap: 0;
}

.map-info-item {
  display: flex;
  flex-direction: column;
  gap: 2px;
  flex: 1;
}

.map-info-label {
  font-size: 8px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.map-info-val {
  font-size: 12px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.map-info-divider {
  width: 1px;
  background: rgba(26,18,8,0.08);
  margin: 0 14px;
  flex-shrink: 0;
}

/* ── Action bar ─────────────────────────────────────────── */
.action-bar {
  position: fixed;
  bottom: 82px;
  left: 0;
  width: 100%;
  max-width: 430px;
  background: #fff;
  padding: 20px 24px;
  border-top-left-radius: 24px;
  border-top-right-radius: 24px;
  box-shadow: 0 -4px 24px rgba(0,0,0,0.06);
  display: flex;
  gap: 12px;
  z-index: 90;
}

@media (min-width: 431px) {
  .action-bar {
    left: 50%;
    transform: translateX(-50%);
  }
}

.btn-primary {
  flex: 1;
  background: var(--cor-primaria);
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
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }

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
  padding: 16px 20px;
  cursor: pointer;
  font-family: inherit;
  flex-shrink: 0;
  transition: background 0.18s;
}

.btn-reject:hover:not(:disabled) { background: #FECACA; }
.btn-reject:disabled { opacity: 0.5; cursor: not-allowed; }

/* ── Phase stepper ──────────────────────────────────────── */
.phase-stepper {
  position: relative;
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  padding: 20px 20px 16px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  margin-bottom: 16px;
}
.phase-track {
  position: absolute;
  top: 36px;
  left: calc(20px + 16px);
  right: calc(20px + 16px);
  height: 3px;
  background: #F0EDE8;
  border-radius: 99px;
}
.phase-track-fill {
  height: 100%;
  background: var(--cor-primaria);
  border-radius: 99px;
  transition: width 0.5s ease;
}
.phase-step {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  z-index: 1;
}
.phase-dot {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #F0EDE8;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #fff;
  transition: background 0.3s, box-shadow 0.3s;
}
.phase-dot--done   { background: var(--cor-primaria); }
.phase-dot--active { background: var(--cor-primaria); box-shadow: 0 0 0 5px rgba(44,26,14,0.15); }
.phase-label {
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  color: #C5BAB0;
  white-space: nowrap;
  transition: color 0.3s;
}
.phase-label--active { color: var(--cor-primaria); }

</style>
