<template>
  <div class="navigate-client-view">
    <!-- Header Fixo -->
    <header class="detail-header">
      <button @click="handleGoBack" class="btn-back">
        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#2C1A0E" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <polyline points="15 18 9 12 15 6"/>
        </svg>
      </button>
      <h1 class="header-title">Navegação até Cliente</h1>
      <div class="header-right-spacer"></div>
    </header>

    <main class="main-content">
      <!-- Card do cliente -->
      <div class="client-card">
        <div class="icon-circle">
          <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/>
            <circle cx="12" cy="10" r="3"/>
          </svg>
        </div>
        <div class="row-texts">
          <p class="title-text">{{ clientName }}</p>
          <p class="subtitle-text">{{ clientAddress }}</p>
        </div>
      </div>

      <!-- Mapa Leaflet -->
      <div id="map-navigate-client" class="map-placeholder"></div>

      <!-- Barra distância/tempo -->
      <div class="eta-bar">
        <div class="icon-circle-eta">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm4.2 14.2L11 11.8V6h1.5v5.2l4.5 3.8-.8 1.2z"/>
          </svg>
        </div>
        <p class="eta-text">{{ distanceKm }} km • {{ estimatedMin }} min para o destino</p>
      </div>

      <!-- Botão CTA -->
      <button class="btn-primary-action" @click="handleArrived">
        Cheguada ao Cliente
      </button>
    </main>

    <BottomNav active="entregas" @navigate="(tab) => $emit('navigate-tab', tab)" />
  </div>
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import BottomNav from '../components/BottomNav.vue'

const router = useRouter()

const props = defineProps({
  clientName: {
    type: String,
    default: 'João Costa'
  },
  clientAddress: {
    type: String,
    default: 'Av. Liberdade 190, Lisboa'
  },
  distanceKm: {
    type: Number,
    default: 2.5
  },
  estimatedMin: {
    type: Number,
    default: 10
  }
})

const emit = defineEmits(['arrived-at-client', 'go-back', 'navigate-tab'])

const handleGoBack = () => {
  emit('go-back')
  router.go(-1)
}

const handleArrived = () => {
  emit('arrived-at-client')
  router.push('/update-status-a-caminho')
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
  const clientLL = { lat: 38.726, lng: -9.145 }
  const courierLL = { lat: 38.722, lng: -9.140 }

  map = window.L.map('map-navigate-client', { zoomControl: false }).setView([38.724, -9.142], 13)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  // Marcador Estafeta
  window.L.marker([courierLL.lat, courierLL.lng], { icon: window.L.divIcon({
    className: '',
    html: `<div style="width:44px;height:44px;background:#1C1510;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 12px rgba(0,0,0,0.4);border:3px solid #fff;"><svg width="18" height="18" fill="none" stroke="#EACFA8" stroke-width="2" viewBox="0 0 24 24"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 6h-5l-3 5.5m8-5.5l2 5.5m-2-5.5V4m-5 7.5H5.5m9 0H18.5"/></svg></div>`,
    iconSize: [44, 44], iconAnchor: [22, 22]
  })}).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:10px;padding:8px 14px;font-size:11px;font-weight:700;">Estafeta</div>`,
      { permanent: true, direction: 'top', offset: [0, -26], className: 'leaflet-tooltip-clean' })

  // Marcador Cliente (Destino)
  window.L.marker([clientLL.lat, clientLL.lng], { icon: window.L.divIcon({
    className: '',
    html: `<div style="width:32px;height:32px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(0,0,0,0.2);border:2px solid #1C1510;"><svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></div>`,
    iconSize: [32, 32], iconAnchor: [16, 16]
  })}).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:8px;padding:4px 10px;font-size:10px;font-weight:700;">Destino</div>`,
      { permanent: true, direction: 'bottom', offset: [0, 10], className: 'leaflet-tooltip-clean' })

  // Rota
  const r = await fetchRoute(courierLL, clientLL)
  window.L.polyline(r.coords, { color: '#1C1510', weight: 4, opacity: 0.9 }).addTo(map)
  try { map.fitBounds(window.L.polyline(r.coords).getBounds(), { padding: [30, 30] }) } catch {}
})

onUnmounted(() => { if (map) { map.remove(); map = null } })
</script>

<style scoped>
.navigate-client-view {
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
  padding: 8px 24px 100px; /* espaço para BottomNav */
  display: flex;
  flex-direction: column;
}

.client-card {
  background-color: #E0DDD6;
  border-radius: 16px;
  padding: 16px;
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 24px;
  flex-shrink: 0;
}

.client-card .icon-circle {
  width: 48px;
  height: 48px;
  background-color: #2C1A0E;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  flex-shrink: 0;
}

.client-card .row-texts .title-text {
  font-size: 15px;
  font-weight: 800;
  color: var(--cor-texto-principal);
  margin-bottom: 4px;
}

.client-card .row-texts .subtitle-text {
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
