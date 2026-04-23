<template>
  <div class="encomendas">

    <!-- Header -->
    <header class="page-header">
      <h1 class="page-title">Encomendas</h1>
      <img src="/images/logos/goeverywhere.png" alt="GoEverywhere Sports" class="header-logo" />
    </header>

    <!-- Secção 1: Pendentes de Validação -->
    <section>
      <h2 class="section-title">Encomendas Pendentes de Validação</h2>
      <div class="pending-card">
        <!-- Dados -->
        <div class="pending-data">
          <div class="pending-top">
            <div class="pending-id-row">
              <span class="order-id">ID: #GE-98821</span>
              <span class="priority-badge priority-ultra">Ultra</span>
            </div>
            <div class="pending-stats">
              <div class="stat-item">
                <span class="stat-label">Distância</span>
                <span class="stat-value">{{ pendingDistanceKm ?? '...' }} km</span>
              </div>
              <div class="stat-item">
                <span class="stat-label">Tempo</span>
                <span class="stat-value">{{ pendingEta ?? '...' }}</span>
              </div>
            </div>
            <div class="stat-item text-right">
              <span class="stat-label">Data/Hora</span>
              <span class="stat-value">Hoje, 14:12</span>
            </div>
          </div>
          <div class="pending-addresses">
            <div class="addr-col">
              <div class="addr-item">
                <span class="stat-label">Loja de Recolha</span>
                <span class="stat-value">Decathlon</span>
              </div>
              <div class="addr-item">
                <span class="stat-label">Cliente</span>
                <span class="stat-value">Ricardo Silva</span>
                <span class="addr-email">ricardo.s@email.com</span>
              </div>
            </div>
            <div class="addr-col">
              <div class="addr-item">
                <span class="stat-label">Endereço de Partida</span>
                <span class="addr-text">Av. da Liberdade 45, Lisboa</span>
              </div>
              <div class="addr-item">
                <span class="stat-label">Endereço de Chegada</span>
                <span class="addr-text">Rua das Flores 123, Lisboa</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Mapa -->
        <div id="map-encomenda" class="pending-map"></div>

        <!-- Botões -->
        <div class="pending-actions">
          <button class="btn-accept">Aceitar</button>
          <button class="btn-reject">Rejeitar</button>
        </div>
      </div>
    </section>

    <!-- Secção 2: Em Curso -->
    <section class="table-section">
      <div class="table-header">
        <h2 class="section-title-sm">Entregas em Curso</h2>
        <router-link to="/monitorizacao" class="link-map">
          <span>Ver Mapa</span>
          <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"/></svg>
        </router-link>
      </div>
      <div class="table-wrap">
        <table>
          <thead>
            <tr>
              <th class="text-center">ID do Pedido</th>
              <th>Cliente</th>
              <th>Loja</th>
              <th class="text-center">Prioridade</th>
              <th>Estado</th>
              <th>Valor</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="(d, i) in deliveries" :key="d.id">
              <td class="text-center td-bold">#{{ d.id }}</td>
              <td class="td-semi">{{ d.client.name }}</td>
              <td class="td-muted">{{ d.store.name.split(' ')[0] }}</td>
              <td class="text-center">
                <span class="priority-badge" :style="{ background: priorityBg[d.priority] }">{{ d.priority }}</span>
              </td>
              <td>
                <div class="status-row">
                  <div class="status-dot" :class="d.status === 'Em Trânsito' ? 'status-dot--blue' : 'status-dot--orange'"></div>
                  <span :class="d.status === 'Em Trânsito' ? 'td-blue' : 'td-orange'">{{ d.status }}</span>
                </div>
              </td>
              <td class="td-bold">{{ d.value }}</td>
              <td class="text-right">
                <router-link :to="`/encomendas/${d.id}`" class="link-arrow">
                  <svg width="16" height="16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/></svg>
                </router-link>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Secção 3: Histórico -->
    <section class="history-section">
      <div class="table-header">
        <h2 class="section-title-sm">Histórico de Entregas</h2>
        <router-link to="/encomendas?status=history" class="link-action">Ver Tudo</router-link>
      </div>
      <div class="history-list">
        <div class="history-row">
          <div class="history-left">
            <span class="td-bold">#GE-93325</span>
            <div>
              <span class="stat-label">Loja</span>
              <span class="addr-text">JD Sports</span>
            </div>
          </div>
          <div class="history-right">
            <div class="text-right">
              <span class="stat-label">Finalizado em</span>
              <span class="addr-text">Hoje, 14:45</span>
            </div>
            <span class="badge-done">Concluído</span>
            <router-link to="/encomendas/GE-93325" class="link-arrow">
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </router-link>
          </div>
        </div>
        <div class="history-row history-row--last">
          <div class="history-left">
            <span class="td-bold">#GE-93444</span>
            <div>
              <span class="stat-label">Loja</span>
              <span class="addr-text">Decathlon</span>
            </div>
          </div>
          <div class="history-right">
            <div class="text-right">
              <span class="stat-label">Finalizado em</span>
              <span class="addr-text">Hoje, 13:20</span>
            </div>
            <span class="badge-done">Concluído</span>
            <router-link to="/encomendas/GE-93444" class="link-arrow">
              <svg width="20" height="20" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
            </router-link>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { deliveries, priorityBg } from '../data/deliveries.js'

