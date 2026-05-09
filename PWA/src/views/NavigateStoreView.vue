<template>
  <div class="nav-view">

    <header class="nav-header">
      <button class="btn-back" @click="router.go(-1)">
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M19 12H5"/><polyline points="12 19 5 12 12 5"/>
        </svg>
      </button>
      <h1 class="header-title">A Caminho da Loja</h1>
      <div style="width:44px"></div>
    </header>

    <main class="main-content">

      <!-- Destination card -->
      <div class="dest-card">
        <div class="dest-icon">
          <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/>
            <path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/>
          </svg>
        </div>
        <div class="dest-text">
          <span class="dest-label">Loja</span>
          <span class="dest-name">{{ storeName }}</span>
          <span class="dest-addr">{{ storeAddress }}</span>
        </div>
      </div>

      <!-- Map -->
      <div class="map-wrap">
        <div id="map-navigate-store" style="width:100%;height:100%;"></div>
      </div>

      <!-- ETA bar -->
      <div class="eta-bar" v-if="etaDistance || etaMinutes">
        <div class="eta-item">
          <span class="eta-val">{{ etaDistance ?? '—' }}</span>
          <span class="eta-unit">km</span>
        </div>
        <div class="eta-sep"></div>
        <div class="eta-item">
          <span class="eta-val">{{ etaMinutes ?? '—' }}</span>
          <span class="eta-unit">min</span>
        </div>
      </div>

    </main>

    <div class="action-bar">
      <button class="btn-primary" :disabled="actionLoading" @click="confirmPickup">
        {{ actionLoading ? 'A processar…' : 'Produto Recolhido' }}
        <svg v-if="!actionLoading" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M20 6 9 17l-5-5"/>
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

const storeName    = computed(() => route.query.storeName    || 'Loja')
const storeAddress = computed(() => route.query.storeAddress || '')
const deliveryId   = computed(() => route.query.deliveryId)

const etaDistance   = ref(null)
const etaMinutes    = ref(null)
const actionLoading = ref(false)
let map = null

async function confirmPickup() {
  if (!deliveryId.value) { router.push('/deliveries'); return }
  actionLoading.value = true
  try {
    await orderService.updateStatus(deliveryId.value, 'em_transito')
    router.push({ path: '/navigate-client', query: {
      clientName:  route.query.clientName,
      destAddress: route.query.destAddress,
      destLat:     route.query.destLat,
      destLng:     route.query.destLng,
      deliveryId:  deliveryId.value
    }})
  } catch (e) {
    console.error('Erro ao confirmar recolha:', e)
  } finally {
    actionLoading.value = false
  }
}

function getCurrentPosition() {
  return new Promise((resolve) => {
    if (!navigator.geolocation) { resolve(null); return }
    navigator.geolocation.getCurrentPosition(
      (pos) => resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      () => resolve(null),
      { timeout: 5000 }
    )
  })
}

