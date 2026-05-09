<template>
  <div class="detail-view">

    <header class="detail-header">
      <button class="btn-back" @click="router.go(-1)">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/>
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
          <div id="map-detail" style="width:100%;height:100%;"></div>
          <div class="eta-pill" v-if="order.etaMinutes || order.distanceKm">
            <span v-if="order.distanceKm">{{ order.distanceKm }} km</span>
            <span v-if="order.distanceKm && order.etaMinutes"> · </span>
            <span v-if="order.etaMinutes">{{ order.etaMinutes }} min</span>
          </div>
        </div>

      </template>
    </main>

    <!-- Action bar -->
    <div class="action-bar" v-if="order && !loading">
      <button class="btn-primary" :disabled="actionLoading" @click="doAction">
        {{ actionLoading ? 'A processar…' : actionLabel }}
        <svg v-if="!actionLoading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M5 12h14"/><path d="m12 5 7 7-7 7"/>
        </svg>
      </button>
      <button class="btn-nav" @click="openNavigation" title="Navegar">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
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
import { orderService } from '../services/api'

const route  = useRoute()
const router = useRouter()

const STATUS_LABELS = {
  atribuido:   'Atribuída',
  em_recolha:  'Em Recolha',
  em_transito: 'Em Trânsito',
  entregue:    'Entregue'
}

const STATUS_TRANSITIONS = {
  atribuido:   'em_recolha',
  em_recolha:  'em_transito',
  em_transito: 'entregue'
}

const order        = ref(null)
const loading      = ref(true)
const actionLoading = ref(false)
let map = null

const destAddress = computed(() => {
  const a = order.value?.deliveryAddress
  if (!a) return '—'
  return [a.address, a.city, a.postalCode].filter(Boolean).join(', ')
})

const actionLabel = computed(() => {
  const s = order.value?.orderStatus
  if (s === 'atribuido')   return 'Iniciar Recolha'
  if (s === 'em_recolha')  return 'Confirmar Recolha'
  if (s === 'em_transito') return 'Confirmar Entrega'
  return '—'
})

async function doAction() {
  if (!order.value) return
  const nextStatus = STATUS_TRANSITIONS[order.value.orderStatus]
  if (!nextStatus) return

  actionLoading.value = true
  try {
    await orderService.updateStatus(order.value.documentId, nextStatus)
    order.value = { ...order.value, orderStatus: nextStatus }

    if (nextStatus === 'em_recolha') {
      router.push({ name: 'navigate-store', query: {
        storeName:    order.value.store?.name,
        storeAddress: order.value.store?.address,
        storeLat:     order.value.store?.latitude,
        storeLng:     order.value.store?.longitude,
        deliveryId:   order.value.documentId,
        clientName:   order.value.user?.username ?? order.value.user?.email,
        destAddress:  destAddress.value,
        destLat:      order.value.deliveryAddress?.latitude,
        destLng:      order.value.deliveryAddress?.longitude
      }})
    } else if (nextStatus === 'em_transito') {
      router.push({ path: '/navigate-client', query: {
        clientName:  order.value.user?.username ?? order.value.user?.email,
        destAddress: destAddress.value,
        destLat:     order.value.deliveryAddress?.latitude,
        destLng:     order.value.deliveryAddress?.longitude,
        deliveryId:  order.value.documentId
      }})
    } else if (nextStatus === 'entregue') {
      router.push('/deliveries')
    }
  } catch (e) {
    console.error('Erro ao atualizar estado:', e)
  } finally {
    actionLoading.value = false
  }
}