let map = null
const storeLatLng = [38.7349, -9.1817]
const homeLatLng  = [38.6978, -9.2057]
const pendingDistanceKm = ref(null)
const pendingEta        = ref(null)

onMounted(async () => {
  map = window.L.map('map-encomenda', { zoomControl: false, dragging: false, scrollWheelZoom: false })
    .setView([38.717, -9.195], 12)
  window.L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}.png', { attribution: '© CartoDB' }).addTo(map)

  const storeIcon = window.L.divIcon({ className: '', html: `<div style="width:30px;height:30px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.25);border:2px solid #1C1510;"><svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2V9z"/><path stroke-linecap="round" stroke-linejoin="round" d="M9 22V12h6v10"/></svg></div>`, iconSize: [30,30], iconAnchor: [15,15] })
  const homeIcon  = window.L.divIcon({ className: '', html: `<div style="width:30px;height:30px;background:#fff;border-radius:50%;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 8px rgba(0,0,0,0.25);border:2px solid #1C1510;"><svg width="13" height="13" fill="none" stroke="#1C1510" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg></div>`, iconSize: [30,30], iconAnchor: [15,15] })

  window.L.marker(storeLatLng, { icon: storeIcon }).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:700;letter-spacing:1px;">Decathlon</div>`, { permanent: true, direction: 'top', offset: [0,-18], className: 'leaflet-tooltip-clean' })
  window.L.marker(homeLatLng, { icon: homeIcon }).addTo(map)
    .bindTooltip(`<div style="background:#1C1510;color:#fff;border-radius:6px;padding:3px 8px;font-size:9px;font-weight:700;letter-spacing:1px;">Destino</div>`, { permanent: true, direction: 'top', offset: [0,-18], className: 'leaflet-tooltip-clean' })

  try {
    const res = await fetch(`https://router.project-osrm.org/route/v1/driving/${storeLatLng[1]},${storeLatLng[0]};${homeLatLng[1]},${homeLatLng[0]}?overview=full&geometries=geojson`)
    const data = await res.json()
    const route = data.routes[0]
    const coords = route.geometry.coordinates.map(([lng,lat]) => [lat,lng])
    window.L.polyline(coords, { color: '#1C1510', weight: 3, opacity: 0.8 }).addTo(map)
    pendingDistanceKm.value = parseFloat((route.distance/1000).toFixed(1))
    pendingEta.value = `${Math.ceil(route.duration/60)} min`
  } catch {
    window.L.polyline([storeLatLng, homeLatLng], { color: '#1C1510', weight: 3, dashArray: '6 6', opacity: 0.8 }).addTo(map)
  }
})
onUnmounted(() => { if (map) { map.remove(); map = null } })
</script>

<style scoped>
.encomendas { display: flex; flex-direction: column; gap: 2.5rem; padding-bottom: 2.5rem; }