async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`)
    const data = await res.json()
    const r    = data.routes[0]
    return {
      coords:   r.geometry.coordinates.map(([lng, lat]) => [lat, lng]),
      distance: r.distance,
      duration: r.duration
    }
  } catch { return { coords: [[from.lat, from.lng], [to.lat, to.lng]], distance: 0, duration: 0 } }
}

async function geocodeAddress(addr) {
  if (!addr) return null
  try {
    const res  = await fetch(`https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(addr)}&format=json&limit=1&countrycodes=pt`, { headers: { 'Accept-Language': 'pt' } })
    const data = await res.json()
    if (data[0]) return { lat: parseFloat(data[0].lat), lng: parseFloat(data[0].lon) }
  } catch {}
  return null
}

onMounted(async () => {
  if (!window.L) return

  let storeLL = null
  if (route.query.storeLat && route.query.storeLng) {
    storeLL = { lat: parseFloat(route.query.storeLat), lng: parseFloat(route.query.storeLng) }
  } else if (storeAddress.value) {
    storeLL = await geocodeAddress(storeAddress.value)
  }

  const courierLL = await getCurrentPosition()
  const center    = storeLL ?? courierLL ?? { lat: 41.15, lng: -8.61 }

  map = window.L.map('map-navigate-store', { zoomControl: false }).setView([center.lat, center.lng], 14)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  if (courierLL) {
    window.L.marker([courierLL.lat, courierLL.lng], {
      icon: window.L.divIcon({
        className: '',
        html: `<div style="width:44px;height:44px;background:#2C1A0E;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.4);border:3px solid #fff;"><svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg></div>`,
        iconSize: [44, 44], iconAnchor: [22, 22]
      })
    }).addTo(map).bindTooltip(
      `<div style="background:#2C1A0E;color:#EACFA8;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:700;white-space:nowrap;">Estafeta</div>`,
      { permanent: true, direction: 'top', offset: [0, -26], className: 'leaflet-tooltip-clean' }
    )
  }

  if (storeLL) {
    window.L.marker([storeLL.lat, storeLL.lng], {
      icon: window.L.divIcon({
        className: '',
        html: `<div style="width:36px;height:36px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2.5px solid #2C1A0E;"><svg width="15" height="15" fill="none" stroke="#2C1A0E" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg></div>`,
        iconSize: [36, 36], iconAnchor: [18, 18]
      })
    }).addTo(map).bindTooltip(
      `<div style="background:#2C1A0E;color:#EACFA8;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;white-space:nowrap;">${storeName.value}</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 12], className: 'leaflet-tooltip-clean' }
    )
  }

  if (courierLL && storeLL) {
    const r = await fetchRoute(courierLL, storeLL)
    window.L.polyline(r.coords, { color: '#2C1A0E', weight: 5, opacity: 0.85 }).addTo(map)
    try { map.fitBounds(window.L.polyline(r.coords).getBounds(), { padding: [48, 48] }) } catch {}
    etaDistance.value = (r.distance / 1000).toFixed(1)
    etaMinutes.value  = Math.ceil(r.duration / 60)
  } else if (storeLL) {
    map.setView([storeLL.lat, storeLL.lng], 15)
  }
})

onBeforeUnmount(() => { if (map) { map.remove(); map = null } })
</script>

<style scoped>
.nav-view {
  display: flex;
  flex-direction: column;
  min-height: 100dvh;
  background: var(--cor-fundo);
  padding-bottom: 160px;
}

/* ── Header ─────────────────────────────────────────────── */
.nav-header {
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
.main-content { padding: 8px 24px 0; display: flex; flex-direction: column; gap: 16px; }

/* ── Dest card ──────────────────────────────────────────── */
.dest-card {
  background: #fff;
  border-radius: 20px;
  padding: 18px 20px;
  display: flex;
  align-items: center;
  gap: 14px;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}

.dest-icon {
  width: 48px;
  height: 48px;
  background: #F0EDE8;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.dest-text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.dest-label {
  font-size: 9px;
  font-weight: 800;
  text-transform: uppercase;
  letter-spacing: 0.8px;
  color: #A39B91;
}

.dest-name {
  font-size: 15px;
  font-weight: 900;
  color: var(--cor-texto-principal);
}

.dest-addr {
  font-size: 12px;
  color: var(--cor-texto-secundario);
  line-height: 1.4;
}

/* ── Map ────────────────────────────────────────────────── */
.map-wrap {
  border-radius: 20px;
  overflow: hidden;
  height: 42vh;
  background: #C8D8E4;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
  z-index: 1;
}

/* ── ETA bar ────────────────────────────────────────────── */
.eta-bar {
  background: #fff;
  border-radius: 20px;
  padding: 18px 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  box-shadow: 0 2px 12px rgba(0,0,0,0.04);
}

.eta-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2px;
  flex: 1;
}

.eta-val {
  font-size: 28px;
  font-weight: 900;
  color: var(--cor-texto-principal);
  line-height: 1;
}

.eta-unit {
  font-size: 11px;
  font-weight: 700;
  color: var(--cor-texto-secundario);
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.eta-sep {
  width: 1px;
  height: 32px;
  background: rgba(26,18,8,0.08);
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
  z-index: 90;
}

@media (min-width: 431px) {
  .action-bar {
    left: 50%;
    transform: translateX(-50%);
  }
}

.btn-primary {
  width: 100%;
  background: var(--cor-primaria);
  color: #EACFA8;
  border: none;
  border-radius: 50px;
  font-size: 15px;
  font-weight: 800;
  padding: 17px 22px;
  cursor: pointer;
  font-family: inherit;
  display: flex;
  align-items: center;
  justify-content: space-between;
  transition: background 0.2s;
}

.btn-primary:hover:not(:disabled) { background: #1a0f08; }
.btn-primary:disabled { opacity: 0.5; cursor: not-allowed; }
</style>