function openNavigation() {
  const s = order.value?.orderStatus
  if (s === 'atribuido' || s === 'em_recolha') {
    router.push({ name: 'navigate-store', query: {
      storeName:    order.value.store?.name,
      storeAddress: order.value.store?.address,
      storeLat:     order.value.store?.latitude,
      storeLng:     order.value.store?.longitude,
      deliveryId:   order.value.documentId,
      clientName:   order.value.user?.username ?? order.value.user?.email,
      destAddress:  destAddress.value,
      destLat:      order.value.deliveryAddress?.latitude,
      destLng:      order.value.deliveryAddress?.longitude
    }})
  } else if (s === 'em_transito') {
    router.push({ path: '/navigate-client', query: {
      clientName:  order.value.user?.username ?? order.value.user?.email,
      destAddress: destAddress.value,
      destLat:     order.value.deliveryAddress?.latitude,
      destLng:     order.value.deliveryAddress?.longitude,
      deliveryId:  order.value.documentId
    }})
  }
}

async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`)
    const data = await res.json()
    return data.routes[0].geometry.coordinates.map(([lng, lat]) => [lat, lng])
  } catch { return [[from.lat, from.lng], [to.lat, to.lng]] }
}

const _geocodeCache = {}
async function geocode(addr) {
  if (!addr) return null
  if (_geocodeCache[addr]) return _geocodeCache[addr]
  try {
    const res  = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1&countrycodes=pt`, { headers: { 'Accept-Language': 'pt' } })
    const data = await res.json()
    if (data[0]) {
      const c = { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }
      _geocodeCache[addr] = c
      return c
    }
  } catch {}
  return null
}

async function getCoords(entity) {
  if (entity?.latitude && entity?.longitude) return { lat: entity.latitude, lng: entity.longitude }
  const addr = [entity?.address, entity?.city, entity?.postalCode].filter(Boolean).join(', ')
  return addr ? await geocode(addr) : null
}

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

  const storeCoords = o.store          ? await getCoords(o.store)          : null
  const destCoords  = o.deliveryAddress ? await getCoords(o.deliveryAddress) : null

  if (!storeCoords && !destCoords) return

  const center = storeCoords ?? destCoords
  map = window.L.map('map-detail', {
    zoomControl: false, dragging: false, touchZoom: false,
    scrollWheelZoom: false, doubleClickZoom: false, boxZoom: false, tap: false
  }).setView([center.lat, center.lng], 14)

  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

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
        html: `<div style="width:34px;height:34px;background:#2C1A0E;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.3);border:2.5px solid #fff;"><svg width="14" height="14" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></div>`,
        iconSize: [34, 34], iconAnchor: [17, 17]
      })
    }).addTo(map).bindTooltip(
      `<div style="background:#2C1A0E;color:#EACFA8;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">Destino</div>`,
      { permanent: true, direction: 'top', offset: [0, -12], className: 'leaflet-tooltip-clean' }
    )
  }

  if (storeCoords && destCoords) {
    const routeCoords = await fetchRoute(storeCoords, destCoords)
    window.L.polyline(routeCoords, { color: '#2C1A0E', weight: 4, opacity: 0.75 }).addTo(map)
    try { map.fitBounds(window.L.polyline(routeCoords).getBounds(), { padding: [44, 44] }) } catch {}
  } else {
    const single = storeCoords ?? destCoords
    map.setView([single.lat, single.lng], 15)
  }
})

onBeforeUnmount(() => { if (map) { map.remove(); map = null } })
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
  height: 200px;
  border-radius: 20px;
  overflow: hidden;
  background: #C8D8E4;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  z-index: 1;
  margin-bottom: 16px;
}

.eta-pill {
  position: absolute;
  bottom: 12px;
  right: 12px;
  background: #fff;
  color: var(--cor-texto-principal);
  font-size: 12px;
  font-weight: 800;
  padding: 7px 14px;
  border-radius: 99px;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
  z-index: 2;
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

.btn-nav {
  width: 52px;
  height: 52px;
  background: #F0EDE8;
  border: none;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-primaria);
  cursor: pointer;
  flex-shrink: 0;
  transition: background 0.2s;
}

.btn-nav:hover { background: #E2DDD5; }
</style>