.page-header { display: flex; align-items: center; justify-content: space-between; }
.page-title  { font-size: 2rem; font-weight: 800; color: #111; letter-spacing: -0.02em; }
.header-logo { height: 2.5rem; width: auto; object-fit: contain; }
.section-title    { font-size: 1.25rem; font-weight: 700; color: #111; margin-bottom: 1.25rem; }
.section-title-sm { font-size: 1.25rem; font-weight: 700; color: #111; }

/* Pending Card */
.pending-card { background: #fff; border-radius: 0.75rem; padding: 1.5rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; display: flex; flex-direction: row; gap: 1.5rem; align-items: stretch; flex-wrap: wrap; }
.pending-data { flex: 1; display: flex; flex-direction: column; gap: 2rem; justify-content: space-between; }
.pending-top { display: flex; align-items: flex-start; justify-content: space-between; flex-wrap: wrap; gap: 1rem; }
.pending-id-row { display: flex; align-items: center; gap: 1rem; }
.order-id { font-size: 0.625rem; font-weight: 800; color: #111; text-transform: uppercase; letter-spacing: 0.1em; }
.priority-badge { display: inline-block; color: #fff; font-size: 0.5625rem; font-weight: 700; padding: 0.25rem 0.75rem; border-radius: 0.375rem; text-transform: uppercase; letter-spacing: 0.1em; }
.priority-ultra { background: #111; }
.pending-stats { display: flex; align-items: center; gap: 3rem; }
.stat-item { display: flex; flex-direction: column; gap: 0.25rem; }
.stat-label { font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #6b7280; }
.stat-value { font-size: 0.875rem; font-weight: 700; color: #111; }
.text-right { text-align: right; }
.pending-addresses { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; }
.addr-col { display: flex; flex-direction: column; gap: 1.5rem; }
.addr-item { display: flex; flex-direction: column; gap: 0.125rem; }
.addr-email { font-size: 0.75rem; font-weight: 500; color: #9ca3af; margin-top: 0.125rem; }
.addr-text { font-size: 0.875rem; font-weight: 500; color: #1f2937; }

.pending-map { width: 100%; max-width: 320px; height: 180px; border-radius: 0.75rem; border: 1px solid #f3f4f6; overflow: hidden; flex-shrink: 0; }
.pending-actions { display: flex; flex-direction: column; gap: 0.75rem; justify-content: center; border-left: 1px solid #f3f4f6; padding-left: 1.5rem; flex-shrink: 0; }
.btn-accept { background: #2D241C; color: #fff; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.875rem 2rem; border-radius: 0.5rem; transition: background 0.2s; box-shadow: 0 4px 6px rgba(0,0,0,0.1); }
.btn-accept:hover { background: #111; }
.btn-reject { background: #fff; border: 1px solid #2D241C; color: #2D241C; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; padding: 0.875rem 2rem; border-radius: 0.5rem; transition: background 0.2s; }
.btn-reject:hover { background: #f9fafb; }

/* Table */
.table-section { background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; overflow: hidden; }
.table-header { padding: 1.5rem; border-bottom: 1px solid #f3f4f6; display: flex; align-items: center; justify-content: space-between; }
.table-wrap { overflow-x: auto; }
table { width: 100%; font-size: 0.875rem; text-align: left; border-collapse: collapse; }
thead { background: #FDFCFB; border-bottom: 1px solid #f3f4f6; }
thead th { padding: 1rem 1.5rem; font-size: 0.5625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #9ca3af; }
tbody tr { border-bottom: 1px solid #f9fafb; transition: background 0.15s, border-left-color 0.15s; border-left: 3px solid transparent; }
tbody tr:last-child { border-bottom: none; }
tbody tr:hover { background: #FDFAF6; border-left-color: #2D241C; }
tbody td { padding: 1.25rem 1.5rem; }
.text-center { text-align: center; }
.text-right { text-align: right; }
.td-bold  { font-weight: 700; color: #111; }
.td-semi  { font-weight: 600; color: #374151; }
.td-muted { color: #4b5563; }
.status-row { display: flex; align-items: center; gap: 0.5rem; }
.status-dot { width: 0.375rem; height: 0.375rem; border-radius: 50%; flex-shrink: 0; }
.status-dot--blue   { background: #2563eb; }
.status-dot--orange { background: #ea580c; }
.td-blue   { font-weight: 800; font-size: 0.625rem; text-transform: uppercase; letter-spacing: 0.1em; color: #2563eb; }
.td-orange { font-weight: 800; font-size: 0.625rem; text-transform: uppercase; letter-spacing: 0.1em; color: #ea580c; }
.link-map { display: flex; align-items: center; gap: 0.5rem; font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #2D241C; text-decoration: none; transition: color 0.2s; }
.link-map:hover { color: #c2410c; }
.link-action { font-size: 0.625rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.1em; color: #2D241C; text-decoration: none; }
.link-action:hover { text-decoration: underline; }
.link-arrow { color: #9ca3af; display: inline-flex; padding: 0.25rem; transition: color 0.15s; text-decoration: none; }
.link-arrow:hover { color: #111; }

/* History */
.history-section { background: #fff; border-radius: 0.75rem; box-shadow: 0 1px 2px rgba(0,0,0,0.05); border: 1px solid #f3f4f6; padding: 1.5rem; }
.history-list { border: 1px solid #f3f4f6; border-radius: 0.5rem; overflow: hidden; }
.history-row { display: flex; align-items: center; justify-content: space-between; padding: 1.25rem; border-bottom: 1px solid #f3f4f6; transition: background 0.15s; }
.history-row:hover { background: #f9fafb; }
.history-row--last { border-bottom: none; }
.history-left  { display: flex; align-items: center; gap: 2rem; width: 50%; }
.history-right { display: flex; align-items: center; justify-content: flex-end; gap: 2.5rem; width: 50%; }
.badge-done { background: #E4F4EC; color: #21895B; font-size: 0.5625rem; font-weight: 800; padding: 0.375rem 0.75rem; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.1em; white-space: nowrap; }
</style>
