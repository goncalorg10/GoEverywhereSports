<template>
  <div class="navigate-store-view">
    <!-- Header Fixo -->
    <header class="detail-header">
      <button @click="goBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="m12 19-7-7 7-7"/>
          <path d="M19 12H5"/>
        </svg>
      </button>
      <h1 class="header-title">Navegação até Loja</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <!-- Card da loja -->
      <div class="store-card">
        <div class="icon-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7"/>
            <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8"/>
            <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4"/>
            <path d="M2 7h20"/>
            <path d="M22 7v3a2 2 0 0 1-2 2v0a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12v0a2 2 0 0 1-2-2V7"/>
          </svg>
        </div>
        <div class="row-texts">
          <p class="title-text">{{ storeName }}</p>
          <p class="subtitle-text">{{ storeAddress }}</p>
        </div>
      </div>

      <!-- Mapa Leaflet -->
      <div id="map-navigate" class="map-placeholder"></div>

      <!-- Barra distância/tempo -->
      <div class="eta-bar">
        <div class="icon-circle-eta">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 11.8V6h1.5v5.2l4.5 3.8-.8 1.2z"/>
          </svg>
        </div>
        <p class="eta-text">2.1 km • 7 min para o destino</p>
      </div>

      <!-- Botão CTA -->
      <button class="btn-primary-action" @click="pickupConfirmed">
        Produto Recolhido
      </button>
    </main>

    <BottomNav active="entregas" />
  </div>
</template>

<script setup>
import { computed, onMounted, onUnmounted } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()
const route = useRoute()

const storeName = computed(() => route.query.storeName || 'Loja')
const storeAddress = computed(() => route.query.storeAddress || '')

const goBack = () => {
  router.go(-1)
}

const pickupConfirmed = () => {
  router.push('/update-status-recolhido')
}

let map = null

async function fetchRoute(from, to) {
  try {
    const res  = await fetch(`https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=full&geometries=geojson`)
    const data = await res.json()
    const route = data.routes[0]
    return { coords: route.geometry.coordinates.map(([lng, lat]) => [lat, lng]), distance: route.distance, duration: route.duration }
  } catch { return { coords: [[from.lat, from.lng], [to.lat, to.lng]], distance: 0, duration: 0 } }
}

onMounted(async () => {
  if (!window.L) return
  
  // Dados simulados
  const storeLL = { lat: 38.722, lng: -9.140 }
  const courierLL = { lat: 38.710, lng: -9.155 }

  map = window.L.map('map-navigate', { zoomControl: false }).setView([38.716, -9.147], 13)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  // Marcador Estafeta
  window.L.marker([courierLL.lat, courierLL.lng], { icon: window.L.divIcon({
    className: '',
    html: `<div style="width:44px;height:44px;background:#1C1510;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.4);border:3px solid #fff;"><svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg></div>`,
    iconSize: [44, 44], iconAnchor: [22, 22]
  })}).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:700;">Estafeta</div>`,
      { permanent: true, direction: 'top', offset: [0, -26], className: 'leaflet-tooltip-clean' })

  // Marcador Loja
  window.L.marker([storeLL.lat, storeLL.lng], { icon: window.L.divIcon({
    className: '',
    html: `<div style="width:34px;height:34px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2px solid #1C1510;"><svg width="14" height="14" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg></div>`,
    iconSize: [34, 34], iconAnchor: [17, 17]
  })}).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">${storeName.value}</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' })

  // Rota
  const r = await fetchRoute(courierLL, storeLL)
  window.L.polyline(r.coords, { color: '#1C1510', weight: 4, opacity: 0.9 }).addTo(map)
  try { map.fitBounds(window.L.polyline(r.coords).getBounds(), { padding: [30, 30] }) } catch {}
})

onUnmounted(() => { if (map) { map.remove(); map = null } })
</script>

<style scoped>
.navigate-store-view {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  background-color: var(--cor-fundo);
}

.detail-header {
  position: sticky;
  top: 0;
  background-color: var(--cor-fundo);
  padding: 16px 24px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  z-index: 50;
  flex-shrink: 0;
}

.detail-header .btn-back {
  padding: 0; /* script */
  width: 44px;
  height: 44px;
  background-color: #FFFFFF;
  border: none;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  box-shadow: 0 4px 12px rgba(0,0,0,0.06);
  color: var(--cor-texto-principal);
  transition: background-color 0.2s;
}

.detail-header .btn-back:hover {
  background-color: #f9f9f9;
}

.detail-header .header-title {
  font-size: 17px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.detail-header .header-right-spacer {
  width: 44px;
}

.main-content {
  flex: 1;
  padding: 8px 24px 100px; /* espaco para BottomNav */
  display: flex;
  flex-direction: column;
}

.store-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  flex-shrink: 0;
}

.store-card .icon-circle {
  width: 48px;
  height: 48px;
  background-color: #FFFFFF;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.store-card .row-texts .title-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  text-transform: uppercase;
  margin-bottom: 4px;
}

.store-card .row-texts .subtitle-text {
  font-size: 13px;
  color: var(--cor-texto-secundario);
}

.map-placeholder {
  background-color: #D0D3C4;
  border-radius: 16px;
  height: 45vh;
  margin-bottom: 24px;
  overflow: hidden;
  position: relative;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.03);
}

.eta-bar {
  background-color: #FFFFFF;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-bottom: 24px;
  flex-shrink: 0;
  box-shadow: 0 4px 12px rgba(0,0,0,0.04);
}

.eta-bar .icon-circle-eta {
  width: 36px;
  height: 36px;
  background-color: #E0DDD6;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--cor-texto-principal);
  flex-shrink: 0;
}

.eta-bar .eta-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
}

.btn-primary-action {
  background-color: #2C1A0E;
  color: #FFFFFF;
  border: none;
  border-radius: 50px;
  width: 100%;
  padding: 18px;
  font-size: 16px;
  font-weight: 800;
  cursor: pointer;
  transition: background-color 0.2s;
  margin-top: auto;
}

.btn-primary-action:hover {
  background-color: #1a0f08;
}
</style>
